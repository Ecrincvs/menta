/**
 * GÖREVLER — günlük + haftalık görevler (ilerleme çubuğu, ödül elle alınır) ve haftalık sıralama tablosu.
 * Görevler oynanan oturumlardan (`sessions`) türetilir; ödül bir kez alınır (`gorevOdul`).
 * Sıralama: uygulamanın sunucusu olmadığı için tabloda çocuğun karşısında KAŞİF KARAKTERLERİ yer alır
 * (gerçek kişi değildir; puanları haftanın gününe göre belirlenir ve ekranda böyle olduğu yazılır).
 */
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
  const haftalikG: Gorev[] = [
    g('h-gun', hafta, 'Düzenli Kaşif', 'Bu hafta 4 farklı gün oyna', new Set(haftalik.map((s) => s.date.slice(0, 10))).size, 4, 15, derslereGit),
    g('h-etkinlik', hafta, 'Büyük Yolculuk', 'Bu hafta 20 etkinlik tamamla', haftalik.length, 20, 20, derslereGit),
    g('h-yildiz', hafta, 'Yıldız Yağmuru', 'Bu hafta 10 kez 3 yıldız al', haftalik.filter((s) => s.stars === 3).length, 10, 20, derslereGit),
    g('h-ders', hafta, 'Her Dersten', 'Bütün derslerinden en az birer etkinlik yap', dersler.filter((k) => haftalik.some((s) => dersi(s.gameId) === k.id)).length, Math.max(1, dersler.length), 15, derslereGit),
  ]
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

function GorevSatiri({ g }: { g: Gorev }) {
  const alindi = useGame((s) => s.gorevOdul.includes(g.anahtar))
  const odulAl = useGame((s) => s.gorevOdulAl)
  return (
    <li className="flex items-center gap-3 rounded-[18px] border-2 border-[#e6defb] bg-[#f8f5fe] px-3 py-2.5">
      <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-[16px] font-black text-white ${g.done ? 'bg-[#22a845]' : 'border-[2.5px] border-[#8f84b8] bg-white'}`}>{g.done ? '✓' : ''}</span>
      <div className="min-w-0 flex-1">
        <p className="text-[clamp(14px,1.3vw,16px)] leading-snug" style={{ color: INK }}>
          <b className="font-extrabold">{g.ders}:</b> {g.is}
        </p>
        <div className="mt-1.5 flex items-center gap-2">
          <span className="h-2.5 flex-1 overflow-hidden rounded-full bg-[#d5cdea]">
            <motion.span className="block h-full rounded-full" style={{ background: g.done ? '#2fb84f' : '#7c5ce8' }} initial={{ width: 0 }} animate={{ width: `${(g.ilerleme / g.hedef) * 100}%` }} />
          </span>
          <span className="text-[12px] font-extrabold tabular-nums" style={{ color: SOFT }}>
            {g.ilerleme} / {g.hedef}
          </span>
        </div>
      </div>
      {alindi ? (
        <span className="shrink-0 rounded-full bg-[#e3f5d6] px-3 py-1.5 text-[13px] font-extrabold text-[#1f7a35]">Alındı</span>
      ) : g.done ? (
        <button
          onClick={() => {
            sfx('correct')
            odulAl(g.anahtar, g.odul)
          }}
          className="mk-display flex shrink-0 items-center gap-1 rounded-full bg-[#5b3fd6] px-3 py-1.5 text-[15px] text-white shadow-[0_5px_12px_rgba(91,63,214,0.35)] active:scale-95"
          aria-label={`Ödülü al: ${g.odul} çiçek`}
        >
          <Obj name="flower" size={20} shadow={false} /> +{g.odul} Al
        </button>
      ) : (
        <button
          onClick={() => {
            sfx('tap')
            g.ac()
          }}
          className="flex shrink-0 items-center gap-1 rounded-full border-2 border-[#b9a8ee] bg-white px-3 py-1.5 text-[13px] font-extrabold"
          style={{ color: INK }}
          aria-label={`${g.is}. Ödül ${g.odul} çiçek. Başla`}
        >
          <Obj name="flower" size={18} shadow={false} /> +{g.odul}
        </button>
      )}
    </li>
  )
}

export function GorevlerSekmesi({ gunluk, haftalik, hafta }: { gunluk: Gorev[]; haftalik: Gorev[]; hafta: string }) {
  const kalanGun = 7 - Math.floor((Date.now() - new Date(hafta + 'T00:00:00Z').getTime()) / 86400000)
  const sayac = (l: Gorev[]) => (
    <span className="rounded-full bg-[#ece6fb] px-3 py-1 text-[13px] font-extrabold" style={{ color: INK }}>
      {l.filter((x) => x.done).length} / {l.length}
    </span>
  )
  return (
    <div className="grid gap-[clamp(12px,1.6vw,20px)] lg:grid-cols-2">
      <Kart baslik="Bugünkü Görevlerim" ikon="memo" sag={sayac(gunluk)}>
        <ul className="flex flex-col gap-2">
          {gunluk.map((g) => (
            <GorevSatiri key={g.anahtar} g={g} />
          ))}
        </ul>
      </Kart>
      <Kart baslik="Haftalık Görevler" ikon="calendar" sag={sayac(haftalik)}>
        <ul className="flex flex-col gap-2">
          {haftalik.map((g) => (
            <GorevSatiri key={g.anahtar} g={g} />
          ))}
        </ul>
        <p className="mt-2 text-[13px] font-bold" style={{ color: SOFT }}>
          Haftalık görevler pazartesi yenilenir · {kalanGun} gün kaldı
        </p>
      </Kart>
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
