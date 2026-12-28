/**
 * TANITIM SAYFASI — üye olmadan ya da giriş yapmadan görünen sayfa (ilk üç bölüm: referans docs/reference/tanitim-referans-3.png = tablet görünümü, proje sahibi 2026-12-28; alttaki bölümler için yeni görsel gelecek, şimdilik tanitim-referans-2.png;
 * öncekinin yedeği menta-yedek/tanitim-2026-12-27). Yazılar ince: başlık Baloo 2 600, gövde Nunito 500 (index.css → .mk-tn).
 * Huni sırası: videolu karşılama → neler var → ders şeridi (dokununca örnek soru penceresi açılır, DersOrnegi.tsx; örneği henüz olmayan derste sınıf seçilir, o dersin yolu açılır) → üye olmadan dene (gerçek koşu oyunu ve deney) → veliler için (lacivert) → abonelik paketleri (yalnız ödeme açıkken; “Nasıl Çalışır?” kaldırıldı, proje sahibi 2026-12-27) → ücretsiz üyelik.
 * Yalnız doğru bilgi yazılır: uydurma öğrenci sayısı, yorum, geri sayım yok. Videolar VideoYeri.tsx'te takılır.
 */
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { GizlilikMetni } from '../../components/Gizlilik'
import { Logo } from '../../components/Logo'
import { Modal } from '../../components/SettingsDialog'
import { sfx } from '../../audio/sfx'
import { ODEME_ACIK } from '../../odeme/ayar'
import type { SubjectId } from '../../content/types'
import type { MenuHedef } from '../UyelikSayfasi'
import { DersOrnegi, ORNEKLER } from './DersOrnegi'
import { DeneCerceve } from './DeneCerceve'
import { DersSimgesi } from './cizimler'
import { VideoYeri } from './VideoYeri'

const D = {
  oyun: 'M7 7h10a5 5 0 0 1 4.9 6l-.7 3.5a2.6 2.6 0 0 1-4.6 1L15 15.5H9l-1.6 2a2.6 2.6 0 0 1-4.6-1L2.1 13A5 5 0 0 1 7 7zM7 10v3M5.5 11.5h3M15.5 10.5h.01M18 12.5h.01',
  ders: 'M3 5.5c3-1.2 6-1.2 9 .5 3-1.7 6-1.7 9-.5v13c-3-1.2-6-1.2-9 .5-3-1.7-6-1.7-9-.5zM12 6v13',
  lab: 'M9 3h6M10 3v6L4.5 18a2 2 0 0 0 1.7 3h11.6a2 2 0 0 0 1.7-3L14 9V3M7.5 15h9',
  test: 'M20 11v8a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h11M8.5 11.5l3 3L21 5',
  plan: 'M4 6h16v14H4zM4 10.5h16M8 3.5V7M16 3.5V7M12 13v4.5M9.75 15.25h4.5',
  izle: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM10 8.5v7l5.5-3.5z',
}
const Cizgi = ({ d, boy = '1.35em', kalin = 2 }: { d: string; boy?: string | number; kalin?: number }) => (
  <svg viewBox="0 0 24 24" width={boy} height={boy} fill="none" stroke="currentColor" strokeWidth={kalin} strokeLinecap="round" strokeLinejoin="round" className="shrink-0" aria-hidden><path d={d} /></svg>
)
/** başlıkların yanındaki turuncu ışın çizgileri (referans) */
const Isin = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 40 40" className={`h-[0.95em] w-[0.95em] ${className}`} fill="none" stroke="#f97a1f" strokeWidth="4.5" strokeLinecap="round" aria-hidden><path d="M7 21 12 6M17 27 30 13M20 35l15-4" /></svg>
)

