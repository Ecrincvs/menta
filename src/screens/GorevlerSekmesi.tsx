/**
 * GÖREVLER — günlük + haftalık görevler (ilerleme çubuğu, ödül elle alınır) ve haftalık sıralama tablosu.
 * Görevler oynanan oturumlardan (`sessions`) türetilir; ödül bir kez alınır (`gorevOdul`).
 * Sıralama: uygulamanın sunucusu olmadığı için tabloda çocuğun karşısında KAŞİF KARAKTERLERİ yer alır
 * (gerçek kişi değildir; puanları haftanın gününe göre belirlenir ve ekranda böyle olduğu yazılır).
 */
import { SoruKutusuKarti } from '../kutu/SoruKutusuKarti'
import { SponsorluAlan } from '../kitaplar/SponsorluAlan'
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState, type ReactNode } from 'react'
import { useGame } from '../state/store'
import { Avatar } from '../characters/Avatar'
import { Obj } from '../components/ui/Obj'
import { gameById } from '../content/games'
import { adBenzersiz, KARAKTERLER } from '../yarisma/motor'
import { Rozet } from './yarisma/parcalar'
import { sfx } from '../audio/sfx'
import { levelFromXp } from '../learning/mastery'
import type { SubjectId } from '../content/types'
import { SUBJECTS } from '../content/subjects'
import { Mascot } from '../characters/Mascot'
import { kalanGun as odevKalanGun, sonYazi } from '../odev/odev'

const INK = '#1b2559'
const SOFT = '#5b6486'

export interface Gorev {
  id: string
  /** ödül anahtarı: görev + dönem (gün ya da hafta) */
  anahtar: string
  ders: string
  is: string
  ilerleme: number
  hedef: number
  odul: number
  done: boolean
  ac: () => void
}

const gun = (d: Date) => d.toISOString().slice(0, 10)
/** haftanın pazartesi günü (UTC, oturum tarihleriyle aynı biçim) */
export function haftaBasi(d = new Date()) {
  const x = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()))
  x.setUTCDate(x.getUTCDate() - ((x.getUTCDay() + 6) % 7))
  return gun(x)
}

/** haftalık hedefler (Görevlerim ve ebeveyn paneli ortak kullanır); `haftalik`: o haftanın oturumları */
export function haftaHedefleri(haftalik: { gameId: string; date: string; stars: number }[], dersler: { id: SubjectId }[]) {
  const h = (id: string, ad: string, is: string, ilerleme: number, hedef: number, odul: number) => ({ id, ad, is, ilerleme: Math.min(ilerleme, hedef), hedef, odul })
  return [
    h('h-gun', 'Düzenli Kaşif', 'Bu hafta 4 farklı gün oyna', new Set(haftalik.map((s) => s.date.slice(0, 10))).size, 4, 15),
    h('h-etkinlik', 'Büyük Yolculuk', 'Bu hafta 20 etkinlik tamamla', haftalik.length, 20, 20),
    h('h-yildiz', 'Yıldız Yağmuru', 'Bu hafta 10 kez 3 yıldız al', haftalik.filter((s) => s.stars === 3).length, 10, 20),
    h('h-ders', 'Her Dersten', 'Bütün derslerinden en az birer etkinlik yap', dersler.filter((k) => haftalik.some((s) => gameById(s.gameId)?.subject === k.id)).length, Math.max(1, dersler.length), 15),
  ]
}

export function useGorevler(dersler: { id: SubjectId; ad: string }[], dersAc: (id: SubjectId) => void, derslereGit: () => void) {
  const sessions = useGame((s) => s.sessions)
  const bugun = gun(new Date())
  const hafta = haftaBasi()
  const bugunku = sessions.filter((s) => s.date.slice(0, 10) === bugun)
  const haftalik = sessions.filter((s) => s.date.slice(0, 10) >= hafta)
  const dersi = (id: string) => gameById(id)?.subject
  const g = (id: string, donem: string, ders: string, is: string, ilerleme: number, hedef: number, odul: number, ac: () => void): Gorev => ({ id, anahtar: `${id}:${donem}`, ders, is, ilerleme: Math.min(ilerleme, hedef), hedef, odul, done: ilerleme >= hedef, ac })

  const gunluk: Gorev[] = [
    ...dersler.map((k) => g(k.id, bugun, k.ad, '2 etkinlik tamamla', bugunku.filter((s) => dersi(s.gameId) === k.id).length, 2, 3, () => dersAc(k.id))),
    g('bes', bugun, 'Çalışkan Kaşif', 'Bugün 5 etkinlik tamamla', bugunku.length, 5, 5, derslereGit),
    g('yildiz', bugun, 'Yıldız Avcısı', '2 etkinliği 3 yıldızla bitir', bugunku.filter((s) => s.stars === 3).length, 2, 5, derslereGit),
    g('oyun', bugun, 'Oyun Zamanı', 'Bir ada sonu oyunu oyna', bugunku.filter((s) => s.gameId.includes('-oyun-')).length, 1, 3, derslereGit),
    g('sure', bugun, 'Sabırlı Kaşif', '10 dakika öğren', Math.floor(bugunku.reduce((a, s) => a + s.seconds, 0) / 60), 10, 4, derslereGit),
  ]
  const haftalikG: Gorev[] = haftaHedefleri(haftalik, dersler).map((x) => g(x.id, hafta, x.ad, x.is, x.ilerleme, x.hedef, x.odul, derslereGit))
  const haftaYildiz = haftalik.reduce((a, s) => a + s.stars, 0)
  return { gunluk, haftalik: haftalikG, haftaYildiz, hafta }
}

