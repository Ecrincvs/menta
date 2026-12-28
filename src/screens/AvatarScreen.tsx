/**
 * PROFİLİM — referans: docs/reference/profil-referans.png (resimler scripts/art/profil-kirp.py ile kesilir)
 * Sol: açık turuncu menü · Sağ: seçilen bölüm. Üst menü yok, yalnız geri düğmesi (proje sahibi 2026-12-23).
 *  Telefon ve dik tablet: docs/reference/profil-telefon-referans.png (üstte tek sıra beyaz menü, seçili öğe turuncu)
 *  - Profil Resmi: 10 resim; yuvarlak profil rozetlerinde görünür (avatar.resim); oyunlardaki kaşif de ona göre seçilir
 *  - Hesap Bilgileri, İlerleme Durumum, Abonelik (yalnız ödeme açıkken), Ayarlar
 */
import { AnimatePresence, motion } from 'framer-motion'
import { lazy, Suspense, useState, type CSSProperties, type ReactNode } from 'react'
import { Obj } from '../components/ui/Obj'
import { SettingsDialog } from '../components/SettingsDialog'
import { Avatar } from '../characters/Avatar'
import { PROFIL_RESIMLERI, normalizeAvatar, profilResmi, type AvatarConfig, type ResimTuru } from '../characters/avatarTypes'
import { useGame } from '../state/store'
import { streakDays } from '../rewards/badges'
import { levelFromXp } from '../learning/mastery'
import { ODEME_ACIK } from '../odeme/ayar'
import { sfx } from '../audio/sfx'
import { adDegistir } from '../bulut/takmaAd'
import { AdOnerileri } from '../components/AdSecimi'

// DEV koşulu: abonelik sayfasının kodu (fiyatlar) yayın paketine girmez (docs/ODEME.md)
const AbonelikSekmesi = import.meta.env.DEV && ODEME_ACIK ? lazy(() => import('./AbonelikSekmesi').then((m) => ({ default: m.AbonelikSekmesi }))) : null

type Bolum = 'resim' | 'hesap' | 'ilerleme' | 'abonelik'