type Sekme = 'oyun' | 'ders' | 'lab' | 'test' | 'plan'
const SEKMELER: { id: Sekme; ad: string; yazi: string }[] = [
  { id: 'ders', ad: 'Dersler', yazi: 'Ada ada ilerle, konuyu bitir' },
  { id: 'oyun', ad: 'Eğitici Oyunlar', yazi: 'Koş, doğru kapıdan geç' },
  { id: 'lab', ad: 'Menta Lab', yazi: 'Yüzer mi, batar mı? Dene' },
  { id: 'test', ad: 'Testler', yazi: 'Konuyu öğrendin mi, gör' },
  { id: 'plan', ad: 'Çalışma Planı', yazi: 'Zorlandığın konudan başla' },
]
const MENU: [string, Sekme | null][] = [['Keşfet', null], ['Dersler', 'ders'], ['Oyunlar', 'oyun'], ['Menta Lab', 'lab'], ['Testler', 'test']]
/** “Neler Var?” kartları: resimler referansın kendisinden (scripts/art/tanitim-3-kirp.py); dokununca aşağıdaki deneme alanında o bölüm açılır */
const KARTLAR: { id: Sekme; ad: string; yazi: string }[] = [
  { id: 'ders', ad: 'İnteraktif Dersler', yazi: 'Türkçe, Matematik, Fen ve Hayat Bilgisi, sınıfına göre.' },
  { id: 'oyun', ad: 'Eğitici Oyunlar', yazi: 'Zıpla, yarış, labirentten çık; soruları oynarken çöz.' },
  { id: 'plan', ad: 'Kişisel Çalışma Planı', yazi: 'Zorlandığın konulardan başlayan haftalık plan.' },
  { id: 'test', ad: 'Testler ve Raporlar', yazi: 'Yanlış yaptığın soruyu öğrenene kadar yeniden çöz.' },
]
const UST = '/assets/art/tanitim/ust-'
/** ders şeridi: yalnız uygulamada olan dersler (İngilizce ve Almanca kaldırıldı, proje sahibi 2026-12-27) */
const DERSLER: { ad: string; ders: SubjectId; simge: ReactNode }[] = [
  { ad: 'Türkçe', ders: 'turkce', simge: <DersSimgesi d="turkce" /> },
  { ad: 'Matematik', ders: 'matematik', simge: <DersSimgesi d="matematik" /> },
  { ad: 'Fen Bilimleri', ders: 'fen', simge: <DersSimgesi d="fen" /> },
  { ad: 'Hayat Bilgisi', ders: 'hayat', simge: <DersSimgesi d="hayat" /> },
]

