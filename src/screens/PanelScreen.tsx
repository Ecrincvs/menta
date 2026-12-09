/**
 * ANA SAYFA (EĞİTİM PANELİ) — referans: docs/reference/egitim-paneli-referans.png
 * Sol menü · karşılama + büyük resim · 5 ders kartı · bugünkü görevler, öğrenme yolculuğu, son rozetler.
 * Görseller referanstan kırpılır: `node scripts/art/panel-kirp.mjs` → public/assets/art/panel/
 */
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState, type ReactNode } from 'react'
import { useGame } from '../state/store'
import { Avatar } from '../characters/Avatar'
import { Obj } from '../components/ui/Obj'
import { Medal } from '../components/Medal'
import { SettingsDialog } from '../components/SettingsDialog'
import { Logo } from '../components/Logo'
import { SUBJECTS, subjectOpenFor } from '../content/subjects'
import { GRADES } from '../content/grades'
import { dersGirisi } from '../content/yollar'
import { badgeById, badgesFor, streakDays, type Badge } from '../rewards/badges'
import { levelFromXp } from '../learning/mastery'
import { sfx } from '../audio/sfx'
import { OyunlarSekmesi } from './OyunlarSekmesi'
import { GorevlerSekmesi, useGorevler } from './GorevlerSekmesi'
import type { SubjectId } from '../content/types'

export type PanelSekme = 'ana' | 'dersler' | 'gorevler' | 'oyunlar'

const ART = '/assets/art/panel'
const INK = '#1b2559'
const SOFT = '#5b6486'

/** ders kartları: referanstaki sıra, başlık ve pastel zemin (zemin rengi kırpılan çizimin üst kenarıyla aynı) */
const KARTLAR: { id: SubjectId; ad: string; bg: string; ink: string; golge: string }[] = [
  { id: 'turkce', ad: 'Türkçe', bg: '#fddbdd', ink: '#6d1423', golge: 'rgba(240,120,130,0.30)' },
  { id: 'matematik', ad: 'Matematik', bg: '#c5e3ff', ink: '#14275f', golge: 'rgba(90,150,235,0.30)' },
  { id: 'hayat', ad: 'Hayat Bilgisi', bg: '#d9f3b8', ink: '#1d4417', golge: 'rgba(110,190,80,0.30)' },
  { id: 'fen', ad: 'Fen Bilimleri', bg: '#eddfff', ink: '#33186e', golge: 'rgba(150,110,235,0.28)' },
  { id: 'tarih', ad: 'Keşif ve Tarih', bg: '#fbf3dc', ink: '#5c310d', golge: 'rgba(230,170,80,0.30)' },
]

function useGenislik() {
  const [w, setW] = useState(() => window.innerWidth)
  useEffect(() => {
    const f = () => setW(window.innerWidth)
    window.addEventListener('resize', f)
    return () => window.removeEventListener('resize', f)
  }, [])
  return w
}

