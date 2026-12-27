/**
 * ANA SAYFA (EĞİTİM PANELİ) — referans: docs/reference/egitim-paneli-referans.png
 * Sol menü · karşılama + büyük resim · 5 ders kartı · bugünkü görevler, öğrenme yolculuğu, son rozetler.
 * Görseller referanstan kırpılır: `node scripts/art/panel-kirp.mjs` → public/assets/art/panel/
 */
import { AnimatePresence, motion } from 'framer-motion'
import { lazy, Suspense, useEffect, useState, type ReactNode } from 'react'
import { misafirdenCik, useGame } from '../state/store'
import { Obj } from '../components/ui/Obj'
import { SettingsDialog } from '../components/SettingsDialog'
import { Logo } from '../components/Logo'
import { SUBJECTS, subjectOpenFor } from '../content/subjects'
import { GRADES } from '../content/grades'
import { dersGirisi } from '../content/yollar'
import { badgesFor, streakDays } from '../rewards/badges'
import { levelFromXp } from '../learning/mastery'
import { sfx } from '../audio/sfx'
import { OyunlarSekmesi } from './OyunlarSekmesi'
import { KitaplarSekmesi } from './KitaplarSekmesi'
import { OgretmenMagaza } from './OgretmenMagaza'
import { MENTABOOKS_ACIK } from '../kitaplar/ayar'
import { istekleriGuncelle } from '../state/istekler'
import { OdevPaneli } from './OdevPaneli'
import { useSinifOdevleri } from '../bulut/sinifOdev'
import { OgretmenAna } from './OgretmenPaneli'
import { CalismaPlani } from './CalismaPlani'
import { MenuDalgasi } from '../plan/PlanCizim'
import { GOREVLER_ACIK } from '../plan/ayar'
import { GorevlerSekmesi, useGorevler } from './GorevlerSekmesi'
import type { SubjectId } from '../content/types'
import { ODEME_ACIK } from '../odeme/ayar'
import { odemeDonusu } from '../odeme/odeme'
import { TestlerSekmesi } from '../tarama/TestlerSekmesi'
import { LabSekmesi } from '../lab/LabSekmesi'
import { SoruKutusuKarti } from '../kutu/SoruKutusuKarti'
import { SesDugmesi } from '../lab/SesDugmesi'

// DEV koşulu: sayfanın kodu (fiyatlar) yayın paketine hiç girmez. Yayına alırken bu koşul kaldırılır (docs/ODEME.md)
const AbonelikSekmesi = import.meta.env.DEV && ODEME_ACIK ? lazy(() => import('./AbonelikSekmesi').then((m) => ({ default: m.AbonelikSekmesi }))) : null

export type PanelSekme = 'ana' | 'dersler' | 'plan' | 'gorevler' | 'oyunlar' | 'kitaplar' | 'magazam' | 'abonelik' | 'lab' | 'testler'

/** arşivdeki ya da birleşen sekmelerin bugünkü karşılığı */
const sekmeBul = (s: PanelSekme): PanelSekme => (s === 'dersler' ? 'ana' : s === 'gorevler' && !GOREVLER_ACIK ? 'plan' : s)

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