/* ---------------------------------------------------------------- sıralama */
function tohum(s: string) {
  let h = 2166136261
  for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619)
  return (h >>> 0) / 4294967296
}
/** Kaşif karakterinin bu haftaki yıldızı: geçen her gün için 6–20 yıldız, bugün saate göre kısmen */
export function karakterYildizi(ad: string, hafta: string, simdi = new Date()) {
  const bas = new Date(hafta + 'T00:00:00Z').getTime()
  const gecen = Math.min(7, (simdi.getTime() - bas) / 86400000)
  let t = 0
  for (let d = 0; d < Math.ceil(gecen); d++) t += Math.floor((6 + tohum(`${ad}|${hafta}|${d}`) * 15) * Math.min(1, gecen - d))
  return t
}

function Kart({ baslik, ikon, sag, children }: { baslik: string; ikon: string; sag?: ReactNode; children: ReactNode }) {
  return (
    <section className="rounded-[26px] border-2 border-[#dccff5] bg-white p-[clamp(12px,1.4vw,20px)] shadow-[0_10px_24px_rgba(70,50,140,0.10)]">
      <h2 className="mk-display mb-3 flex items-center gap-2 text-[clamp(18px,1.9vw,24px)]" style={{ color: INK }}>
        <Obj name={ikon} size={30} shadow={false} />
        <span className="flex-1">{baslik}</span>
        {sag}
      </h2>
      {children}
    </section>
  )
}

const MOR = '#5b3fd6'
const YESIL = '#22a845'
/** görevin simgesi: ders görevinde dersin simgesi, diğerlerinde işe uygun nesne */
const GOREV_IKON: Record<string, string> = { bes: 'target', yildiz: 'star', oyun: 'puzzle', sure: 'calendar', 'h-gun': 'calendar', 'h-etkinlik': 'target', 'h-yildiz': 'star', 'h-ders': 'openbook' }
const gorevIkon = (id: string) => SUBJECTS.find((x) => x.id === id)?.icon ?? GOREV_IKON[id] ?? 'memo'
const gorevZemin = (id: string) => SUBJECTS.find((x) => x.id === id)?.pastel ?? '#ece6fb'
/** günün bütün görevleri bitince alınan özel ödül (çiçek) */
const GUNLUK_ODUL = 10
const Oynat = () => (
  <svg width="12" height="13" viewBox="0 0 12 13" aria-hidden>
    <path d="M1.5 1.2v10.600a.7.700 0 0 0 1.050.6l9-5.300a.7.700 0 0 0 0-1.200l-9-5.300a.7.700 0 0 0-1.050.600z" fill="currentColor" />
  </svg>
)