const INK = '#1b1b55'
const MAVI = 'linear-gradient(180deg,#0b57ae,#084795)'
const Cizim = ({ d, boy = 26, dolu, className = '' }: { d: string; boy?: number | string; dolu?: boolean; className?: string }) => (
  <svg viewBox="0 0 24 24" style={{ width: boy, height: boy }} className={`shrink-0 ${className}`} fill={dolu ? 'currentColor' : 'none'} stroke={dolu ? 'none' : 'currentColor'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>
)
const Y = {
  resim: 'M4 4h16a1.500 1.500 0 0 1 1.500 1.500v13A1.500 1.500 0 0 1 20 20H4a1.500 1.500 0 0 1-1.500-1.500v-13A1.500 1.500 0 0 1 4 4zM3 17l5-5.500 4 4 3-3 6 5.500M16.500 8.500h.01',
  kisi: 'M12 11.500a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.500 20.500c.4-4 3.300-6 7.500-6s7.100 2 7.500 6z',
  grafik: 'M3.500 13.500h4V20h-4zM10 8.500h4V20h-4zM16.500 4h4v16h-4z',
  tac: 'M3.500 8l4.200 3.500L12 5l4.300 6.500L20.500 8 19 18H5zM5 21h14',
  ayar: 'M12 15.200a3.200 3.200 0 1 0 0-6.400 3.200 3.200 0 0 0 0 6.400zM19.400 13.500l1.800 1.300-1.900 3.300-2.100-.8a7.500 7.500 0 0 1-2 1.200l-.4 2.200h-3.700l-.4-2.200a7.500 7.500 0 0 1-2-1.200l-2.100.8-1.900-3.300 1.800-1.300a7.600 7.600 0 0 1 0-3l-1.800-1.300 1.900-3.300 2.100.8a7.500 7.500 0 0 1 2-1.200l.4-2.200h3.700l.4 2.200a7.500 7.500 0 0 1 2 1.200l2.100-.8 1.900 3.300-1.800 1.300a7.600 7.600 0 0 1 0 3z',
  geri: 'M19 12H5M11 6l-6 6 6 6',
  tik: 'M4.500 12.500 10 18 20 6.500',
}
const TURLER: { id: ResimTuru | 'hepsi'; ad: string; renk: string; zemin: string; d: string; dolu?: boolean }[] = [
  { id: 'hepsi', ad: 'Tümü', renk: '#0b57ae', zemin: '#dcebff', dolu: true, d: 'M4 3h5.500a1 1 0 0 1 1 1v5.500a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM14.500 3H20a1 1 0 0 1 1 1v5.500a1 1 0 0 1-1 1h-5.500a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM4 13.500h5.500a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-5.500a1 1 0 0 1 1-1zM14.500 13.500H20a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1h-5.500a1 1 0 0 1-1-1v-5.500a1 1 0 0 1 1-1z' },
  { id: 'ogrenci', ad: 'Öğrenci', renk: '#1f78d6', zemin: '#def0fe', dolu: true, d: 'M12 4 1.500 9 12 14l8.500-4v5.500H22V9zM6 12.800V16c0 1.700 2.700 3 6 3s6-1.300 6-3v-3.200l-6 2.900z' },
  { id: 'kesif', ad: 'Keşif', renk: '#f0711a', zemin: '#fee8d6', dolu: true, d: 'M21 3c-6-.5-10 2-12.500 6.500L5 10l-2.500 3.500 4 .5 3.500 3.500.5 4L14 19l.5-3.500C19 13 21.500 9 21 3zM15.500 10.500a2 2 0 1 1 0-4 2 2 0 0 1 0 4zM5.500 16.500 3 21l4.500-2.500z' },
  { id: 'bilim', ad: 'Bilim', renk: '#6f4bd8', zemin: '#eae4fd', d: 'M9.500 3h5M10.500 3v6.500L5 18.500A1.700 1.700 0 0 0 6.500 21h11a1.700 1.700 0 0 0 1.500-2.500L13.500 9.500V3M7.500 15h9' },
  { id: 'sanat', ad: 'Sanat', renk: '#e2475f', zemin: '#fde3ea', dolu: true, d: 'M12 2.500a9.500 9.500 0 0 0 0 19c1.700 0 2.300-1.200 1.800-2.500-.6-1.700.3-3 2.200-3h2.500c1.800 0 3-1.300 3-3.500 0-5.500-4.300-10-9.500-10zM7 13.500a1.500 1.500 0 1 1 0-3 1.500 1.500 0 0 1 0 3zM9.500 8.500a1.500 1.500 0 1 1 0-3 1.500 1.500 0 0 1 0 3zM14.500 8.500a1.500 1.500 0 1 1 0-3 1.500 1.500 0 0 1 0 3zM17.500 12.500a1.500 1.500 0 1 1 0-3 1.500 1.500 0 0 1 0 3z' },
  { id: 'spor', ad: 'Spor', renk: '#e8860c', zemin: '#fff0d2', d: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8l3.800 2.800-1.400 4.400H9.600l-1.400-4.400zM12 8V3.200M15.800 10.800l4.700-1.300M14.400 15.200l2.900 4M9.600 15.200l-2.900 4M8.200 10.800 3.500 9.500' },
  { id: 'doga', ad: 'Doğa', renk: '#3c9a35', zemin: '#e0f5dd', dolu: true, d: 'M21 3C11 3 4.500 6.500 4.500 13c0 1.500.4 2.800 1 3.800L3 20l1.500 1.300 2.700-3C15.500 21 21 14.500 21 3zM8 15.500C10 12 13 9.500 16.500 7.500 14 10.500 11 13 9.300 16.300z' },
]

const Yildiz = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={`w-auto ${className}`} aria-hidden><path d="M10 2c.8 5 2.500 6.700 7.500 7.500C12.500 10.300 10.800 12 10 17c-.8-5-2.500-6.700-7.500-7.500C7.500 8.700 9.200 7 10 2zM19 12.500c.4 2.600 1.300 3.500 4 4-2.700.5-3.600 1.400-4 4-.4-2.600-1.300-3.500-4-4 2.700-.5 3.600-1.400 4-4z" fill="#ff9a1f" /></svg>
)
/** bilgisayar menüsünün zemini: ışık, yıldızlar, dalgalı tepeler */
const MenuSusu = () => (
  <span className="pointer-events-none absolute inset-0 hidden overflow-hidden pc:block" aria-hidden>
    <span className="absolute -left-[20%] -top-[8%] h-[38%] w-[140%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(255,255,255,0.85),rgba(255,255,255,0))]" />
    <svg viewBox="0 0 300 120" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[24%] w-full"><path d="M0 50C60 10 120 20 170 48S260 80 300 40V120H0Z" fill="#ffb566" opacity=".55" /><path d="M0 84C70 48 130 66 190 84S270 96 300 78V120H0Z" fill="#ff9f43" opacity=".55" /></svg>
    {[[9, 9, 18], [84, 18, 22], [13, 25, 13]].map(([x, y, b]) => <svg key={x} viewBox="0 0 20 20" className="absolute" style={{ left: `${x}%`, top: `${y}%`, width: b, height: b }}><path d="M10 0c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z" fill="#fff" /></svg>)}
  </span>
)

export function AvatarScreen() {
  const { avatar, setAvatar, nickname, back, grade, go, rol } = useGame()
  const [draft, setDraft] = useState<AvatarConfig>(() => normalizeAvatar(avatar))
  const [bolum, setBolum] = useState<Bolum>('resim')
  const [ayar, setAyar] = useState(false)
  const [name, setNameHam] = useState(nickname)
  const [adHata, setAdHata] = useState<{ yazi: string; oneri: string[] } | null>(null)
  const [mesgul, setMesgul] = useState(false)
  const setName = (s: string) => { setNameHam(s); setAdHata(null) }
  /** oyunlarda boydan görünen kaşif, seçilen resme en yakın olandır (ayrı bir kaşif seçimi yok: proje sahibi 2026-12-23) */
  const resimSec = (id: string) => {
    sfx('pop')
    setDraft((d) => ({ ...d, resim: id, preset: PROFIL_RESIMLERI.find((r) => r.id === id)?.kasif ?? d.preset }))
  }
  const lv = levelFromXp(useGame((x) => x.xp))
  const save = async () => {
    if (mesgul) return
    setAvatar(draft)
    setMesgul(true)
    const r = await adDegistir(name.trim() || nickname)
    setMesgul(false)
    if (!r.ok) {
      sfx('wrong')
      setBolum('hesap')
      return setAdHata({ yazi: r.hata, oneri: r.oneri })
    }
    sfx('fanfare')
    if (grade === null && rol !== 'ogretmen') go({ name: 'grade' })
    else back()
  }

  const sec = (b: Bolum) => () => setBolum(b)
  type Oge = { ad: string; /** telefondaki kısa adı */ kisa?: string; /** bilgisayar menüsünde simge ve kutu rengi */ renk: [string, string]; d: string; b?: Bolum; ac: () => void }
  const MENU: Oge[] = [
    { ad: 'Profil Resmi', renk: ['#ea6a0a', '#ffe0bf'], d: Y.resim, b: 'resim', ac: sec('resim') },
    { ad: 'Hesap Bilgileri', renk: ['#1f6fd0', '#d8eafe'], kisa: 'Hesap', d: Y.kisi, b: 'hesap', ac: sec('hesap') },
    // öğretmenin oyun ilerlemesi ve paketi yok
    ...(rol === 'ogretmen' ? [] : ([
      { ad: 'İlerleme Durumum', renk: ['#2f8f3a', '#d9f3d6'], kisa: 'İlerleme', d: Y.grafik, b: 'ilerleme' as const, ac: sec('ilerleme') },
      ...(AbonelikSekmesi ? [{ ad: 'Abonelik', renk: ['#7a49d6', '#e9defd'], d: Y.tac, b: 'abonelik' as const, ac: sec('abonelik') }] : []),
    ] as Oge[])),
    { ad: 'Ayarlar', renk: ['#d2456a', '#fddde6'], d: Y.ayar, ac: () => setAyar(true) },
  ]
  const [baslik, altYazi] = {
    resim: ['Profil Resmini Seç', 'MentaDers’te seni en iyi yansıtan profil resmini seç!'],
    hesap: ['Hesap Bilgileri', 'Takma adını buradan değiştirebilirsin.'],
    ilerleme: ['İlerleme Durumum', 'Bugüne kadar neler başardın, bir bak!'],
    abonelik: ['Abonelik', ''],
  }[bolum]
  const kayitli = bolum === 'resim' || bolum === 'hesap'

  return (
    <div className="absolute inset-0 overflow-y-auto overflow-x-hidden bg-[linear-gradient(180deg,#d3e7fd_0%,#c3dcfa_30%,#e3f0fe_100%)] pc:overflow-hidden" style={{ color: INK }}>
      <svg viewBox="0 0 1000 170" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-0 h-[clamp(96px,17vw,200px)] w-full" aria-hidden><path d="M0 60C160 60 200 150 400 150S640 10 760 0H0Z" fill="#e4f0fe" /><path d="M430 170C640 150 620 20 800 0H1000V90C860 60 700 170 560 170Z" fill="#b4d5fb" opacity=".55" /></svg>
      <img src="/assets/art/profil/yaprak-sol.webp" alt="" draggable={false} className="pointer-events-none fixed bottom-0 left-0 w-[clamp(66px,17vw,190px)] pc:w-[clamp(90px,10vw,170px)]" />
      <img src="/assets/art/profil/yaprak-sag.webp" alt="" draggable={false} className="pointer-events-none fixed bottom-0 right-0 w-[clamp(44px,11vw,125px)] pc:w-[clamp(60px,7vw,120px)]" />
      <div className="relative mx-auto flex min-h-full max-w-[1680px] flex-col gap-[clamp(10px,2.200vw,24px)] p-[clamp(10px,3vw,36px)] pc:h-full pc:gap-[clamp(10px,1.200vw,20px)] pc:p-[clamp(10px,1.700vw,28px)] pc:flex-row">
        {/* bilgisayar: solda açık turuncu menü · telefon/dik tablet: üstte başlık + tek sıra beyaz menü */}
        <aside className="relative flex shrink-0 flex-col pc:w-[clamp(218px,20vw,330px)] pc:overflow-hidden pc:rounded-[clamp(26px,2.300vw,38px)] pc:border-[3px] pc:border-white pc:bg-[linear-gradient(180deg,#ffedd6_0%,#ffdcb2_45%,#ffc98c_100%)] pc:p-[clamp(10px,1vw,16px)] pc:shadow-[0_14px_30px_rgba(214,130,50,0.26)]">
          <MenuSusu />
          <div className="relative hidden shrink-0 flex-col items-center pb-[clamp(8px,1.800vh,20px)] pt-[clamp(2px,1vh,12px)] pc:flex">
            <span className="mk-display flex items-center gap-2 text-[clamp(22px,2.100vw,35px)] leading-none">Profilim <Yildiz className="h-[0.850em]" /></span>
            <span className="relative mt-[clamp(6px,1.400vh,16px)] grid h-[clamp(74px,14vh,138px)] w-[clamp(74px,14vh,138px)] place-items-center rounded-full bg-[conic-gradient(from_210deg,#ff8a2b,#ffc24a,#ff9f3f,#ffd98a,#ff8a2b)] shadow-[0_8px_18px_rgba(220,120,30,0.30)]">
              <span className="h-[88%] w-[88%] overflow-hidden rounded-full border-[3px] border-white bg-white"><Avatar config={draft} bust still size={138} style={{ width: '100%', height: '100%' }} /></span>
              {rol !== 'ogretmen' && <span className="mk-display absolute -bottom-2 whitespace-nowrap rounded-full border-2 border-white bg-[linear-gradient(180deg,#0b57ae,#084795)] px-3 py-0.5 text-[clamp(13px,0.950vw,15px)] text-white">Seviye {lv.level}</span>}
            </span>
            <span className="mk-display mt-[clamp(11px,1.700vh,18px)] max-w-full truncate text-[clamp(18px,1.450vw,24px)] leading-tight">{name.trim() || 'Kaşif'}</span>
            {rol !== 'ogretmen' && (
              <span className="mt-1.5 h-2.5 w-[62%] overflow-hidden rounded-full bg-white/80" role="img" aria-label={`Seviye ${lv.level}, sonraki seviyeye ${lv.need - lv.rest} puan`}><span className="block h-full rounded-full bg-[linear-gradient(90deg,#ffb52e,#f9700f)]" style={{ width: `${Math.max(6, Math.round((lv.rest / lv.need) * 100))}%` }} /></span>
            )}
          </div>
          <div className="pc:hidden flex items-center gap-[clamp(8px,2vmin,20px)] px-1 pb-[clamp(8px,2vmin,22px)]">
            <button onClick={() => { sfx('tap'); back() }} aria-label="Profilden çık" className="grid h-[clamp(44px,7vmin,64px)] w-[clamp(44px,7vmin,64px)] shrink-0 place-items-center rounded-full bg-white shadow-[0_4px_12px_rgba(40,90,170,0.16)] active:scale-95 pc:hidden"><Cizim d={Y.geri} boy="50%" /></button>
            <span className="h-[clamp(46px,10.500vmin,96px)] w-[clamp(46px,10.500vmin,96px)] shrink-0 overflow-hidden rounded-full border-[3px] border-white bg-white shadow-[0_4px_12px_rgba(40,90,170,0.14)]"><Avatar config={draft} bust still size={96} style={{ width: '100%', height: '100%' }} /></span>
            <span className="mk-display text-[clamp(24px,5vmin,46px)] leading-none">Profilim</span>
            <svg viewBox="0 0 24 24" className="-ml-1 -mt-5 h-[clamp(20px,4vmin,36px)] w-auto" aria-hidden><path d="M10 2c.8 5 2.500 6.700 7.500 7.500C12.500 10.300 10.800 12 10 17c-.8-5-2.500-6.700-7.500-7.500C7.500 8.700 9.200 7 10 2zM19 12.500c.4 2.600 1.300 3.500 4 4-2.700.5-3.600 1.400-4 4-.4-2.600-1.300-3.500-4-4 2.700-.5 3.600-1.400 4-4z" fill="#ff9a1f" /></svg>
            <img src="/assets/art/profil/kitap-ust.webp" alt="" draggable={false} className="pointer-events-none ml-auto min-w-0 w-[clamp(72px,22vmin,215px)] shrink max-[359px]:hidden pc:hidden" />
          </div>
          <nav aria-label="Profil menüsü" className="flex rounded-[clamp(20px,4.600vmin,44px)] border-2 border-white bg-[#f7faff] p-[clamp(5px,1.600vmin,16px)] pb-[clamp(10px,2vmin,20px)] shadow-[0_8px_22px_rgba(40,90,170,0.14)] pc:relative pc:min-h-0 pc:flex-col pc:gap-[clamp(4px,1vh,11px)] pc:overflow-y-auto pc:rounded-none pc:border-0 pc:bg-transparent pc:p-1 pc:shadow-none">
            {MENU.map((x) => {
              const on = !!x.b && x.b === bolum
              return (
                <button key={x.ad} onClick={() => { sfx('tap'); x.ac() }} aria-current={on ? 'page' : undefined} aria-label={x.ad} className={`relative flex min-h-[clamp(60px,11vmin,108px)] min-w-0 flex-[1_1_auto] flex-col items-center justify-center gap-[clamp(3px,1vmin,9px)] rounded-[clamp(14px,3vmin,28px)] px-[clamp(2px,0.900vmin,14px)] text-center text-[clamp(10.500px,3.050vmin,23px)] font-extrabold leading-[1.080] transition pc:min-h-[clamp(44px,6.600vh,64px)] pc:flex-none pc:flex-row pc:justify-start pc:gap-3.5 pc:rounded-[22px] pc:px-[clamp(7px,0.700vw,12px)] pc:text-left pc:text-[clamp(15px,1.250vw,20px)] ${on ? 'bg-[linear-gradient(180deg,#ff8a2b,#f9700f)] text-white shadow-[0_6px_14px_rgba(240,110,20,0.28)]' : 'pc:bg-white/60 pc:hover:bg-white/90'}`}>
                  <span className="grid place-items-center pc:h-[clamp(34px,4.900vh,48px)] pc:w-[clamp(34px,4.900vh,48px)] pc:shrink-0 pc:rounded-[14px] pc:bg-[var(--kutu)] pc:text-[color:var(--simge)]" style={{ '--kutu': on ? '#fff' : x.renk[1], '--simge': x.renk[0] } as CSSProperties}><Cizim d={x.d} boy="clamp(22px,4.300vmin,42px)" className="pc:!h-[62%] pc:!w-[62%]" /></span>
                  <span className="pc:hidden">{x.kisa ?? x.ad}</span><span className="hidden pc:inline">{x.ad}</span>
                  {on && <span className="absolute -bottom-[7px] left-1/2 h-[3px] w-[28%] -translate-x-1/2 rounded-full bg-[#f9700f] pc:hidden" aria-hidden />}
                </button>
              )
            })}
          </nav>
          <img src="/assets/art/profil/kitap-ust.webp" alt="" draggable={false} className="pointer-events-none mx-auto mt-auto hidden w-[min(80%,26vh)] relative pc:[@media(min-height:700px)]:block" />
        </aside>

        {/* bölüm */}
        <main className="relative flex min-w-0 flex-1 flex-col overflow-hidden rounded-[clamp(26px,2.800vw,46px)] border-2 border-white bg-[#fcfcff] shadow-[0_14px_34px_rgba(60,110,190,0.16)]">
          <header className="flex shrink-0 items-center gap-[clamp(10px,1.600vw,28px)] px-[clamp(14px,2.300vw,40px)] pb-[clamp(8px,1.500vh,18px)] pt-[clamp(12px,2.200vh,26px)]">
            <button onClick={() => { sfx('tap'); back() }} aria-label="Geri" className="grid h-[clamp(46px,8vmin,80px)] w-[clamp(46px,8vmin,80px)] pc:h-[clamp(48px,4vw,68px)] pc:w-[clamp(48px,4vw,68px)] shrink-0 place-items-center rounded-full border-[3px] border-[#dbe6f8] bg-white active:scale-95"><Cizim d={Y.geri} boy="46%" /></button>
            <div className="min-w-0">
              <h1 className="mk-display flex items-start text-[clamp(22px,4.900vmin,48px)] leading-tight pc:text-[clamp(23px,2.700vw,45px)]">
                {baslik}
                <svg viewBox="0 0 40 46" className="-mt-1 ml-2 h-[0.850em] shrink-0" aria-hidden><path d="M5 19 9 5M16 25 29 12M20 37l15-2" stroke="#ff9a1f" strokeWidth="6" strokeLinecap="round" /></svg>
              </h1>
              {altYazi && <p className="text-[clamp(14px,2.750vmin,26px)] font-semibold leading-snug pc:text-[clamp(14.500px,1.450vw,23px)] text-[#5c5f8f]">{altYazi}</p>}
            </div>
          </header>

          <div className={`min-h-0 flex-1 pc:overflow-y-auto ${bolum === 'abonelik' ? '' : 'px-[clamp(14px,2.300vw,40px)] pb-4'}`} style={{ scrollbarWidth: 'thin' }}>
            {bolum === 'resim' && <ResimSec secili={draft.resim} sec={resimSec} />}
            {bolum === 'hesap' && <Hesap name={name} setName={setName} adHata={adHata} />}
            {bolum === 'ilerleme' && <Ilerleme />}
            {bolum === 'abonelik' && AbonelikSekmesi && (
              // sayfa tam ekran için tasarlandı: burada orantılı küçülür
              <div className="flex min-h-full flex-col bg-[#fbf4f3] pc:[zoom:0.780]">
                <Suspense fallback={null}><AbonelikSekmesi anaSayfa={() => setBolum('resim')} /></Suspense>
              </div>
            )}
          </div>

          {kayitli && (
            <footer className="sticky bottom-0 z-10 flex shrink-0 justify-end gap-[clamp(10px,1.200vw,20px)] bg-[linear-gradient(180deg,rgba(252,252,255,0),#fcfcff_28%)] px-[clamp(14px,3.200vw,60px)] pb-[clamp(12px,2.200vh,24px)] pt-4">
              <button onClick={() => { sfx('tap'); back() }} className="mk-display min-h-[clamp(52px,4vw,68px)] flex-1 rounded-full border-[3px] border-[#c3d5ee] bg-white px-[clamp(20px,3.200vw,56px)] text-[clamp(17px,1.600vw,26px)] active:scale-[0.98] min-[560px]:flex-none">İptal</button>
              <button onClick={() => void save()} disabled={mesgul} className="mk-display flex min-h-[clamp(52px,4vw,68px)] flex-1 items-center justify-center gap-3 rounded-full px-[clamp(24px,3.500vw,60px)] text-[clamp(17px,1.700vw,28px)] text-white shadow-[0_8px_18px_rgba(8,71,149,0.28)] active:scale-[0.98] min-[560px]:flex-none" style={{ background: MAVI }}><Cizim d={Y.tik} boy="1.400em" /> Kaydet</button>
            </footer>
          )}
        </main>
      </div>

      <AnimatePresence>{ayar && <SettingsDialog onClose={() => setAyar(false)} />}</AnimatePresence>
    </div>
  )
}

// ───────────────────────── profil resmi
function ResimSec({ secili, sec }: { secili?: string; sec: (id: string) => void }) {
  const [tur, setTur] = useState<ResimTuru | 'hepsi'>('hepsi')
  return (
    <div className="flex min-h-full flex-col">
      <div className="grid shrink-0 grid-cols-12 gap-[clamp(6px,1.500vmin,14px)] pc:flex pc:flex-wrap ks:flex pb-[clamp(10px,2vh,24px)] pc:gap-[clamp(7px,0.900vw,16px)]" role="group" aria-label="Resim türü">
        {TURLER.map((t, i) => {
          const on = tur === t.id
          return (
            <button key={t.id} onClick={() => { sfx('tap'); setTur(t.id) }} aria-pressed={on} className={`mk-display flex min-h-[clamp(44px,7vmin,68px)] items-center justify-center ${i < 3 ? 'col-span-4' : 'col-span-3'} gap-[clamp(4px,1.600vmin,14px)] rounded-full px-[clamp(2px,3vmin,28px)] text-[clamp(13px,2.600vmin,23px)] transition ks:px-3 pc:min-h-[clamp(44px,3.700vw,62px)] pc:gap-2 pc:px-[clamp(13px,1.550vw,28px)] pc:text-[clamp(14.500px,1.350vw,22px)] active:scale-95`} style={on ? { background: MAVI, color: '#fff', boxShadow: '0 6px 14px rgba(8,71,149,0.25)' } : { background: t.zemin }}>
              <span style={{ color: on ? '#fff' : t.renk }}><Cizim d={t.d} dolu={t.dolu} boy="1.350em" /></span>
              {t.ad}
            </button>
          )
        })}
      </div>
      <div className="grid grid-cols-2 gap-[clamp(12px,2.800vw,28px)] p-1 px-[clamp(4px,3vw,34px)] pt-2 pc:mt-[1.500vh] pc:grid-cols-5 pc:gap-x-[clamp(10px,1.500vw,26px)] pc:gap-y-[clamp(10px,3.600vh,44px)] pc:px-1 ks:grid-cols-4" role="radiogroup" aria-label="Profil resimleri">
        {PROFIL_RESIMLERI.filter((r) => tur === 'hepsi' || r.tur.includes(tur)).map((r) => {
          const on = secili === r.id
          return (
            <motion.button key={r.id} role="radio" aria-checked={on} aria-label={r.ad} whileHover={{ y: -4 }} whileTap={{ scale: 0.96 }} onClick={() => sec(r.id)} className="relative aspect-[4/3] rounded-[15%/20%] pc:aspect-[8/7] pc:rounded-[21%/24%]" style={{ boxShadow: on ? '0 0 0 4px #fff, 0 0 0 8px #ff7a0f' : undefined }}>
              <img src={profilResmi(r.id)} alt="" draggable={false} className="h-full w-full rounded-[15%/20%] object-cover object-top pc:rounded-[21%/24%]" />
              {on && <span className="absolute -right-2 -top-2 grid h-[clamp(34px,3.200vw,54px)] w-[clamp(34px,3.200vw,54px)] place-items-center rounded-full border-2 border-white bg-[#ff6f0f] text-white"><Cizim d={Y.tik} boy="60%" /></span>}
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}

// ───────────────────────── hesap ve ilerleme
const Kutu = ({ children, className = '' }: { children: ReactNode; className?: string }) => <section className={`rounded-[24px] border-2 border-[#e1ebf9] bg-white p-[clamp(14px,1.600vw,26px)] ${className}`}>{children}</section>
function Hesap({ name, setName, adHata }: { name: string; setName: (s: string) => void; adHata: { yazi: string; oneri: string[] } | null }) {
  const { grade, rol, hesap, go, cocuklar } = useGame()
  return (
    <div className="grid max-w-[900px] gap-3">
      <Kutu>
        <label className="mk-display block text-[19px]" htmlFor="takma-ad">Takma adın</label>
        <input id="takma-ad" value={name} onChange={(e) => setName(e.target.value.slice(0, 16))} className="mk-display mt-2 w-full max-w-[360px] rounded-[18px] border-2 border-[#c3d5ee] bg-white px-4 py-2.5 text-[21px] outline-none focus:border-[#0b57ae]" />
        <p className="mt-2 text-[15px] font-semibold text-[#5c5f8f]">Gerçek adını yazmana gerek yok, bir takma ad yeter. Herkesin takma adı farklıdır.</p>
        {adHata && <div className="mt-3 flex flex-col items-start gap-2"><p role="alert" className="text-[16px] font-semibold text-[#b8302c]">{adHata.yazi}</p><AdOnerileri oneri={adHata.oneri} sec={setName} /></div>}
      </Kutu>
      {rol !== 'ogretmen' && (
        <Kutu className="flex flex-wrap items-center justify-between gap-3">
          <div><p className="mk-display text-[19px]">Sınıfın</p><p className="text-[17px] font-bold text-[#5c5f8f]">{grade ? `${grade}. sınıf` : 'Seçilmedi'}</p></div>
          <button onClick={() => { sfx('tap'); go({ name: 'grade' }) }} className="mk-display min-h-[48px] rounded-full border-2 border-[#c3d5ee] bg-white px-5 text-[17px]">Sınıfı değiştir</button>
        </Kutu>
      )}
      <Kutu>
        <p className="mk-display text-[19px]">Hesabın</p>
        <p className="text-[17px] font-bold text-[#5c5f8f]">{hesap ? `${rol === 'ogretmen' ? 'Öğretmen' : 'Öğrenci'} hesabı açık. Bilgilerin hesabında saklanıyor.` : 'Hesap açık değil. Bilgilerin yalnızca bu cihazda duruyor.'}</p>
        {cocuklar && cocuklar.length > 1 && <button onClick={() => { sfx('tap'); useGame.setState({ screen: { name: 'kim' }, history: [] }) }} className="mk-display mt-3 min-h-[48px] rounded-full border-2 border-[#c3d5ee] bg-white px-5 text-[17px]">Kardeşim oynayacak</button>}
      </Kutu>
    </div>
  )
}
function Ilerleme() {
  const st = useGame()
  const lv = levelFromXp(st.xp)
  const kart: [string, string, string, string][] = [
    ['star', st.stars.toLocaleString('tr-TR'), 'Yıldız', '#fff3d2'],
    ['flower', st.coins.toLocaleString('tr-TR'), 'Çiçek', '#ffe6f0'],
    ['fire', `${streakDays(st.sessions)} gün`, 'Öğrenme serisi', '#ffe8d6'],
    ['medal', String(Object.keys(st.badges).length), 'Rozet', '#e6f3ff'],
    ['target', String(Object.keys(st.gameResults).length), 'Bitirdiğin etkinlik', '#e4f7e2'],
    ['bulb', String(st.kutuOgrenilen), 'Soru Kutusu’nda öğrendiğin', '#ece4fd'],
  ]
  return (
    <div className="grid gap-[clamp(10px,1.200vw,18px)]">
      <Kutu>
        <div className="flex items-center justify-between text-[19px]"><span className="mk-display">Seviye {lv.level}</span><span className="text-[16px] font-bold text-[#5c5f8f]">Sonraki seviyeye {lv.need - lv.rest} puan</span></div>
        <div className="mt-2.5 h-4 overflow-hidden rounded-full bg-[#dcebff]"><div className="h-full rounded-full" style={{ width: `${Math.round((lv.rest / lv.need) * 100)}%`, background: MAVI }} /></div>
      </Kutu>
      <div className="grid grid-cols-2 gap-[clamp(10px,1.200vw,18px)] min-[760px]:grid-cols-3">
        {kart.map(([i, d, a, z]) => (
          <div key={a} className="flex flex-col items-center gap-1 rounded-[24px] p-[clamp(12px,1.500vw,24px)] text-center" style={{ background: z }}>
            <Obj name={i} size={48} shadow={false} />
            <span className="mk-display text-[clamp(23px,2.200vw,34px)] leading-tight">{d}</span>
            <span className="text-[clamp(14.500px,1.150vw,18px)] font-bold leading-tight">{a}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