const VELI: { ad: string; yazi: string; d: string; renk: string }[] = [
  { ad: 'Hangi derste zorlandığını gör', yazi: 'Derslere göre doğru cevap oranı ve haftalık çalışma süresi panelinde.', d: 'M4 20h16M6.5 16v-4M12 16V6M17.5 16V9', renk: '#ffb27d' },
  { ad: 'Ekran süresini sen belirle', yazi: 'Günlük süre sınırı ve uyku saati koy.', d: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM12 7.5V12l3 2', renk: '#86dba0' },
  { ad: 'Reklam yok, sohbet yok', yazi: 'Süre ayarı ve satın alma yalnız senin veli şifrenle açılır.', d: 'M12 3l7.5 2.8v5.7c0 4.5-3 7.7-7.5 9.5-4.5-1.8-7.5-5-7.5-9.5V5.8zM8.7 12l2.4 2.4 4.3-4.6', renk: '#8ec2ff' },
]

const Dalga = ({ d, renk, className = '' }: { d: string; renk: string; className?: string }) => (
  <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className={`pointer-events-none absolute inset-x-0 h-[clamp(40px,8vw,120px)] w-full ${className}`} aria-hidden><path d={d} fill={renk} /></svg>
)
/** Platformun kendisinden örnek ekranlar (scripts/art/tanitim-kesit.mjs): bir büyük, iki küçük; telefonda telefon boyunda çekilmiş iki görüntü */
const Kesitler = ({ ne, alt, dugme, ac }: { ne: 'ders' | 'test' | 'plan'; alt: [string, string, string]; dugme: string; ac: () => void }) => {
  const K = 'block w-full rounded-[clamp(14px,1.3vw,20px)] object-cover object-top shadow-[0_4px_14px_rgba(40,70,140,0.14)]'
  const yol = (n: string) => `/assets/art/tanitim/${ne}-${n}.webp`
  return (
    <div className="bg-[#e8f1ff] p-[clamp(8px,0.9vw,14px)]">
      <div className="grid gap-[clamp(8px,0.9vw,14px)] sm:grid-cols-2 lg:grid-cols-[2fr_1fr]">
        <picture className="sm:col-span-2 lg:col-span-1 lg:row-span-2"><source media="(max-width: 639px)" srcSet={yol('1-dar')} /><img src={yol('1')} alt={alt[0]} draggable={false} className={`${K} sm:aspect-[900/536] lg:h-full`} /></picture>
        <picture><source media="(max-width: 639px)" srcSet={yol('2-dar')} /><img src={yol('2')} alt={alt[1]} draggable={false} className={`${K} sm:aspect-[640/372]`} /></picture>
        <img src={yol('3')} alt={alt[2]} draggable={false} className={`${K} hidden aspect-[640/372] sm:block`} />
      </div>
      <div className="mt-[clamp(8px,0.9vw,14px)] flex flex-wrap items-center justify-center gap-x-5 gap-y-1 sm:justify-between sm:px-2">
        <p className="text-[16px] text-[#44527f]">Örnek bir öğrencinin ekranı</p>
        <button onClick={ac} className="mk-tn-dugme min-h-[48px] whitespace-nowrap px-6 text-[17px]">{dugme}</button>
      </div>
    </div>
  )
}

export function TanitimSayfasi({ girisYap, uyeOl, git, dersAc, paketler, kapali }: { girisYap: () => void; uyeOl: () => void; /** hesapsız gezinti */ git: (h: MenuHedef) => void; /** hesapsız: sınıf seçilir, o dersin yolu açılır */ dersAc: (d: SubjectId) => void; /** abonelik sayfası, yalnız ödeme açıkken (kapalıyken bölüm hiç görünmez) */ paketler?: ReactNode; /** önünde giriş penceresi açık */ kapali: boolean }) {
  const kok = useRef<HTMLDivElement>(null)
  const vitrin = useRef<HTMLElement>(null)
  const [sekme, setSekme] = useState<Sekme>('ders')
  const [gizlilik, setGizlilik] = useState(false)
  const [ornek, setOrnek] = useState<SubjectId | null>(null)
  const dokun = (f: () => void) => () => { sfx('tap'); f() }
  const kay = (e: HTMLElement | null) => e?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
  /** başlık atlanır: bölümler ve sahne (telefonda yalnız sahne) ekranı doldurur */
  // öbür bölümlerin resimleri önceden yüklenir: sekmeye basınca boş görünmesin
  useEffect(() => {
    const t = setTimeout(() => ['ders-1', 'ders-2', 'test-1', 'test-2', 'plan-1', 'plan-2'].forEach((x) => { new Image().src = `/assets/art/tanitim/${x}${innerWidth < 640 ? '-dar' : ''}.webp` }), 2500)
    return () => clearTimeout(t)
  }, [])
  const sahneYeri = () => (innerHeight < 520 || innerWidth < 640 ? document.getElementById('tn-sahne') : document.getElementById('tn-alan'))
  const goster = (s: Sekme | null) => dokun(() => {
    if (!s) return void kok.current?.scrollTo({ top: 0, behavior: 'smooth' })
    setSekme(s)
    kay(sahneYeri())
  })

  return (
    <div ref={kok} inert={kapali} aria-hidden={kapali || undefined} className="mk-tn absolute inset-0 overflow-y-auto overflow-x-hidden bg-[#fffaf6] text-[#16265c]">
      {/* ---------------------------------------------- üst menü */}
      <header className="sticky top-0 z-30 rounded-b-[clamp(16px,2.400vw,30px)] bg-[#fffdfd] shadow-[0_4px_16px_rgba(120,90,170,0.10)]">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-2 px-[clamp(12px,3vw,40px)] py-2.5">
          <button onClick={goster(null)} aria-label="MentaDers, sayfanın başı" className="flex min-h-[44px] items-center text-[clamp(18px,2.1vw,30px)]"><Logo size="ham" /></button>
          <nav aria-label="Ana menü" className="hidden items-center gap-1 text-[17px] font-semibold lg:flex">
            {MENU.map(([ad, s]) => (
              <button key={ad} onClick={goster(s)} className={`min-h-[44px] rounded-full px-[clamp(10px,1.3vw,20px)] transition-colors hover:bg-[#ffe9d8] ${s ? '' : 'bg-[#ffe3cd] text-[#b34a05]'}`}>{ad}</button>
            ))}
          </nav>
          <div className="flex shrink-0 items-center gap-2 text-[clamp(15px,1.2vw,17px)]">
            <button onClick={dokun(girisYap)} className="mk-tn-cizgi min-h-[46px] px-[clamp(12px,1.5vw,22px)]">Giriş Yap</button>
          </div>
        </div>
      </header>

      {/* ---------------------------------------------- karşılama */}
      <section className="relative -mt-8 bg-[linear-gradient(100deg,#ffeee9,#fdf3fb_34%,#efe6ff_70%,#dccffc)] pt-8">
        <svg viewBox="0 0 1716 700" preserveAspectRatio="none" className="absolute inset-x-0 top-6 h-[clamp(300px,41vw,640px)] w-full" aria-hidden>
          <defs>
            <linearGradient id="tn-seftali" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#ffd9c0" /><stop offset="0.45" stopColor="#fde3df" stopOpacity="0.6" /><stop offset="1" stopColor="#f8ecfb" stopOpacity="0" /></linearGradient>
            <radialGradient id="tn-lila" gradientUnits="userSpaceOnUse" cx="1716" cy="120" r="760" gradientTransform="translate(1716 120) scale(1 0.8) translate(-1716 -120)"><stop stopColor="#c7b1fb" /><stop offset="0.6" stopColor="#d3c2fc" stopOpacity="0.85" /><stop offset="1" stopColor="#e9deff" stopOpacity="0" /></radialGradient>
          </defs>
          <path d="M0 400C190 370 300 220 420 130 520 58 620 34 720 36 860 38 960 66 1080 58 1180 50 1230 20 1290 0H1716V700H0z" fill="url(#tn-seftali)" />
          <path d="M940 330C1060 90 1230 74 1400 0H1716V700H940z" fill="url(#tn-lila)" />
          <path d="M1180 340C1330 90 1560 76 1716 0V420C1600 360 1400 460 1180 340z" fill="#fff" opacity="0.13" />
        </svg>
        <div className="relative mx-auto grid max-w-[1240px] items-center gap-[clamp(16px,2.600vw,44px)] px-[clamp(16px,3.600vw,56px)] pb-[clamp(44px,8vw,96px)] pt-[clamp(18px,3.200vw,44px)] min-[700px]:grid-cols-[minmax(0,0.32fr)_minmax(0,0.68fr)] pc:grid-cols-[minmax(0,0.35fr)_minmax(0,0.65fr)] ks:pb-10 ks:pt-3">
          <div className="text-center min-[700px]:text-left">
            <p className="inline-block rounded-full bg-[#ffdcb8] px-[1.100em] py-[0.350em] text-[clamp(15px,1.500vw,18px)] font-bold leading-snug text-[#c23a00]">1–4. sınıflar için</p>
            <h1 className="mk-display mt-[clamp(8px,1.300vw,16px)] text-[34px] leading-[1.060] text-[#12104f] [text-wrap:balance] min-[700px]:text-[clamp(36px,4.700vw,62px)] ks:mt-1.5 ks:text-[27px]">
              {['Dersleri', 'Oyunlarla', 'Keşfet,', 'Öğrenirken'].map((x) => <span key={x} className="min-[700px]:block ks:inline">{x} </span>)}
              <span className="bg-[linear-gradient(180deg,#f98a0c,#ea5a00)] bg-clip-text text-transparent min-[700px]:block min-[700px]:text-[1.080em] ks:inline ks:text-[1em]">Eğlen!</span>
            </h1>
            <p className="mx-auto mt-[clamp(6px,0.900vw,12px)] max-w-[26em] text-[clamp(16px,1.500vw,19px)] leading-[1.350] text-[#26295f] [text-wrap:pretty] min-[700px]:mx-0 ks:text-[15px] ks:leading-[1.300]">MentaDers, ilkokul öğrencileri için MEB programına uygun interaktif dersler, eğitici oyunlar ve akıllı çalışma araçları sunar.</p>
            <button onClick={dokun(uyeOl)} className="mk-tn-dugme mk-tn-parlak mt-[clamp(14px,2vw,24px)] min-h-[50px] px-[clamp(30px,3.400vw,48px)] text-[clamp(18px,1.700vw,22px)] ks:mt-2.5 ks:min-h-[44px]">Ücretsiz Başla</button>
          </div>
          <div className="relative aspect-video w-full overflow-hidden rounded-[clamp(26px,4.800vw,62px)] border-[clamp(5px,0.750vw,9px)] border-white bg-[#cfe5fd] shadow-[0_12px_34px_rgba(112,82,214,0.32)]">
            <VideoYeri hangi="tanitim" ad="MentaDers tanıtım" />
          </div>
        </div>
      </section>

      {/* ---------------------------------------------- neler var */}
      <section aria-labelledby="tn-neler" className="relative bg-[linear-gradient(180deg,#fbf3fd,#f4ebfe_45%,#f3eafd_70%,#fdeff1)] px-[clamp(14px,5.200vw,64px)] pb-[clamp(30px,5vw,64px)] pt-[clamp(2px,0.600vw,10px)]">
        {/* iki bölümün birleştiği yerdeki dalgalar */}
        <svg viewBox="0 0 1716 190" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-0 h-[clamp(70px,11vw,170px)] w-full -translate-y-1/2" aria-hidden>
          <defs><linearGradient id="tn-d1" x1="0" x2="1"><stop stopColor="#d9c8fc" /><stop offset="1" stopColor="#f1e8ff" /></linearGradient><linearGradient id="tn-d2" x1="0" x2="1"><stop stopColor="#fdeae6" /><stop offset="1" stopColor="#ffcf9e" /></linearGradient></defs>
          <path d="M0 95C60 168 1100 40 1716 95V190H0z" fill="#fbf3fd" />
          <path d="M0 12C90 44 160 80 260 80S420 48 540 48C420 70 300 122 200 150 130 168 60 172 0 164z" fill="url(#tn-d1)" />
          <path d="M1716 8C1560 0 1480 90 1330 94 1420 122 1500 134 1580 122 1640 114 1690 126 1716 136z" fill="url(#tn-d2)" />
        </svg>
        <div className="relative mx-auto max-w-[1160px]">
          <div className="text-center">
            <h2 id="tn-neler" className="mk-display text-[clamp(23px,7.300vw,30px)] leading-[1.100] min-[640px]:text-[clamp(27px,3.300vw,42px)] text-[#12104f]">MentaDers’te Neler Var?</h2>
            <p className="mx-auto mt-1 max-w-[32em] text-[clamp(16px,1.850vw,21px)] leading-snug text-[#26295f] [text-wrap:balance]">Öğrenmeyi eğlenceli ve kalıcı hâle getiren içerikler.</p>
          </div>
          <div className="mt-[clamp(16px,2.700vw,34px)] grid gap-x-[clamp(12px,2.500vw,32px)] gap-y-[clamp(12px,1.800vw,24px)] min-[640px]:grid-cols-2">
            {KARTLAR.map((k) => (
              <button key={k.id} onClick={goster(k.id)} className="mk-tn-kart flex min-w-0 items-center gap-[clamp(12px,1.700vw,22px)] rounded-[clamp(22px,2.900vw,36px)] bg-[#fdfbff]/90 p-[clamp(12px,1.700vw,22px)] text-left shadow-[0_6px_18px_rgba(120,90,190,0.13)]">
                <img src={`${UST}${k.id}.webp`} alt="" draggable={false} className="aspect-[322/242] w-[33%] max-w-[178px] shrink-0 rounded-[27%/36%] object-cover" />
                <span className="min-w-0">
                  <b className="mk-display block text-[clamp(18px,2.150vw,25px)] leading-[1.150] text-[#12104f]">{k.ad}</b>
                  <span className="mt-1 block text-[clamp(15px,1.700vw,18.500px)] leading-[1.320] text-[#3c4070] [text-wrap:pretty]">{k.yazi}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------- ders şeridi */}
      <section aria-labelledby="tn-dersler" className="relative overflow-hidden bg-[#fdeff1] px-[clamp(14px,8.200vw,110px)] pb-[clamp(84px,8.800vw,130px)] pt-[clamp(22px,2.900vw,44px)]">
        <svg viewBox="0 0 1716 443" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
          <defs><linearGradient id="tn-d3" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#fee3d2" /><stop offset="0.35" stopColor="#ffe2cf" /><stop offset="0.75" stopColor="#fde2de" /><stop offset="1" stopColor="#fbedf8" /></linearGradient><linearGradient id="tn-d4" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#dccffc" /><stop offset="1" stopColor="#e9e0fd" /></linearGradient></defs>
          <path d="M0 84C70 0 210-10 330 24 420 44 560-2 820 0 1080 0 1200 42 1330 34 1480 10 1640 6 1716 90V443H0z" fill="url(#tn-d3)" />
          <path d="M260 420C360 360 470 362 560 392 640 420 690 436 740 443H240zM980 443C1080 420 1160 372 1300 370 1400 370 1440 392 1500 420V443z" fill="url(#tn-d4)" />
        </svg>
        <img src={`${UST}cicek-sol.webp`} alt="" draggable={false} className="pointer-events-none absolute -bottom-px left-0 w-[clamp(150px,24vw,380px)]" />
        <img src={`${UST}cicek-sag.webp`} alt="" draggable={false} className="pointer-events-none absolute -bottom-px right-0 w-[clamp(160px,26vw,410px)]" />
        <div className="relative mx-auto max-w-[1160px]">
          <div className="text-center">
            <h2 id="tn-dersler" className="mk-display text-[clamp(20px,6.200vw,26px)] leading-[1.120] min-[640px]:text-[clamp(23px,2.700vw,36px)] text-[#12104f]">Derslerden İstediğine Tıkla!</h2>
            <p className="mt-0.5 text-[clamp(16px,1.850vw,20px)] leading-snug text-[#26295f]">Üye olmadan etkinliklere bak.</p>
          </div>
          <ul className="mt-[clamp(12px,1.500vw,20px)] grid grid-cols-2 gap-y-1 rounded-[clamp(32px,4.400vw,56px)] bg-[#fffcfd] px-[clamp(8px,1.500vw,24px)] py-[clamp(6px,0.700vw,12px)] shadow-[0_10px_24px_rgba(230,120,100,0.16)] min-[640px]:grid-cols-4">
            {DERSLER.map((d, i) => (
              <li key={d.ad} className="relative min-w-0">
                {i > 0 && <span aria-hidden className="absolute inset-y-[14%] left-0 hidden w-px bg-[#dcd8ea] min-[640px]:block" />}
                <button onClick={dokun(() => (ORNEKLER[d.ders] ? setOrnek(d.ders) : dersAc(d.ders)))} aria-label={`${d.ad} dersini aç`} className="flex h-full min-h-[84px] w-full flex-col items-center justify-center gap-1 rounded-[28px] px-1 text-center transition-colors hover:bg-[#fff1e8]">{d.simge}<span className="mk-display text-[clamp(17px,1.900vw,22px)] leading-tight text-[#12104f]">{d.ad}</span></button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------------------------------------------- üye olmadan denenir */}
      <section ref={vitrin} aria-labelledby="tn-dene" className="relative scroll-mt-[60px] bg-[#fffaf6] px-[clamp(12px,3vw,40px)] pb-[clamp(48px,6vw,90px)] pt-[clamp(20px,2.4vw,36px)]">
        <div className="mx-auto max-w-[1400px]">
          <h2 id="tn-dene" className="mk-display text-center text-[clamp(28px,3.3vw,48px)] leading-tight">Üye Olmadan Dene<Isin className="ml-1 inline-block align-top" /></h2>
          <p className="mx-auto mt-1 max-w-[40em] text-center text-[clamp(17px,1.4vw,20px)] text-[#44527f]">{sekme === 'oyun' ? 'Doğru cevabın şeridine geç, kapıdan koş.' : sekme === 'lab' ? 'Eşyaları suya bırak: hangisi yüzer, hangisi batar?' : 'Bir bölüm seç, içine göz at.'}</p>
          {/* bölümler üstte tek sıra (telefonda altta), sahne ekranın kalanını kaplar */}
          <div id="tn-alan" className="mt-[clamp(14px,1.6vw,24px)] flex scroll-mt-[80px] flex-col gap-3">
            <div role="tablist" aria-label="MentaDers bölümleri" className="order-2 flex flex-col gap-2 rounded-[28px] bg-white p-3 shadow-[0_10px_30px_rgba(40,70,140,0.1)] sm:order-1 sm:grid sm:grid-cols-5 sm:gap-1 sm:rounded-[24px] sm:p-1.5">
              {SEKMELER.map((s) => {
                const secili = sekme === s.id
                return (
                  <button key={s.id} role="tab" id={`tn-t-${s.id}`} aria-selected={secili} aria-controls="tn-sahne" onClick={dokun(() => { setSekme(s.id); kay(sahneYeri()) })}
                    className={`flex min-h-[64px] items-center gap-4 rounded-[20px] px-4 text-left transition-colors sm:min-h-[56px] sm:justify-center sm:gap-2 sm:px-1.5 sm:text-center ${secili ? 'bg-[#ffe3cd]' : 'hover:bg-[#f3f7ff]'}`}>
                    <span style={{ color: '#d95600' }} className="shrink-0 sm:hidden lg:block"><Cizgi d={D[s.id]} boy={34} kalin={1.7} /></span>
                    <span className="min-w-0 flex-1 leading-tight sm:flex-none"><b className="mk-display block text-[19px] sm:text-[clamp(16px,1.5vw,21px)]">{s.ad}</b><span className="sm:hidden text-[clamp(16px,1.2vw,17px)] text-[#44527f]">{s.yazi}</span></span>
                    {secili && <svg viewBox="0 0 24 24" width="24" className="sm:hidden" fill="none" stroke="#ea6410" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m9 5 7 7-7 7" /></svg>}
                  </button>
                )
              })}
            </div>
            <div className="order-1 min-w-0 sm:order-2">
              <div id="tn-sahne" role="tabpanel" aria-labelledby={`tn-t-${sekme}`} className={`relative scroll-mt-[74px] ${sekme === 'oyun' || sekme === 'lab' ? 'h-[clamp(440px,calc(100svh-92px),760px)] sm:h-[clamp(440px,calc(100svh-178px),940px)] ks:!h-[calc(100dvh-84px)]' : ''} w-full overflow-hidden rounded-[clamp(22px,2.2vw,32px)] border-[clamp(5px,0.6vw,8px)] border-white bg-white shadow-[0_14px_36px_rgba(40,70,140,0.16)]`}>
                {sekme === 'oyun' && <DeneCerceve key="oyun" ne="kosu" ad="Kaşif Koşusu" zemin="/assets/art/backgrounds/bg-forest.webp" bitti="Koşuyu tamamladın!" uyeOl={dokun(uyeOl)} diger={{ ad: 'Diğer Oyunlar', ac: dokun(() => git('oyunlar')) }} />}
                {sekme === 'ders' && <VideoYeri hangi="ders" ad="Örnek ders"><Kesitler ne="ders" alt={['3. sınıf Matematik Yolu: temalar sırayla ilerler', 'Konu anlatımı: 352 sayısı yüzlük, onluk ve birlik bloklarıyla gösterilir', 'Temanın etkinlikleri ve kazanılan yıldızlar']} dugme="Derslere Göz At" ac={dokun(() => git('dersler'))} /></VideoYeri>}
                {sekme === 'lab' && <DeneCerceve key="lab" ne="yuzme" ad="Yüzme ve batma deneyi" zemin="/assets/art/lab/02/oda.webp" bitti="Deneyi tamamladın!" uyeOl={dokun(uyeOl)} diger={{ ad: 'Diğer Deneyler', ac: dokun(() => git('lab')) }} />}
                {sekme === 'test' && <Kesitler ne="test" alt={['Testler sayfası: derslerin ünite testleri ve ilerleme', 'Test sorusu: taban bloklarıyla gösterilen sayı bulunur', 'Test sonucu: konu konu doğru sayısı ve çalışılacak konular']} dugme="Testlere Göz At" ac={dokun(() => git('testler'))} />}
                {sekme === 'plan' && <Kesitler ne="plan" alt={['Haftalık çalışma planı: pazartesiden cumaya her güne bir konu', 'Öne çıkan eksikler: zorlanılan üç konu ve başarı yüzdeleri', 'Konu durumu: iyi, orta ve geliştirilmeli konular']} dugme="Planını Oluştur" ac={dokun(uyeOl)} />}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------- veliler için */}
      <section aria-labelledby="tn-veli" className="relative overflow-hidden bg-[#1d2b6f] px-[clamp(16px,3vw,40px)] pb-[clamp(60px,7vw,110px)] pt-[clamp(64px,7.5vw,116px)] text-white">
        <Dalga d="M0 0h1440v26C1210 84 960 0 700 18S240 92 0 34z" renk="#fffaf6" className="-top-px" />
        <div className="relative mx-auto grid max-w-[1240px] items-center gap-[clamp(24px,4vw,60px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
          <div>
            <h2 id="tn-veli" className="mk-display text-center text-[clamp(28px,3.1vw,46px)] leading-[1.12] [text-wrap:balance] lg:text-left">Çocuğun öğrenirken <span className="text-[#ffb27d]">sen de gör</span></h2>
            <ul className="mx-auto mt-[clamp(16px,2vw,28px)] grid max-w-[560px] gap-[clamp(14px,1.5vw,22px)] lg:mx-0">
              {VELI.map((v) => (
                <li key={v.ad} className="flex items-start gap-4">
                  <span className="grid h-[52px] w-[52px] shrink-0 place-items-center rounded-[17px] text-[#1d2b6f]" style={{ background: v.renk }}><Cizgi d={v.d} boy={30} kalin={2.2} /></span>
                  <span className="leading-snug"><b className="mk-display block text-[clamp(20px,1.6vw,24px)]">{v.ad}</b><span className="text-[clamp(16px,1.25vw,18px)] text-[#d6defc]">{v.yazi}</span></span>
                </li>
              ))}
            </ul>
          </div>
          <figure className="min-w-0">
            <picture>
              <source media="(max-width: 639px)" srcSet="/assets/art/tanitim/veli-dar.webp" />
              <img src="/assets/art/tanitim/veli.webp" alt="Ebeveyn paneli: derslere göre doğru cevap oranı ve haftalık çalışma süresi" loading="lazy" draggable={false} className="w-full rounded-[clamp(20px,2.2vw,32px)] border-[clamp(5px,0.6vw,8px)] border-white bg-white shadow-[0_22px_50px_rgba(5,12,50,0.45)]" />
            </picture>
            <figcaption className="mt-3 text-center text-[16px] text-[#d6defc]">Örnek öğrencinin ebeveyn paneli{ODEME_ACIK && '. Ders ders oranlar Menta Pro’dadır.'}</figcaption>
          </figure>
        </div>
      </section>

      {/* ---------------------------------------------- abonelik paketleri (uygulamadaki sayfanın kendisi) */}
      {paketler && (
        <section id="tn-paketler" aria-label="Abonelik paketleri" className="relative overflow-hidden bg-[#fdf3ee] pb-[clamp(28px,3vw,48px)] pt-[clamp(44px,8vw,120px)]">
          <Dalga d="M0 0h1440v26C1210 84 960 0 700 18S240 92 0 34z" renk="#1d2b6f" className="-top-px" />
          {paketler}
        </section>
      )}

      {/* ---------------------------------------------- sayfa sonu (“Ücretsiz Başla” yalnız en üstte; proje sahibi 2026-12-28) */}
      <section className="relative overflow-hidden bg-[#1d2b6f] px-[clamp(16px,3vw,40px)] pb-[clamp(14px,1.500vw,22px)] pt-[clamp(44px,6vw,84px)] text-white">
        <Dalga d="M0 0h1440v30C1180 96 900 4 640 30S200 100 0 44z" renk={paketler ? '#fdf3ee' : '#1d2b6f'} className="-top-px" />
        <footer className="relative mx-auto flex max-w-[1240px] flex-wrap items-center justify-center gap-x-6 text-[16px] font-bold max-[479px]:pb-2">
          <button onClick={dokun(() => setGizlilik(true))} className="min-h-[44px] underline underline-offset-4">Gizlilik ve KVKK</button>
          <span className="text-[#dbe4ff]">Reklam ve sohbet yok</span>
        </footer>
      </section>

      {ornek && <DersOrnegi ders={ornek} kapat={() => setOrnek(null)} uyeOl={dokun(() => { setOrnek(null); uyeOl() })} derseGit={dokun(() => dersAc(ornek))} />}
      {gizlilik && <Modal onClose={() => setGizlilik(false)} label="Gizlilik ve KVKK"><GizlilikMetni /><button onClick={() => setGizlilik(false)} className="mk-tn-dugme mt-4 min-h-[48px] w-full text-[18px]">Kapat</button></Modal>}
    </div>
  )
}