export function PanelScreen({ sekme: ilk = 'ana' }: { sekme?: PanelSekme }) {
  useSinifOdevleri()
  const st = useGame()
  const { go, grade, sessions, badges } = st
  const [sekme, setSekme] = useState<PanelSekme>(() => (odemeDonusu() ? 'abonelik' : sekmeBul(ilk)))
  // panel zaten açıkken başka sekmeye gidilirse (ör. kilitli deneydeki “Menta Plus’a Geç” → Abonelik) sekme değişir
  const [sonIlk, setSonIlk] = useState(ilk)
  if (ilk !== sonIlk) {
    setSonIlk(ilk)
    setSekme(sekmeBul(ilk))
  }
  // açık sekme ekran kaydına da yazılır: kitap ya da mağaza sayfasından "geri" gelince aynı sekme açılır
  useEffect(() => {
    useGame.setState((x) => (x.screen.name === 'panel' && x.screen.sekme !== sekme ? { screen: { name: 'panel', sekme } } : {}))
  }, [sekme])
  const [ayar, setAyar] = useState(false)
  const [not, setNot] = useState<string | null>(null)

  // sınıf seçilmeden panel açılmaz
  useEffect(() => {
    if (grade === null && useGame.getState().oturum) go({ name: 'grade' }) // hesap silinince giriş ekranında kal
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
    () => setSekme('ana'),
  )
  const gorevler = gv.gunluk
  const bitti = gorevler.filter((g) => g.done).length

  // rozetler: son kazanılanlar + sıradaki hedef
  const ctx = { grade, stars: st.stars, letterIdx: st.letterIdx, sessions, gameResults: st.gameResults, owned: st.owned, treasureCount: st.treasureCount }
  const bekleyen = badgesFor(grade)
    .filter((b) => !badges[b.id])
    .map((b) => ({ b, p: b.progress(ctx) }))
    .filter((x) => x.p.cur < x.p.target)
    .sort((x, y) => y.p.cur / y.p.target - x.p.cur / x.p.target)
  const hedef = bekleyen[0]

  // ÖĞRETMEN: görevler, oyunlar ve başarılar yok; panel öğrencilere ve ödevlere ayrılır
  const ogretmen = st.rol === 'ogretmen'
  // gelen arkadaşlık istekleri: günde bir kez yenilenir, sayısı Oyunlar düğmesinde kırmızı rozetle görünür
  const istekSayisi = useGame((x) => x.gelenIstekler.length + x.rovans.filter((a) => x.arkadaslar.includes(a)).length)
  useEffect(() => istekleriGuncelle(), [])
  // seri, yıldız ve çiçek sayacı yalnız ana sayfada (proje sahibi, 2026-12-23)
  const sayacli = !ogretmen && sekme === 'ana'
  const planda = !ogretmen && sekme === 'plan'
  const sadeUst = !ogretmen && sekme === 'gorevler'
  // Kitaplar ve Mağazam: büyük tilki görseli yok, üstte yalnızca sayaçlar (referans: MentaBooks sayfası)
  const ustsuz = sekme === 'kitaplar' || sekme === 'magazam' || sekme === 'lab' || sekme === 'testler'
  const tumMenu: { id: string; ad: string; ikon: ReactNode; aktif?: boolean; rozet?: number; ac: () => void }[] = [
    { id: 'ana', ad: 'Ana Sayfa', ikon: <IkonEv />, aktif: sekme === 'ana', ac: () => setSekme('ana') },
    { id: 'plan', ad: 'Çalışma Planım', ikon: <IkonGorev />, aktif: sekme === 'plan', ac: () => setSekme('plan') },
    { id: 'gorevler', ad: 'Görevler', ikon: <IkonGorev />, aktif: sekme === 'gorevler', ac: () => setSekme('gorevler') },
    { id: 'testler', ad: 'Testler', ikon: <IkonTest />, aktif: sekme === 'testler', ac: () => setSekme('testler') },
    { id: 'oyunlar', ad: 'Oyunlar', ikon: <IkonOyun />, aktif: sekme === 'oyunlar', rozet: istekSayisi, ac: () => setSekme('oyunlar') },
    { id: 'lab', ad: 'Menta Lab', ikon: <IkonDeney />, aktif: sekme === 'lab', ac: () => setSekme('lab') },
    { id: 'basarilar', ad: 'Başarılar', ikon: <IkonKupa />, ac: () => go({ name: 'hazine', tab: 'rozet' }) },
    { id: 'kitaplar', ad: 'Kitaplar', ikon: <IkonKitap />, aktif: sekme === 'kitaplar', ac: () => setSekme('kitaplar') },
    { id: 'magazam', ad: 'Mağazam', ikon: <IkonMagaza />, aktif: sekme === 'magazam', ac: () => setSekme('magazam') },
    { id: 'abonelik', ad: 'Abonelik', ikon: <IkonTac />, aktif: sekme === 'abonelik', ac: () => setSekme('abonelik') },
    { id: 'profil', ad: 'Profil', ikon: <IkonKisi />, ac: () => go({ name: 'avatar' }) },
  ]
  const ozelSekme = sekme === 'lab' || sekme === 'testler' || sekme === 'oyunlar' || sekme === 'kitaplar' || sekme === 'magazam'
  const menu = (ogretmen
    ? tumMenu.filter((m) => ['ana', 'testler', 'oyunlar', 'lab', 'kitaplar', 'magazam', 'profil'].includes(m.id)).map((m) => (m.id === 'ana' ? { ...m, ad: 'Öğretmen Paneli', aktif: !ozelSekme } : m))
    : tumMenu.filter((m) => m.id !== 'magazam' && m.id !== 'abonelik') // Abonelik, Profil sayfasının menüsündedir (proje sahibi 2026-12-23)
  ).filter((m) => (GOREVLER_ACIK || m.id !== 'gorevler') && (ODEME_ACIK || m.id !== 'abonelik') && (MENTABOOKS_ACIK || (m.id !== 'kitaplar' && m.id !== 'magazam')))
  const tikla = (f: () => void) => () => {
    sfx('tap')
    f()
  }

  const dersKartlari = (
    <div className="grid grid-cols-2 gap-[clamp(10px,2.2vw,20px)] min-[560px]:grid-cols-3 pc:grid-cols-6 ks:grid-cols-6 ks:gap-2 pc:gap-[clamp(8px,1vw,14px)]">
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
            <span className="mk-display relative z-10 whitespace-nowrap px-[7%] pt-[7%] text-[clamp(16px,1.75vw,26px)] leading-tight pc:text-[clamp(15px,1.45vw,24px)] ks:px-[5%] ks:text-[clamp(10.5px,1.7vw,16px)]" style={{ color: k.ink }}>
              {k.ad}
            </span>
            <img src={`${ART}/kart-${k.id}.webp`} alt="" draggable={false} className="mt-auto block w-full max-[559px]:-mt-[14px]" style={{ filter: acik ? undefined : 'grayscale(0.85) opacity(0.6)' }} />
            {!acik && (
              <span className="absolute inset-x-0 bottom-[10%] flex justify-center">
                <span className="flex items-center gap-1 rounded-full whitespace-nowrap bg-white/95 px-3 py-1 text-[13px] font-extrabold shadow ks:gap-0.5 ks:px-1.5 ks:text-[11px]" style={{ color: SOFT }}>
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
        className="relative flex flex-col overflow-hidden rounded-[26px] border-[3px] text-left"
        style={{ background: '#fff0c2', borderColor: '#f3d27a', boxShadow: '0 10px 22px rgba(240,180,40,0.30)' }}
      >
        <span className="mk-display whitespace-nowrap px-[7%] pt-[7%] text-[clamp(16px,1.75vw,26px)] leading-tight pc:text-[clamp(15px,1.45vw,24px)] ks:px-[5%] ks:text-[clamp(10.5px,1.7vw,16px)]" style={{ color: '#6b4300' }}>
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



  return (
    <div className="absolute inset-0 flex bg-[#f6ecdf]" style={{ color: INK }}>
      {/* ------------------------------------------------ sol menü */}
      <aside className={`relative hidden w-[clamp(176px,17vw,285px)] shrink-0 flex-col shadow-[4px_0_24px_rgba(120,90,60,0.08)] pc:flex ${planda ? 'bg-[#fbfcff]' : 'bg-[linear-gradient(180deg,#fdf7f0,#f8ede1)]'}`}>
        <div className="px-[10%] pb-3 pt-5">
          <Logo size="panel" />
        </div>
        <nav className="relative z-10 flex flex-col gap-1.5 px-[6%]" aria-label="Ana menü">
          {menu.map((m) => (
            <button
              key={m.id}
              onClick={tikla(m.ac)}
              aria-current={m.aktif ? 'page' : undefined}
              className={`flex items-center gap-3 rounded-[16px] px-[10%] max-[1300px]:gap-2 max-[1300px]:px-[5%] py-[clamp(9px,1.3vh,15px)] text-left text-[clamp(16px,1.45vw,21px)] font-bold transition-colors ${m.aktif ? (planda ? 'bg-[#ffe9d3] text-[#f26a0f]' : 'bg-[#d9cdfa] text-[#2f2180]') : 'hover:bg-white'}`}
            >
              <span className={m.aktif ? (planda ? '' : 'text-[#5b3fd6]') : ''}>{m.ikon}</span>
              <span className={m.id === 'plan' ? 'whitespace-nowrap text-[0.9em]' : ''}>{m.ad}</span>
              {!!m.rozet && <span className="ml-auto inline-grid h-6 min-w-6 place-items-center rounded-full bg-[#ef4444] px-1.5 text-[13px] font-black leading-none text-white" aria-label={`${m.rozet} yeni arkadaşlık isteği`}>{m.rozet}</span>}
            </button>
          ))}
        </nav>
        {gm && (
          <button onClick={tikla(() => go({ name: 'grade' }))} className="relative z-10 mx-[10%] mt-4 flex items-center justify-between rounded-full border-2 border-[#b9a8ee] bg-white px-4 py-2 text-[14px] font-extrabold" aria-label={`Sınıf: ${gm.label}. Değiştir`}>
            <span>{gm.label}</span>
            <span style={{ color: SOFT }}>Seviye {lv.level}</span>
          </button>
        )}
        {planda ? <MenuDalgasi /> : <img src={`${ART}/agac.webp`} alt="" draggable={false} className="pointer-events-none absolute inset-x-0 bottom-0 w-full" style={{ maskImage: 'linear-gradient(180deg, transparent 0%, #000 22%)', WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, #000 22%)' }} />}
      </aside>

      {/* ------------------------------------------------ içerik */}
      <main className={`relative flex min-w-0 flex-1 flex-col overflow-y-auto overflow-x-hidden pb-[clamp(104px,15vw,132px)] pc:pb-5 ks:pb-[72px] ${sekme === 'abonelik' ? 'bg-[#fbf4f3]' : planda ? 'bg-[linear-gradient(160deg,#eef4ff,#f8f8ff_45%,#f5f6ff)] pc:!pb-0' : ''}`}>
        {/* büyük resim + karşılama (telefonda logo üstte, selamlama resmin altında: tilki ve arka plan açıkta kalır) */}
        <div className="flex items-center justify-between px-[clamp(14px,3vw,28px)] py-[clamp(8px,1.4vw,14px)] pc:hidden ks:py-1">
          <Logo size="sm" />
          <button onClick={tikla(() => go({ name: 'grade' }))} aria-label="Sınıfı değiştir" className="min-h-[44px] rounded-full border-2 border-[#b9a8ee] bg-white px-3.5 text-[14px] font-extrabold" style={{ color: INK }}>
            {gm?.label ?? 'Sınıf'}
          </button>
        </div>
        {AbonelikSekmesi && sekme === 'abonelik' ? (
          <Suspense fallback={null}>
            <AbonelikSekmesi anaSayfa={() => setSekme('ana')} />
          </Suspense>
        ) : planda ? <CalismaPlani /> : (<>
        <div className="relative">
          {/* Görevlerim sekmesinde büyük resim yok: başlık ve sayaçlar aynı satırda, görevler tek ekrana sığar */}
          {!sadeUst && !ustsuz && <img src={`${ART}/hero.webp`} alt="Tilki Fındık çalışma masasında kitap okuyor" draggable={false} className={`block aspect-[1387/380] max-h-[44dvh] w-full object-cover object-[68%_50%] sm:object-[50%_50%] ks:aspect-auto ks:h-[104px] ks:min-h-0 ks:object-[50%_88%] ${sekme === 'ana' && !ogretmen ? 'min-h-[clamp(120px,calc(100dvh-690px),240px)]' : 'min-h-[clamp(120px,calc(100dvh-640px),240px)]'}`} />}
          {/* uyarı (ör. "Bu ders 4. sınıfta başlıyor"): yalnızca gerektiğinde, resmin altında küçük etiket */}
          {not && (
            <p className="mk-display absolute bottom-3 left-1/2 z-10 w-max max-w-[92%] -translate-x-1/2 rounded-full bg-white/95 px-4 py-1.5 text-center text-[clamp(14px,1.5vw,18px)] text-[#b8302c] shadow-[0_6px_18px_rgba(60,60,90,0.16)]" role="status">
              {not}
            </p>
          )}
          <div className={`flex items-center gap-[clamp(6px,0.9vw,14px)] ${sadeUst || ustsuz ? 'relative z-20 justify-end px-[clamp(14px,3vw,28px)] pt-[clamp(6px,1.2vw,16px)]' : 'absolute right-[2%] top-[clamp(8px,7%,28px)]'}`}>
            {sayacli && <Rozetcik ikon="fire" deger={`${seri} Gün`} alt="Öğrenme Serisi" />}
            {sayacli && <Rozetcik ikon="star" deger={st.stars.toLocaleString('tr-TR')} alt="Başarı Puanı" />}
            {sayacli && <Rozetcik ikon="flower" deger={st.coins.toLocaleString('tr-TR')} alt="Çiçeğim" onClick={() => go({ name: 'hazine', tab: 'album' })} />}
            {sekme === 'lab' && <SesDugmesi />}
            <button onClick={tikla(() => setAyar(true))} aria-label="Ayarlar" className="grid h-[clamp(44px,4.4vw,70px)] w-[clamp(44px,4.4vw,70px)] place-items-center rounded-full bg-white/90 shadow-[0_6px_16px_rgba(60,60,90,0.12)]">
              <Obj name="gear" size={'55%'} shadow={false} />
            </button>
          </div>
        </div>

        <div className={`relative z-10 mt-[clamp(12px,2vw,18px)] flex flex-1 flex-col gap-[clamp(16px,2.2vw,24px)] px-[clamp(14px,3vw,28px)] ${sadeUst ? 'pc:-mt-[clamp(46px,4.6vw,72px)]' : sekme === 'lab' || sekme === 'testler' ? 'pc:-mt-[clamp(44px,4.7vw,74px)]' : sekme === 'ana' && !ogretmen ? '' : 'pc:-mt-[clamp(6px,1.2vw,18px)]'}`}>
          {ogretmen && !ozelSekme && (
            <>
              <OgretmenAna />
              <h2 className="mk-display -mb-2 mt-1 text-[clamp(17px,1.7vw,22px)]" style={{ color: INK }}>
                Ders içerikleri <span className="text-[0.75em] font-semibold opacity-70">(etkinliklere göz at)</span>
              </h2>
            </>
          )}
          {!ozelSekme && (ogretmen || sekme !== 'gorevler') && dersKartlari}
          {!ogretmen && sekme === 'ana' && <SoruKutusuKarti />}

          {sekme === 'oyunlar' && <OyunlarSekmesi />}
          {sekme === 'testler' && <TestlerSekmesi />}
          {sekme === 'lab' && <LabSekmesi />}
          {MENTABOOKS_ACIK && sekme === 'kitaplar' && <KitaplarSekmesi magazamAc={() => setSekme('magazam')} />}
          {MENTABOOKS_ACIK && sekme === 'magazam' && ogretmen && <OgretmenMagaza />}

          {/* telefonda gizli: ana sayfa tek ekrana sığsın (görevler ve rozetler alt menüde) */}
          {st.misafir && sekme === 'ana' && (
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-[20px] border-2 border-[#dccff5] bg-white px-4 py-2.5 text-center text-[16px] font-bold">
              Misafirsin, yaptıkların kaydedilmez.
              <button onClick={() => { sfx('tap'); misafirdenCik() }} className="min-h-[44px] rounded-full bg-[#6a45e0] px-5 text-white transition active:scale-95">Hesap aç</button>
            </div>
          )}
          {!ogretmen && sekme === 'ana' && (
            <div className="grid flex-1 items-stretch gap-[clamp(12px,1.6vw,20px)] sm:grid-cols-2">
              <div className="hidden sm:block">{yolculukPaneli}</div>
              <OdevPaneli />
            </div>
          )}
          {!ogretmen && sekme === 'gorevler' && (
            <GorevlerSekmesi gunluk={gv.gunluk} haftalik={gv.haftalik} hafta={gv.hafta} />
          )}
        </div>
        </>)}
      </main>

      {/* ------------------------------------------------ telefon: alt menü */}
      <nav className="absolute inset-x-0 bottom-0 z-20 flex justify-around border-t border-[#eadfd2] bg-[#fdf7f0] px-2 pb-[max(10px,env(safe-area-inset-bottom))] pt-2.5 shadow-[0_-6px_20px_rgba(120,90,60,0.08)] sm:pb-4 sm:pt-3.5 pc:hidden ks:pb-[max(4px,env(safe-area-inset-bottom))] ks:pt-1" aria-label="Ana menü">
        {menu.map((m) => (
          <button key={m.id} onClick={tikla(m.ac)} aria-label={m.ad} aria-current={m.aktif ? 'page' : undefined} className={`${m.id === 'basarilar' ? 'max-[519px]:hidden ' : ''}flex min-w-0 max-w-[120px] flex-1 flex-col items-center gap-1 rounded-[18px] px-0.5 py-2 text-center text-[clamp(11px,2.9vw,16px)] font-bold leading-tight sm:py-2.5 ks:min-h-[46px] ks:max-w-none ks:flex-row ks:justify-center ks:py-1 ks:text-[clamp(11px,1.7vw,14px)] ${m.aktif ? 'bg-[#e6defb] text-[#5b3fd6]' : ''}`}>
            <span className="relative text-[1.55em] leading-none">
              {m.ikon}
              {!!m.rozet && <span className="absolute -right-2.5 -top-1.5 inline-grid h-[18px] min-w-[18px] place-items-center rounded-full bg-[#ef4444] px-1 text-[11px] font-black leading-none text-white" aria-label={`${m.rozet} yeni arkadaşlık isteği`}>{m.rozet}</span>}
            </span>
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
        <span className="hidden text-[clamp(11px,0.9vw,13px)] font-semibold sm:block" style={{ color: '#3a4573' }}>
          {alt}
        </span>
      </span>
    </>
  )
  const cls = 'flex items-center gap-[clamp(4px,0.6vw,10px)] rounded-full bg-white/90 py-[clamp(4px,0.6vw,10px)] pl-[clamp(6px,0.8vw,14px)] pr-[clamp(10px,1.2vw,20px)] shadow-[0_6px_16px_rgba(60,60,90,0.12)]'
  return onClick ? (
    <button
      className={`${cls} relative before:absolute before:-inset-y-2 before:inset-x-0`}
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
    <section className="flex h-full flex-col rounded-[28px] border-2 border-[#dccff5] bg-white p-[clamp(12px,1.4vw,22px)] shadow-[0_10px_26px_rgba(70,50,140,0.14)]">
      <h2 className="mk-display mb-3 flex items-center gap-2.5 text-[clamp(18px,1.75vw,25px)] leading-none">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[12px] bg-[#ddd2fa]">
          <Obj name={ikon} size={24} shadow={false} />
        </span>
        {baslik}
      </h2>
      <div className="flex flex-1 flex-col justify-center">{children}</div>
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
const IkonTest = () => (
  <Svg>
    <rect x="5" y="4" width="14" height="17" rx="2.5" /><path d="M9 4.2V3h6v1.2M8.5 10l1.2 1.2 2-2.200M14 10.500h2M8.500 15.500l1.200 1.200 2-2.200M14 16h2" />
  </Svg>
)
const IkonDeney = () => (
  <Svg>
    <path d="M9 3.500h6M10 3.500v6L4.800 18.300A1.800 1.800 0 0 0 6.400 21h11.200a1.800 1.800 0 0 0 1.600-2.700L14 9.500v-6M7.500 14.500h9" />
  </Svg>
)
const IkonKupa = () => (
  <Svg>
    <path d="M8 4h8v5a4 4 0 0 1-8 0z" />
    <path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.500 20h7M10 17h4" />
  </Svg>
)
const IkonKitap = () => (
  <Svg>
    <path d="M12 6.500C10 5 7 4.500 4 5v13c3-.500 6 0 8 1.500 2-1.500 5-2 8-1.500V5c-3-.500-6 0-8 1.500zM12 6.500V19.500" />
  </Svg>
)
const IkonMagaza = () => (
  <Svg>
    <path d="M4 10v9h16v-9M3 6l1.500-2h15L21 6v2a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0zM10 19v-5h4v5" />
  </Svg>
)
const IkonTac = () => (
  <Svg>
    <path d="M4 17 3 7l5 4 4-6 4 6 5-4-1 10zM5 20.500h14" />
  </Svg>
)
const IkonKisi = () => (
  <Svg>
    <circle cx="12" cy="8" r="3.500" />
    <path d="M5 20c.6-3.500 3.400-5.500 7-5.500s6.400 2 7 5.500" />
  </Svg>
)