function GorevSatiri({ g }: { g: Gorev }) {
  const alindi = useGame((s) => s.gorevOdul.includes(g.anahtar))
  const odulAl = useGame((s) => s.gorevOdulAl)
  const yuzde = Math.round((g.ilerleme / g.hedef) * 100)
  return (
    <li className={`flex items-center gap-[clamp(10px,1.2vw,16px)] rounded-[22px] border-2 px-[clamp(10px,1.2vw,18px)] py-[clamp(10px,1.1vw,16px)] shadow-[0_6px_16px_rgba(70,50,140,0.07)] ${alindi ? 'border-[#bfe8c4] bg-[#eefbef]' : 'border-[#e2d9f8] bg-white'}`}>
      <span className="grid h-[clamp(44px,4.4vw,58px)] w-[clamp(44px,4.4vw,58px)] shrink-0 place-items-center rounded-[16px]" style={{ background: alindi ? '#dff5e1' : gorevZemin(g.id) }}>
        <Obj name={gorevIkon(g.id)} size={'clamp(28px,3vw,38px)'} shadow={false} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="mk-display text-[clamp(16px,1.6vw,20px)] leading-tight" style={{ color: INK }}>{g.ders}</p>
        <p className="text-[clamp(13px,1.2vw,15px)] font-semibold leading-snug" style={{ color: SOFT }}>{g.is}</p>
        {!alindi && (
          <div className="mt-1.5 flex items-center gap-2">
            <span className="h-2.5 max-w-[220px] flex-1 overflow-hidden rounded-full bg-[#e4def5]" role="progressbar" aria-valuenow={g.ilerleme} aria-valuemin={0} aria-valuemax={g.hedef} aria-label={`${g.ilerleme} / ${g.hedef}`}>
              <motion.span className="block h-full rounded-full" style={{ background: g.done ? YESIL : MOR }} initial={{ width: 0 }} animate={{ width: `${yuzde}%` }} />
            </span>
            <span className="shrink-0 text-[12.5px] font-extrabold tabular-nums" style={{ color: INK }}>
              {g.ilerleme} / {g.hedef}
            </span>
            <span className="flex shrink-0 items-center gap-0.5 text-[12.5px] font-extrabold" style={{ color: SOFT }}>
              <Obj name="flower" size={16} shadow={false} />+{g.odul}
            </span>
          </div>
        )}
      </div>
      {alindi ? (
        <span className="flex shrink-0 items-center gap-2 rounded-full border-2 border-[#bfe8c4] bg-white py-1.5 pl-3.5 pr-1.5 text-[clamp(13px,1.2vw,15px)] font-extrabold text-[#1f8a3a]">
          Tamamlandı
          <span className="grid h-7 w-7 place-items-center rounded-full text-[15px] text-white" style={{ background: YESIL }}>✓</span>
        </span>
      ) : g.done ? (
        <button
          onClick={() => {
            sfx('correct')
            odulAl(g.anahtar, g.odul)
          }}
          className="mk-display flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full px-4 text-[clamp(14px,1.3vw,16px)] text-white shadow-[0_6px_14px_rgba(34,168,69,0.35)] active:scale-95"
          style={{ background: YESIL }}
          aria-label={`${g.ders} ödülünü al: ${g.odul} çiçek`}
        >
          <Obj name="flower" size={20} shadow={false} /> Ödülü Al
        </button>
      ) : (
        <button
          onClick={() => {
            sfx('tap')
            g.ac()
          }}
          className={`mk-display flex min-h-[44px] shrink-0 items-center gap-2 rounded-full px-[clamp(14px,1.4vw,20px)] text-[clamp(14px,1.3vw,16px)] active:scale-95 ${g.ilerleme > 0 ? 'text-white shadow-[0_6px_14px_rgba(91,63,214,0.35)]' : 'border-2 border-[#b9a8ee] bg-white'}`}
          style={g.ilerleme > 0 ? { background: MOR } : { color: MOR }}
          aria-label={`${g.ders}: ${g.is}. ${g.ilerleme > 0 ? 'Devam et' : 'Başla'}`}
        >
          <Oynat /> {g.ilerleme > 0 ? 'Devam Et' : 'Başla'}
        </button>
      )}
    </li>
  )
}

/** yuvarlak ilerleme halkası: ortasında "2/3 Tamamlandı" */
function Halka({ biten, toplam }: { biten: number; toplam: number }) {
  const r = 44, cevre = 2 * Math.PI * r
  return (
    <div className="relative grid h-[clamp(96px,11vw,150px)] w-[clamp(96px,11vw,150px)] shrink-0 place-items-center rounded-full bg-white shadow-[0_8px_20px_rgba(70,50,140,0.12)]" role="img" aria-label={`${toplam} görevden ${biten} tanesi tamamlandı`}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full -rotate-90">
        <circle cx="50" cy="50" r={r} fill="none" stroke="#e9e4f7" strokeWidth="7" />
        <motion.circle cx="50" cy="50" r={r} fill="none" stroke={YESIL} strokeWidth="7" strokeLinecap="round" strokeDasharray={cevre} initial={{ strokeDashoffset: cevre }} animate={{ strokeDashoffset: cevre * (1 - (toplam ? biten / toplam : 0)) }} transition={{ duration: 0.7 }} />
      </svg>
      <span className="relative flex flex-col items-center leading-none" style={{ color: INK }}>
        <span className="mk-display text-[clamp(22px,2.6vw,34px)]">{biten}/{toplam}</span>
        <span className="mt-1 text-[clamp(10.5px,1vw,13px)] font-bold" style={{ color: SOFT }}>Tamamlandı</span>
      </span>
    </div>
  )
}