export function PanelScreen({ sekme: ilk = 'ana' }: { sekme?: PanelSekme }) {
  const st = useGame()
  const { go, grade, sessions, badges } = st
  const [sekme, setSekme] = useState<PanelSekme>(ilk)
  const [ayar, setAyar] = useState(false)
  const [not, setNot] = useState<string | null>(null)
  const vw = useGenislik()

  // sınıf seçilmeden panel açılmaz
  useEffect(() => {
    if (grade === null) go({ name: 'grade' })
  }, [grade, go])
  useEffect(() => {
    if (!not) return
    const t = setTimeout(() => setNot(null), 4500)
    return () => clearTimeout(t)
  }, [not])

  const gm = GRADES.find((g) => g.grade === grade)
  const lv = levelFromXp(st.xp)
  const seri = streakDays(sessions)

  const dersAc = (id: SubjectId) => {
    const s = SUBJECTS.find((x) => x.id === id)!
    if (!subjectOpenFor(id, grade)) {
      sfx('wrong')
      setNot(`${KARTLAR.find((k) => k.id === id)!.ad} dersi ${s.grades[0]}. sınıfta başlıyor!`)
      return
    }
    sfx('whoosh')
    go(dersGirisi(id, grade))
  }

  // görevler: günlük + haftalık (bkz. GorevlerSekmesi.tsx); ana sayfadaki kutu günlük görevleri gösterir
  const gv = useGorevler(
    KARTLAR.filter((k) => subjectOpenFor(k.id, grade)).map((k) => ({ id: k.id, ad: k.ad })),
    dersAc,
    () => setSekme('dersler'),
  )
  const gorevler = gv.gunluk
  const bitti = gorevler.filter((g) => g.done).length

  // rozetler: son kazanılanlar + sıradaki hedef
  const ctx = { grade, stars: st.stars, letterIdx: st.letterIdx, sessions, gameResults: st.gameResults, owned: st.owned, treasureCount: st.treasureCount }
  const kazanilan = Object.entries(badges)
    .sort((a, b) => b[1].localeCompare(a[1]))
    .map(([id]) => badgeById(id))
    .filter((b): b is Badge => !!b)
  const bekleyen = badgesFor(grade)
    .filter((b) => !badges[b.id])
    .map((b) => ({ b, p: b.progress(ctx) }))
    .filter((x) => x.p.cur < x.p.target)
    .sort((x, y) => y.p.cur / y.p.target - x.p.cur / x.p.target)
  const hedef = bekleyen[0]
  const vitrin: { b: Badge; var: boolean }[] = [...kazanilan.slice(0, 3).map((b) => ({ b, var: true })), ...bekleyen.map((x) => ({ b: x.b, var: false }))].slice(0, 3)

  const menu: { id: string; ad: string; ikon: ReactNode; aktif?: boolean; ac: () => void }[] = [
    { id: 'ana', ad: 'Ana Sayfa', ikon: <IkonEv />, aktif: sekme === 'ana', ac: () => setSekme('ana') },
    { id: 'dersler', ad: 'Dersler', ikon: <IkonKitap />, aktif: sekme === 'dersler', ac: () => setSekme('dersler') },
    { id: 'gorevler', ad: 'Görevler', ikon: <IkonGorev />, aktif: sekme === 'gorevler', ac: () => setSekme('gorevler') },
    { id: 'oyunlar', ad: 'Oyunlar', ikon: <IkonOyun />, aktif: sekme === 'oyunlar', ac: () => setSekme('oyunlar') },
    { id: 'basarilar', ad: 'Başarılar', ikon: <IkonKupa />, ac: () => go({ name: 'hazine', tab: 'rozet' }) },
    { id: 'profil', ad: 'Profil', ikon: <IkonKisi />, ac: () => go({ name: 'avatar' }) },
  ]
  const tikla = (f: () => void) => () => {
    sfx('tap')
    f()
  }

  const dersKartlari = (
    <div className="grid grid-cols-2 gap-[clamp(8px,1vw,14px)] sm:grid-cols-3 lg:grid-cols-5">
      {KARTLAR.map((k, i) => {
        const acik = subjectOpenFor(k.id, grade)
        const s = SUBJECTS.find((x) => x.id === k.id)!
        return (
          <motion.button
            key={k.id}
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.05 * i, type: 'spring', stiffness: 240, damping: 22 }}
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => dersAc(k.id)}
            aria-label={acik ? k.ad : `${k.ad}, ${s.grades[0]}. sınıfta açılır`}
            className="relative flex flex-col overflow-hidden rounded-[26px] border-[3px] text-left"
            style={{ background: k.bg, borderColor: `color-mix(in oklab, ${k.ink} 30%, ${k.bg})`, boxShadow: `0 10px 22px ${k.golge}` }}
          >
            <span className="mk-display whitespace-nowrap px-[7%] pt-[7%] text-[clamp(16px,1.75vw,26px)] leading-tight" style={{ color: k.ink }}>
              {k.ad}
            </span>
            <img src={`${ART}/kart-${k.id}.webp`} alt="" draggable={false} className="mt-auto block w-full" style={{ filter: acik ? undefined : 'grayscale(0.85) opacity(0.6)' }} />
            {!acik && (
              <span className="absolute inset-x-0 bottom-[10%] flex justify-center">
                <span className="flex items-center gap-1 rounded-full bg-white/95 px-3 py-1 text-[13px] font-extrabold shadow" style={{ color: SOFT }}>
                  <Obj name="lock" size={18} shadow={false} /> {s.grades[0]}. sınıfta
                </span>
              </span>
            )}
          </motion.button>
        )
      })}
      {/* Yarışma Modu: 5 ders kartının boş bıraktığı 6. yeri doldurur (telefonda 2, tablette 3 sütun); 5 sütunlu geniş ekranda gizli */}
      <motion.button
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.05 * KARTLAR.length, type: 'spring', stiffness: 240, damping: 22 }}
        whileHover={{ y: -5 }}
        whileTap={{ scale: 0.97 }}
        onClick={tikla(() => go({ name: 'yarisma' }))}
        aria-label="Yarışma Modu"
        className="relative flex flex-col overflow-hidden rounded-[26px] border-[3px] text-left lg:hidden"
        style={{ background: '#fff0c2', borderColor: '#f3d27a', boxShadow: '0 10px 22px rgba(240,180,40,0.30)' }}
      >
        <span className="mk-display whitespace-nowrap px-[7%] pt-[7%] text-[clamp(16px,1.75vw,26px)] leading-tight" style={{ color: '#6b4300' }}>
          Yarışma Modu
        </span>
        <span className="relative mt-auto block aspect-[234/136] w-full">
          <span className="absolute inset-x-[10%] bottom-0 top-[18%] rounded-t-[40%] bg-[#ffe08a]" />
          <span className="absolute inset-0 grid place-items-center">
            <Obj name="trophy" size={'46%'} shadow={false} />
          </span>
          <span className="absolute left-[14%] top-[20%]"><Obj name="star" size={22} shadow={false} /></span>
          <span className="absolute right-[15%] top-[34%]"><Obj name="star" size={16} shadow={false} /></span>
        </span>
        <span className="absolute bottom-[8%] right-[6%] grid h-[clamp(26px,2.6vw,36px)] w-[clamp(26px,2.6vw,36px)] place-items-center rounded-full bg-white text-[16px] font-black shadow" style={{ color: '#b87400' }} aria-hidden>
          ›
        </span>
      </motion.button>
    </div>
  )

  const gorevPaneli = (
    <Kutu baslik="Bugünkü Görevlerim" ikon="memo">
      <div className="flex flex-col rounded-[20px] border-2 border-[#e6defb] bg-[#f8f5fe] px-3 py-1">
        {gorevler.map((g, i) => (
          <button key={g.id} onClick={tikla(g.done ? () => setSekme('gorevler') : g.ac)} className={`flex items-center gap-3 py-2.5 text-left ${i ? 'border-t border-[#dccff5]' : ''}`}>
            <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-[15px] font-black text-white ${g.done ? 'bg-[#22a845]' : 'border-[2.500px] border-[#6f9a7c] bg-white'}`}>{g.done ? '✓' : ''}</span>
            <span className={`text-[clamp(14px,1.35vw,17px)] ${g.done ? 'line-through opacity-55' : ''}`} style={{ color: INK }}>
              <b className="font-extrabold">{g.ders}:</b> {g.is}{' '}
              <span className="whitespace-nowrap text-[13px] font-extrabold opacity-70">
                ({g.ilerleme}/{g.hedef})
              </span>
            </span>
          </button>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-3">
        <span className="h-3 flex-1 overflow-hidden rounded-full bg-[#d5cdea]">
          <motion.span className="block h-full rounded-full bg-[#2fb84f]" initial={{ width: 0 }} animate={{ width: `${(bitti / gorevler.length) * 100}%` }} />
        </span>
        <span className="text-[14px] font-extrabold" style={{ color: INK }}>
          {bitti} / {gorevler.length} Tamamlandı
        </span>
      </div>
    </Kutu>
  )

  const yolculukPaneli = (
    <Kutu baslik="Öğrenme Yolculuğum" ikon="map">
      <div className="relative mb-4">
        <img src={`${ART}/yolculuk.webp`} alt="" draggable={false} className="block aspect-[452/196] w-full rounded-[20px] object-cover" />
        {[
          [24.8, 38.4],
          [46.3, 24.2],
          [66.9, 24.2],
        ].map(([x, y], i) => (
          <span
            key={i}
            className={`absolute grid aspect-square w-[14%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[4px] border-white text-[clamp(14px,1.8vw,22px)] font-black text-white shadow-[0_4px_8px_rgba(90,80,120,0.14)] ${i < bitti ? 'bg-[#22a845]' : 'bg-[#d9d9de]'}`}
            style={{ left: `${x}%`, top: `${y}%` }}
          >
            {i < bitti ? '✓' : ''}
          </span>
        ))}
        <button onClick={tikla(() => go({ name: 'hazine', tab: 'rozet' }))} className="absolute left-[16%] right-[13%] top-[70%] flex min-h-[38%] items-center gap-2 rounded-full bg-[#fffaf3] px-3 py-1.5 text-left shadow-[0_6px_14px_rgba(90,70,40,0.18)]">
          <Obj name="star" size={30} shadow={false} />
          <span className="text-[clamp(11px,1.05vw,14px)] font-bold leading-tight" style={{ color: INK }}>
            {hedef ? (
              <>
                {hedef.b.desc} ({Math.min(hedef.p.cur, hedef.p.target)}/{hedef.p.target}), “{hedef.b.title}” rozetini kazan!
              </>
            ) : (
              'Bütün rozetleri kazandın. Harikasın!'
            )}
          </span>
        </button>
      </div>
    </Kutu>
  )

  const rozetPaneli = (
    <Kutu baslik="Son Kazandığım Rozetler" ikon="medal">
      <button onClick={tikla(() => go({ name: 'hazine', tab: 'rozet' }))} className="grid w-full grid-cols-3 gap-1" aria-label="Rozetlerimi aç">
        {vitrin.map(({ b, var: v }) => (
          <span key={b.id} className="flex flex-col items-center gap-1 text-center">
            <Medal icon={b.icon} tier={b.tier} earned={v} size={Math.max(56, Math.min(84, vw * 0.058))} />
            <span className={`text-[clamp(12px,1.15vw,15px)] font-extrabold leading-tight ${v ? '' : 'opacity-50'}`} style={{ color: INK }}>
              {b.title}
            </span>
          </span>
        ))}
      </button>
      {kazanilan.length === 0 && (
        <p className="mt-2 text-center text-[13px] font-bold" style={{ color: SOFT }}>
          İlk rozetin için bir etkinlik tamamla!
        </p>
      )}
    </Kutu>
  )

  const avatarBoy = Math.max(72, Math.min(150, vw * 0.105))

  return (
    <div className="absolute inset-0 flex bg-[#f6ecdf]" style={{ color: INK }}>
      {/* ------------------------------------------------ sol menü */}
      <aside className="relative hidden w-[clamp(176px,17vw,285px)] shrink-0 flex-col bg-[linear-gradient(180deg,#fdf7f0,#f8ede1)] shadow-[4px_0_24px_rgba(120,90,60,0.08)] md:flex">
        <div className="px-[10%] pb-3 pt-5">
          <Logo size="panel" />
        </div>
        <nav className="relative z-10 flex flex-col gap-1.5 px-[6%]" aria-label="Ana menü">
          {menu.map((m) => (
            <button
              key={m.id}
              onClick={tikla(m.ac)}
              aria-current={m.aktif ? 'page' : undefined}
              className={`flex items-center gap-3 rounded-[16px] px-[10%] py-[clamp(9px,1.3vh,15px)] text-left text-[clamp(16px,1.45vw,21px)] font-bold transition-colors ${m.aktif ? 'bg-[#d9cdfa] text-[#2f2180]' : 'hover:bg-white'}`}
            >
              <span className={m.aktif ? 'text-[#5b3fd6]' : ''}>{m.ikon}</span>
              {m.ad}
            </button>
          ))}
        </nav>
        {gm && (
          <button onClick={tikla(() => setSekme('dersler'))} className="relative z-10 mx-[10%] mt-4 flex items-center justify-between rounded-full border-2 border-[#b9a8ee] bg-white px-4 py-2 text-[14px] font-extrabold" aria-label={`Sınıf: ${gm.label}. Değiştir`}>
            <span>{gm.label}</span>
            <span style={{ color: SOFT }}>Seviye {lv.level}</span>
          </button>
        )}
        <img src={`${ART}/agac.webp`} alt="" draggable={false} className="pointer-events-none absolute inset-x-0 bottom-0 w-full" style={{ maskImage: 'linear-gradient(180deg, transparent 0%, #000 22%)', WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, #000 22%)' }} />
      </aside>

      {/* ------------------------------------------------ içerik */}
      <main className="relative min-w-0 flex-1 overflow-y-auto overflow-x-hidden pb-[84px] md:pb-5">
        {/* büyük resim + karşılama (telefonda logo üstte, selamlama resmin altında: tilki ve arka plan açıkta kalır) */}
        <div className="flex items-center px-3 py-2 md:hidden">
          <Logo size="sm" />
        </div>
        <div className="relative">
          <img src={`${ART}/hero.webp`} alt="" draggable={false} className="block aspect-[1387/380] max-h-[44dvh] min-h-[clamp(110px,20dvh,200px)] w-full object-cover object-[66%_50%] md:object-[72%_50%]" />
          <div className="absolute inset-x-3 bottom-0 z-10 flex translate-y-[62%] items-center md:inset-x-auto md:bottom-auto md:left-[2.5%] md:top-[23%] md:translate-y-0">
            <button onClick={tikla(() => go({ name: 'avatar' }))} aria-label="Kaşifimi düzenle" className="relative z-10 grid shrink-0 place-items-start overflow-hidden rounded-full border-[5px] border-white bg-[#dcf1ff] shadow-[0_6px_16px_rgba(60,60,90,0.18)]" style={{ width: avatarBoy, height: avatarBoy }}>
              <Avatar config={st.avatar} bust size={avatarBoy} />
            </button>
            <div className="-ml-5 rounded-[26px] bg-white/85 py-[clamp(8px,1.1vw,16px)] pl-9 pr-6 shadow-[0_6px_18px_rgba(60,60,90,0.10)] backdrop-blur-sm">
              <p className="mk-display text-[clamp(20px,2.3vw,33px)] leading-tight">Merhaba {st.nickname}! 👋</p>
              <p className="text-[clamp(14px,1.5vw,22px)] font-semibold leading-snug" style={{ color: not ? '#b8302c' : '#3a4573' }} aria-live="polite">
                {not ?? 'Bugün ne öğrenmek istersin?'}
              </p>
            </div>
          </div>
          <div className="absolute right-[2%] top-[clamp(8px,7%,28px)] flex items-center gap-[clamp(6px,0.9vw,14px)]">
            <Rozetcik ikon="fire" deger={`${seri} Gün`} alt="Öğrenme Serisi" />
            <Rozetcik ikon="star" deger={st.stars.toLocaleString('tr-TR')} alt="Başarı Puanı" />
            <Rozetcik ikon="flower" deger={st.coins.toLocaleString('tr-TR')} alt="Çiçeğim" onClick={() => go({ name: 'hazine', tab: 'album' })} />
            <button onClick={tikla(() => setAyar(true))} aria-label="Ayarlar" className="grid h-[clamp(44px,4.4vw,70px)] w-[clamp(44px,4.4vw,70px)] place-items-center rounded-full bg-white/90 shadow-[0_6px_16px_rgba(60,60,90,0.12)]">
              <Obj name="gear" size={'55%'} shadow={false} />
            </button>
          </div>
        </div>

        <div className="relative z-10 mt-[58px] flex flex-col md:-mt-[clamp(6px,1.2vw,18px)] gap-[clamp(12px,1.6vw,24px)] px-[clamp(10px,1.8vw,26px)]">
          {sekme === 'dersler' && (
            <Kutu baslik="Sınıfım" ikon="school">
              <div className="grid grid-cols-4 gap-2" role="radiogroup" aria-label="Sınıf seç">
                {GRADES.map((g) => {
                  const aktif = g.grade === grade
                  return (
                    <button
                      key={g.grade}
                      role="radio"
                      aria-checked={aktif}
                      aria-label={g.label}
                      onClick={() => {
                        if (aktif) return
                        sfx('unlock')
                        st.setGrade(g.grade)
                      }}
                      className={`mk-display rounded-[18px] py-2 text-[clamp(16px,1.6vw,22px)] ${aktif ? 'border-2 border-[#3a2a8c] bg-[#5b3fd6] text-white shadow-[0_8px_18px_rgba(91,63,214,0.35)]' : 'border-2 border-[#b9a8ee] bg-white text-[#1b2559]'}`}
                    >
                      {g.label}
                    </button>
                  )
                })}
              </div>
            </Kutu>
          )}

          {sekme !== 'gorevler' && sekme !== 'oyunlar' && dersKartlari}

          {/* geniş ekranda (kare Yarışma kartı gizliyken) geniş Yarışma düğmesi; dar ekranda kare kart var: ikisi birden görünmez */}
          {sekme === 'dersler' && (
            <motion.button whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }} onClick={tikla(() => go({ name: 'yarisma' }))} className="hidden items-center gap-4 rounded-[26px] border-[3px] border-[#8fbdf0] lg:flex bg-[#d6ebff] p-4 text-left shadow-[0_10px_22px_rgba(90,150,235,0.22)]">
              <Obj name="trophy" size={64} />
              <span className="flex flex-1 flex-col">
                <span className="mk-display text-[clamp(20px,2.2vw,28px)] leading-tight">Yarışma Modu</span>
                <span className="text-[15px] font-semibold" style={{ color: SOFT }}>
                  Arkadaşlarınla ya da sınıfınla bilgi yarışması
                </span>
              </span>
            </motion.button>
          )}

          {sekme === 'oyunlar' && <OyunlarSekmesi />}

          {/* telefonda gizli: ana sayfa tek ekrana sığsın (görevler ve rozetler alt menüde) */}
          {sekme === 'ana' && (
            <div className="hidden gap-[clamp(10px,1.3vw,20px)] md:grid lg:grid-cols-[1.05fr_1.2fr_0.95fr]">
              {gorevPaneli}
              {yolculukPaneli}
              {rozetPaneli}
            </div>
          )}
          {sekme === 'gorevler' && (
            <GorevlerSekmesi gunluk={gv.gunluk} haftalik={gv.haftalik} haftaYildiz={gv.haftaYildiz} hafta={gv.hafta} />
          )}
        </div>
      </main>

      {/* ------------------------------------------------ telefon: alt menü */}
      <nav className="absolute inset-x-0 bottom-0 z-20 flex justify-around border-t border-[#eadfd2] bg-[#fdf7f0] px-1 py-1.5 md:hidden" aria-label="Ana menü">
        {menu.map((m) => (
          <button key={m.id} onClick={tikla(m.ac)} aria-label={m.ad} aria-current={m.aktif ? 'page' : undefined} className={`flex min-w-[52px] flex-col items-center gap-0.5 rounded-[14px] px-1.5 py-1 text-[11px] font-bold ${m.aktif ? 'bg-[#e6defb] text-[#5b3fd6]' : ''}`}>
            {m.ikon}
            {m.ad}
          </button>
        ))}
      </nav>

      <AnimatePresence>{ayar && <SettingsDialog onClose={() => setAyar(false)} />}</AnimatePresence>
    </div>
  )
}

/* ---------------------------------------------------------------- parçalar */
function Rozetcik({ ikon, deger, alt, onClick }: { ikon: string; deger: string; alt: string; onClick?: () => void }) {
  const ic = (
    <>
      <Obj name={ikon} size={'clamp(24px,2.6vw,42px)'} shadow={false} />
      <span className="flex flex-col leading-tight">
        <span className="text-[clamp(13px,1.3vw,19px)] font-extrabold">{deger}</span>
        <span className="hidden text-[clamp(10px,0.85vw,13px)] font-semibold sm:block" style={{ color: '#3a4573' }}>
          {alt}
        </span>
      </span>
    </>
  )
  const cls = 'flex items-center gap-[clamp(4px,0.6vw,10px)] rounded-full bg-white/90 py-[clamp(4px,0.6vw,10px)] pl-[clamp(6px,0.8vw,14px)] pr-[clamp(10px,1.2vw,20px)] shadow-[0_6px_16px_rgba(60,60,90,0.12)]'
  return onClick ? (
    <button
      className={cls}
      aria-label={`${deger} ${alt}`}
      onClick={() => {
        sfx('tap')
        onClick()
      }}
    >
      {ic}
    </button>
  ) : (
    <div className={cls} aria-label={`${deger} ${alt}`}>
      {ic}
    </div>
  )
}

function Kutu({ baslik, ikon, children }: { baslik: string; ikon: string; children: ReactNode }) {
  return (
    <section className="rounded-[28px] border-2 border-[#dccff5] bg-white p-[clamp(12px,1.4vw,22px)] shadow-[0_10px_26px_rgba(70,50,140,0.14)]">
      <h2 className="mk-display mb-3 flex items-center gap-2.5 text-[clamp(18px,1.75vw,25px)] leading-none">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[12px] bg-[#ddd2fa]">
          <Obj name={ikon} size={24} shadow={false} />
        </span>
        {baslik}
      </h2>
      {children}
    </section>
  )
}

/* ---------------------------------------------------------------- menü ikonları (çizgi) */
const Svg = ({ children, dolu = false }: { children: ReactNode; dolu?: boolean }) => (
  <svg viewBox="0 0 24 24" width="1.45em" height="1.45em" fill={dolu ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    {children}
  </svg>
)
const IkonEv = () => (
  <Svg dolu>
    <path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" />
  </Svg>
)
const IkonKitap = () => (
  <Svg>
    <path d="M12 6c-2-1.3-4.7-2-8-2v14c3.3 0 6 .7 8 2 2-1.300 4.700-2 8-2V4c-3.300 0-6 .7-8 2z" />
    <path d="M12 6v14" />
  </Svg>
)
const IkonOyun = () => (
  <Svg>
    <rect x="3" y="8" width="18" height="10" rx="5" />
    <path d="M8 11v4M6 13h4M15.5 12h.01M18 14h.01" />
  </Svg>
)
const IkonGorev = () => (
  <Svg>
    <rect x="4" y="4" width="16" height="16" rx="3" />
    <path d="m8.500 12 2.500 2.500 4.500-5" />
  </Svg>
)
const IkonKupa = () => (
  <Svg>
    <path d="M8 4h8v5a4 4 0 0 1-8 0z" />
    <path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.500 20h7M10 17h4" />
  </Svg>
)
const IkonKisi = () => (
  <Svg>
    <circle cx="12" cy="8" r="3.500" />
    <path d="M5 20c.6-3.500 3.400-5.500 7-5.500s6.400 2 7 5.500" />
  </Svg>
)