export function GorevlerSekmesi({ gunluk, haftalik, hafta }: { gunluk: Gorev[]; haftalik: Gorev[]; hafta: string }) {
  const [sekme, setSekme] = useState<'bugun' | 'hafta' | 'biten'>('bugun')
  const gorevOdul = useGame((s) => s.gorevOdul)
  const odulAl = useGame((s) => s.gorevOdulAl)
  const odevler = useGame((s) => s.odevler)
  const odevSonuc = useGame((s) => s.odevSonuc)
  const go = useGame((s) => s.go)
  const kalanGun = 7 - Math.floor((Date.now() - new Date(hafta + 'T00:00:00Z').getTime()) / 86400000)
  const biten = gunluk.filter((x) => x.done).length
  const hBiten = haftalik.filter((x) => x.done).length
  const kalan = gunluk.length - biten
  // günlük özel ödül: bugünün bütün görevleri bitince bir kez alınır
  const gunAnahtar = `gunluk-odul:${gunluk[0]?.anahtar.split(':')[1] ?? ''}`
  const gunOdulAlindi = gorevOdul.includes(gunAnahtar)
  const tamamlananlar = [...gunluk, ...haftalik].filter((x) => x.done)
  const liste = sekme === 'bugun' ? gunluk : sekme === 'hafta' ? haftalik : tamamlananlar
  // sıradaki işler: bekleyen ödevler (son günü yakın olan önce), sonra bitmemiş haftalık görevler
  const bekleyenOdev = odevler
    .filter((o) => !odevSonuc[o.id])
    .sort((x, y) => (odevKalanGun(x.son) ?? 999) - (odevKalanGun(y.son) ?? 999))
    .slice(0, 3)
  const siradaki = haftalik.filter((x) => !x.done).slice(0, Math.max(0, 3 - bekleyenOdev.length))
  const SEKMELER = [
    ['bugun', `Bugün (${gunluk.length})`, 'calendar', `Bugün (${gunluk.length})`],
    ['hafta', `Bu Hafta (${haftalik.length})`, 'calendar', `Hafta (${haftalik.length})`],
    ['biten', `Tamamlananlar${tamamlananlar.length ? ` (${tamamlananlar.length})` : ''}`, 'target', `Biten${tamamlananlar.length ? ` (${tamamlananlar.length})` : ''}`],
  ] as const
  const kart = 'rounded-[26px] border-2 border-[#dccff5] bg-white p-[clamp(14px,1.5vw,22px)] shadow-[0_10px_24px_rgba(70,50,140,0.10)]'

  return (
    <div className="flex flex-col gap-[clamp(12px,1.6vw,20px)]" style={{ color: INK }}>
      {/* başlık */}
      <header className="flex items-center gap-[clamp(10px,1.2vw,16px)]">
        <span className="grid h-[clamp(46px,5vw,64px)] w-[clamp(46px,5vw,64px)] shrink-0 place-items-center rounded-full shadow-[0_8px_18px_rgba(91,63,214,0.30)]" style={{ background: 'linear-gradient(160deg,#8f77ee,#5b3fd6)' }}>
          <svg width="55%" height="55%" viewBox="0 0 24 24" fill="none" aria-hidden>
            <rect x="3.500" y="3.500" width="17" height="17" rx="4" fill="#fff" />
            <path d="M8 12.300l2.800 2.800L16.200 9.500" stroke={MOR} strokeWidth="2.400" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <div className="min-w-0">
          <h1 className="mk-display text-[clamp(24px,3vw,40px)] leading-none">Görevlerim</h1>
          <p className="mt-1 text-[clamp(13px,1.3vw,16px)] font-semibold" style={{ color: SOFT }}>Bugünkü ve yaklaşan tüm görevlerini burada görebilirsin.</p>
        </div>
      </header>

      <SoruKutusuKarti />

      {/* özet: bugünkü görevler + günlük ödül */}
      <section className="relative flex flex-col gap-[clamp(12px,1.6vw,24px)] overflow-hidden rounded-[28px] border-2 border-[#dccff5] p-[clamp(14px,2vw,30px)] shadow-[0_10px_24px_rgba(70,50,140,0.10)] sm:flex-row sm:items-center" style={{ background: 'linear-gradient(120deg,#ece6fd 0%,#e3dcfb 55%,#ddd5f9 100%)' }}>
        <div className="flex items-center gap-[clamp(12px,1.6vw,26px)]">
          <div className="min-w-0 flex-1 sm:flex-none">
            <h2 className="mk-display text-[clamp(20px,2.3vw,32px)] leading-tight">Bugünkü Görevlerim</h2>
            <p className="mt-1 max-w-[260px] text-[clamp(13.5px,1.4vw,18px)] font-semibold leading-snug" style={{ color: SOFT }}>
              {kalan === 0 ? 'Bugünün bütün görevlerini bitirdin! 🎉' : biten === 0 ? `Günü tamamlamak için ${gunluk.length} görevini bitir! 🚀` : `Harika gidiyorsun! ${kalan} görevin kaldı. 🚀`}
            </p>
          </div>
          <Halka biten={biten} toplam={gunluk.length} />
        </div>
        <span className="hidden h-[clamp(70px,8vw,110px)] w-[2px] shrink-0 bg-[#cfc4f1] sm:block" aria-hidden />
        <div className="flex min-w-0 flex-1 items-center gap-[clamp(10px,1.2vw,18px)]">
          <span className="grid h-[clamp(52px,6vw,84px)] w-[clamp(52px,6vw,84px)] shrink-0 place-items-center rounded-full bg-white/80 text-[clamp(28px,3.4vw,46px)] shadow-[0_6px_14px_rgba(70,50,140,0.10)]" aria-hidden>🎁</span>
          <div className="min-w-0">
            <h3 className="mk-display text-[clamp(17px,1.9vw,25px)] leading-tight">Günlük Ödül</h3>
            {gunOdulAlindi ? (
              <p className="text-[clamp(13px,1.3vw,16.5px)] font-bold text-[#1f8a3a]">Bugünün özel ödülünü aldın. Yarın yine gel!</p>
            ) : kalan === 0 ? (
              <button
                onClick={() => {
                  sfx('correct')
                  odulAl(gunAnahtar, GUNLUK_ODUL)
                }}
                className="mk-display mt-1 flex min-h-[44px] items-center gap-1.5 rounded-full px-4 text-[clamp(14px,1.3vw,16px)] text-white shadow-[0_6px_14px_rgba(34,168,69,0.35)] active:scale-95"
                style={{ background: YESIL }}
              >
                <Obj name="flower" size={20} shadow={false} /> +{GUNLUK_ODUL} Özel Ödülü Al
              </button>
            ) : (
              <p className="text-[clamp(13px,1.3vw,16.5px)] font-semibold leading-snug" style={{ color: SOFT }}>
                Tüm görevleri bitir, özel ödülünü kazan! <span className="whitespace-nowrap font-extrabold" style={{ color: INK }}>+{GUNLUK_ODUL} çiçek</span>
              </p>
            )}
          </div>
        </div>
        <div className="pointer-events-none hidden shrink-0 self-end lg:block" style={{ marginBottom: 'calc(-1 * clamp(14px,2vw,30px))' }} aria-hidden>
          <Mascot pose={kalan === 0 ? 'cheer' : 'wave'} size={150} />
        </div>
      </section>

      <div className="grid items-start gap-[clamp(12px,1.6vw,20px)] pc:grid-cols-[1.5fr_1fr]">
        {/* görev listesi */}
        <div className="flex min-w-0 flex-col gap-[clamp(10px,1.2vw,16px)]">
          <div className="grid grid-cols-3 gap-1.5 sm:flex sm:flex-wrap sm:gap-2" role="tablist" aria-label="Görev türü">
            {SEKMELER.map(([id, ad, ikon, kisa]) => (
              <button
                key={id}
                role="tab"
                aria-selected={sekme === id}
                onClick={() => {
                  sfx('tap')
                  setSekme(id)
                }}
                aria-label={ad}
                className={`mk-display flex min-h-[46px] min-w-0 items-center justify-center gap-1.5 rounded-full px-2 text-[clamp(13px,3.6vw,15px)] transition sm:gap-2 sm:px-[clamp(12px,1.5vw,22px)] sm:text-[clamp(14px,1.35vw,17px)] ${sekme === id ? 'text-white shadow-[0_6px_14px_rgba(91,63,214,0.35)]' : 'border-2 border-[#dccff5] bg-white'}`}
                style={sekme === id ? { background: MOR } : undefined}
              >
                <span className="hidden shrink-0 min-[400px]:block"><Obj name={ikon} size={20} shadow={false} /></span>
                <span className="truncate sm:hidden">{kisa}</span>
                <span className="hidden sm:inline">{ad}</span>
              </button>
            ))}
          </div>
          {liste.length === 0 ? (
            <p className={`${kart} text-center text-[15px] font-bold`} style={{ color: SOFT }}>Henüz tamamlanan görev yok. İlk görevini bitirince burada görünür.</p>
          ) : (
            <ul className="flex flex-col gap-[clamp(8px,1vw,14px)]">
              {/* görev kartlarının arasında (2. karttan sonra) öğretmenlerden kitap önerileri; kitap yoksa hiçbir şey çizilmez */}
              {liste.flatMap((g, i) => [
                ...(sekme !== 'biten' && i === 2 ? [<SponsorluAlan key="kitap-onerileri" />] : []),
                <GorevSatiri key={g.anahtar} g={g} />,
              ])}
              {sekme !== 'biten' && liste.length <= 2 && <SponsorluAlan key="kitap-onerileri" />}
            </ul>
          )}
          {sekme === 'hafta' && (
            <p className="text-[13px] font-bold" style={{ color: SOFT }}>
              Haftalık görevler pazartesi yenilenir · {kalanGun} gün kaldı
            </p>
          )}
        </div>

        {/* yan sütun */}
        <div className="flex min-w-0 flex-col gap-[clamp(12px,1.6vw,20px)]">
          <section className={kart}>
            <h2 className="mk-display flex items-center gap-3 text-[clamp(18px,1.9vw,25px)] leading-tight">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[14px] bg-[#ece6fb]">
                <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden>
                  <rect x="3" y="13" width="4.500" height="8" rx="1.500" fill="#a892f0" />
                  <rect x="9.800" y="8.500" width="4.500" height="12.500" rx="1.500" fill="#7c5ce8" />
                  <rect x="16.500" y="4" width="4.500" height="17" rx="1.500" fill={MOR} />
                </svg>
              </span>
              Haftalık İlerlemem
            </h2>
            <p className="mt-1.5 text-[clamp(13.5px,1.3vw,16px)] font-semibold" style={{ color: SOFT }}>
              {haftalik.length} görevden {hBiten} tanesi tamamlandı.
            </p>
            <div className="mt-3 flex items-center gap-3">
              <span className="h-3.5 flex-1 overflow-hidden rounded-full bg-[#e4def5]">
                <motion.span className="block h-full rounded-full" style={{ background: 'linear-gradient(90deg,#8f77ee,#5b3fd6)' }} initial={{ width: 0 }} animate={{ width: `${haftalik.length ? (hBiten / haftalik.length) * 100 : 0}%` }} />
              </span>
              <span className="mk-display shrink-0 text-[clamp(15px,1.5vw,19px)] tabular-nums">{hBiten}/{haftalik.length}</span>
            </div>
          </section>

          <section className={kart}>
            <h2 className="mk-display flex items-center gap-3 text-[clamp(18px,1.9vw,25px)] leading-tight">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[14px] bg-[#ece6fb]">
                <Obj name="calendar" size={26} shadow={false} />
              </span>
              Sonraki Görevler
            </h2>
            {bekleyenOdev.length + siradaki.length === 0 ? (
              <p className="mt-3 text-[14.5px] font-bold" style={{ color: SOFT }}>Şimdilik sırada bekleyen görev yok. 🎉</p>
            ) : (
              <ul className="mt-2 flex flex-col divide-y-2 divide-[#eee8fb]">
                {bekleyenOdev.map((o) => {
                  const k = odevKalanGun(o.son)
                  return (
                    <li key={o.id}>
                      <button onClick={() => { sfx('whoosh'); go({ name: 'odev', id: o.id }) }} className="flex w-full items-center gap-3 py-2.5 text-left" aria-label={`Ödev: ${o.baslik}. Aç`}>
                        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[14px] bg-[#fff1dc]">
                          <Obj name="memo" size={30} shadow={false} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="mk-display block truncate text-[clamp(15px,1.5vw,18px)] leading-tight">{o.baslik}</span>
                          <span className="block truncate text-[13px] font-semibold" style={{ color: SOFT }}>Ödev · {o.sorular.length} soru</span>
                        </span>
                        <span className={`shrink-0 rounded-full px-3 py-1.5 text-[12.5px] font-extrabold ${k !== null && k <= 1 ? 'bg-[#fde3e1] text-[#b8302c]' : 'bg-[#fff1dc] text-[#a9620c]'}`}>{sonYazi(o.son) || 'Süresiz'}</span>
                      </button>
                    </li>
                  )
                })}
                {siradaki.map((g) => (
                  <li key={g.anahtar}>
                    <button onClick={() => { sfx('tap'); g.ac() }} className="flex w-full items-center gap-3 py-2.5 text-left" aria-label={`${g.ders}: ${g.is}. Başla`}>
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[14px]" style={{ background: gorevZemin(g.id) }}>
                        <Obj name={gorevIkon(g.id)} size={30} shadow={false} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="mk-display block truncate text-[clamp(15px,1.5vw,18px)] leading-tight">{g.ders}</span>
                        <span className="block truncate text-[13px] font-semibold" style={{ color: SOFT }}>{g.is}</span>
                      </span>
                      <span className="shrink-0 rounded-full bg-[#ece6fb] px-3 py-1.5 text-[12.5px] font-extrabold" style={{ color: MOR }}>{kalanGun <= 1 ? 'Son gün' : `${kalanGun} gün`}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  )
}

/** HAFTANIN SIRALAMASI — Başarılar ekranının üst sekmelerinden biri (kendi verisini kendisi hesaplar) */
export function HaftaSiralamasi() {
  const avatar = useGame((s) => s.avatar)
  const nickname = useGame((s) => s.nickname)
  const sessions = useGame((s) => s.sessions)
  const hafta = haftaBasi()
  const haftaYildiz = sessions.filter((s) => s.date.slice(0, 10) >= hafta).reduce((a, s) => a + s.stars, 0)
  const satirlar = [
    { ben: true, ad: adBenzersiz(nickname || 'Kaşif', KARAKTERLER.map((k) => k.ad)), avatar: '', yildiz: haftaYildiz },
    ...KARAKTERLER.map((k) => ({ ben: false, ad: k.ad, avatar: k.avatar, yildiz: karakterYildizi(k.ad, hafta) })),
  ].sort((a, b) => b.yildiz - a.yildiz || (a.ben ? -1 : 1))
  const madalya = ['#f5b301', '#9aa3b8', '#c9803a']
  const arkadaslar = useGame((x) => x.arkadaslar)
  const [acik, setAcik] = useState<string | null>(null) // profili açık satırın adı
  const secili = satirlar.find((x) => x.ad === acik)
  const [ara, setAra] = useState('')
  const kucuk = (x: string) => x.toLocaleLowerCase('tr').trim()
  const gorunen = satirlar.map((x, i) => ({ ...x, sira: i + 1 })).filter((x) => kucuk(x.ad).includes(kucuk(ara)))

  return (
    <div className="mx-auto w-full max-w-[640px]">
      <Kart baslik="Haftanın Sıralaması" ikon="trophy">
        <label className="mb-3 flex items-center gap-2 rounded-full border-2 border-[#b9a8ee] bg-[#f8f5fe] px-3 py-2">
          <Obj name="magnifier" size={22} shadow={false} />
          <input value={ara} onChange={(e) => setAra(e.target.value.slice(0, 16))} placeholder="Arkadaşını ara" aria-label="Arkadaşını ara" className="min-w-0 flex-1 bg-transparent text-[15px] font-bold outline-none placeholder:text-[#8f84b8]" style={{ color: INK }} />
          {ara && (
            <button onClick={() => setAra('')} aria-label="Aramayı temizle" className="grid h-7 w-7 place-items-center rounded-full bg-[#e6defb] text-[16px] font-black" style={{ color: INK }}>
              ×
            </button>
          )}
        </label>
        {gorunen.length === 0 && (
          <p className="rounded-[16px] bg-[#f8f5fe] px-3 py-4 text-center text-[14px] font-bold" style={{ color: SOFT }} aria-live="polite">
            “{ara}” adında bir kaşif bulunamadı.
          </p>
        )}
        <ol className="flex flex-col gap-1.5" aria-label="Bu haftanın yıldız sıralaması">
          {gorunen.map((s) => ((i) => (
            <li key={s.ad + i}>
              <button
                onClick={() => {
                  sfx('tap')
                  setAcik(s.ad)
                }}
                aria-label={`${i + 1}. ${s.ad}, ${s.yildiz} yıldız. Profili aç`}
                aria-current={s.ben ? 'true' : undefined}
                className={`flex w-full items-center gap-3 rounded-[16px] px-2.5 py-1.5 text-left transition hover:brightness-[0.97] ${s.ben ? 'border-[3px] border-[#5b3fd6] bg-[#ece6fb]' : 'border-2 border-[#eee8fb] bg-[#faf8fe]'}`}
              >
              <span className="mk-display grid h-8 w-8 shrink-0 place-items-center rounded-full text-[15px]" style={{ background: madalya[i] ?? '#e6defb', color: i < 3 ? '#fff' : INK }}>
                {i + 1}
              </span>
              <span className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-full bg-[#dcf1ff]">{s.ben ? <Avatar config={avatar} bust size={40} /> : <Rozet avatar={s.avatar} size={40} />}</span>
              <span className="min-w-0 flex-1 truncate text-[15px] font-extrabold" style={{ color: INK }}>
                {s.ad}
                {s.ben && <span className="ml-1.5 rounded-full bg-[#5b3fd6] px-2 py-0.5 text-[11px] text-white">Sen</span>}
                {!s.ben && arkadaslar.includes(s.ad) && <span className="ml-1.5 rounded-full bg-[#22a845] px-2 py-0.5 text-[11px] text-white">Arkadaş</span>}
              </span>
              <span className="mk-display flex items-center gap-1 text-[17px] tabular-nums" style={{ color: INK }}>
                <Obj name="star" size={20} shadow={false} /> {s.yildiz}
              </span>
              </button>
            </li>
          ))(s.sira - 1))}
        </ol>
        <p className="mt-3 text-[13px] font-bold leading-snug" style={{ color: SOFT }}>
          Bu hafta topladığın yıldızlarla kaşif karakterleriyle yarışıyorsun. Bir satıra dokun, profilini gör ve arkadaş ol!
        </p>
        {arkadaslar.length > 0 && (
          <button
            onClick={() => {
              sfx('whoosh')
              useGame.getState().go({ name: 'yarisma', arkadas: 'lobi' })
            }}
            className="mk-display mt-3 w-full rounded-full bg-[#5b3fd6] px-5 py-2.5 text-[18px] text-white shadow-[0_8px_18px_rgba(91,63,214,0.35)] active:scale-95"
          >
            Arkadaşlarımla Oyna ({arkadaslar.length})
          </button>
        )}
      </Kart>
      <AnimatePresence>{secili && <ProfilKarti key={secili.ad} satir={secili} sira={satirlar.indexOf(secili) + 1} hafta={hafta} kapat={() => setAcik(null)} />}</AnimatePresence>
    </div>
  )
}

/* ---------------------------------------------------------------- profil kartı + arkadaşlık */
const SEVDIGI = ['Türkçe', 'Matematik', 'Fen Bilimleri', 'Hayat Bilgisi', 'Bulmacalar', 'Yarışma Modu']
const SOZ = ['Her gün biraz, her gün daha iyi!', 'Merak eden öğrenir.', 'Yanlış yapmak öğrenmenin parçası.', 'Bugün yeni ne keşfetsek?', 'Birlikte öğrenmek daha güzel.']

export function ProfilKarti({ satir, sira, hafta, kapat }: { satir: { ben: boolean; ad: string; avatar: string; yildiz: number }; sira: number; hafta: string; kapat: () => void }) {
  const st = useGame()
  const arkadas = st.arkadaslar.includes(satir.ad)
  const [istek, setIstek] = useState(false) // istek gönderildi, yanıt bekleniyor
  // kaşif karakteri isteği kısa bir süre sonra kabul eder
  useEffect(() => {
    if (!istek) return
    const t = setTimeout(() => {
      st.arkadasDegistir(satir.ad, true)
      setIstek(false)
      sfx('correct')
    }, 1600)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [istek])
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && kapat()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [kapat])

  const r = (n: string) => tohum(satir.ad + '|' + n)
  const bilgi = satir.ben
    ? { seviye: levelFromXp(st.xp).level, toplam: st.stars, rozet: Object.keys(st.badges).length, sevdigi: '', soz: '' }
    : { seviye: 3 + Math.floor(r('sv') * 9), toplam: 120 + Math.floor(r('ty') * 480) + satir.yildiz, rozet: 4 + Math.floor(r('rz') * 14), sevdigi: SEVDIGI[Math.floor(r('dr') * SEVDIGI.length)], soz: SOZ[Math.floor(r('sz') * SOZ.length)] }
  const kutu = (ikon: string, deger: number | string, ad: string) => (
    <div className="flex flex-col items-center rounded-[18px] border-2 border-[#e6defb] bg-[#f8f5fe] px-2 py-2.5">
      <Obj name={ikon} size={28} shadow={false} />
      <span className="mk-display text-[22px] leading-tight" style={{ color: INK }}>{deger}</span>
      <span className="text-[12px] font-extrabold" style={{ color: SOFT }}>{ad}</span>
    </div>
  )

  return (
    <motion.div className="fixed inset-0 z-50 grid place-items-center bg-[#1b2559]/45 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={kapat}>
      <motion.div role="dialog" aria-modal="true" aria-label={`${satir.ad} profili`} onClick={(e) => e.stopPropagation()} initial={{ scale: 0.9, y: 16 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.92, opacity: 0 }} className="relative w-[min(420px,94vw)] rounded-[30px] border-2 border-[#b9a8ee] bg-white p-5 shadow-[0_24px_50px_rgba(40,25,110,0.35)]">
        <button onClick={kapat} aria-label="Kapat" className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-[#ece6fb] text-[20px] font-black" style={{ color: INK }}>
          ×
        </button>
        <div className="flex flex-col items-center gap-1 text-center">
          <span className="grid h-24 w-24 place-items-center overflow-hidden rounded-full border-[4px] border-[#b9a8ee] bg-[#dcf1ff]">{satir.ben ? <Avatar config={st.avatar} bust size={92} /> : <Rozet avatar={satir.avatar} size={92} />}</span>
          <h3 className="mk-display mt-1 text-[26px] leading-tight" style={{ color: INK }}>{satir.ad}</h3>
          <p className="text-[14px] font-extrabold" style={{ color: SOFT }}>
            {satir.ben ? 'Bu senin profilin' : 'Kaşif karakteri'} · Bu hafta {sira}. sırada
          </p>
          {bilgi.soz && <p className="mt-1 rounded-full bg-[#f3effd] px-3 py-1 text-[14px] font-bold" style={{ color: INK }}>“{bilgi.soz}”</p>}
        </div>
        <div className="mt-4 grid grid-cols-4 gap-2">
          {kutu('trophy', bilgi.seviye, 'Seviye')}
          {kutu('star', satir.yildiz, 'Bu hafta')}
          {kutu('star', bilgi.toplam, 'Toplam')}
          {kutu('medal', bilgi.rozet, 'Rozet')}
        </div>
        {bilgi.sevdigi && (
          <p className="mt-3 text-center text-[14px] font-bold" style={{ color: SOFT }}>
            En sevdiği: <b style={{ color: INK }}>{bilgi.sevdigi}</b>
          </p>
        )}
        {!satir.ben && (
          <div className="mt-4 flex flex-col items-center gap-2" aria-live="polite">
            {arkadas ? (
              <>
                <span className="mk-display rounded-full bg-[#e3f5d6] px-4 py-2 text-[17px] text-[#1f7a35]">✓ Arkadaşsınız</span>
                <button
                  onClick={() => {
                    sfx('whoosh')
                    st.go({ name: 'yarisma', arkadas: satir.ad })
                  }}
                  className="mk-display rounded-full bg-[#5b3fd6] px-6 py-2.5 text-[18px] text-white shadow-[0_8px_18px_rgba(91,63,214,0.35)] active:scale-95"
                >
                  Birlikte oyna
                </button>
                <button onClick={() => st.arkadasDegistir(satir.ad, false)} className="text-[13px] font-extrabold underline" style={{ color: SOFT }}>
                  Arkadaşlıktan çıkar
                </button>
              </>
            ) : istek ? (
              <span className="mk-display rounded-full bg-[#ece6fb] px-4 py-2 text-[17px]" style={{ color: INK }}>İstek gönderildi…</span>
            ) : (
              <button
                onClick={() => {
                  sfx('tap')
                  setIstek(true)
                }}
                className="mk-display rounded-full bg-[#5b3fd6] px-6 py-2.5 text-[18px] text-white shadow-[0_8px_18px_rgba(91,63,214,0.35)] active:scale-95"
              >
                Arkadaşlık isteği gönder
              </button>
            )}
          </div>
        )}
        <p className="mt-3 text-center text-[12px] font-bold leading-snug" style={{ color: SOFT }}>
          {satir.ben ? `Hafta başı: ${hafta.split('-').reverse().join('.')}` : 'Kaşif karakterleri uygulamanın kahramanlarıdır; gerçek kişi değildir.'}
        </p>
      </motion.div>
    </motion.div>
  )
}
