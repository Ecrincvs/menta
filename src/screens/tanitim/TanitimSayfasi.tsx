/**
 * TANITIM SAYFASI — üye olmadan ya da giriş yapmadan görünen sayfa (referans docs/reference/tanitim-referans-2.png, proje sahibi 2026-12-27;
 * öncekinin yedeği menta-yedek/tanitim-2026-12-27). Yazılar ince: başlık Baloo 2 600, gövde Nunito 500 (index.css → .mk-tn).
 * Huni sırası: videolu karşılama → neler var → ders şeridi (dokununca örnek soru penceresi açılır, DersOrnegi.tsx; örneği henüz olmayan derste sınıf seçilir, o dersin yolu açılır) → üye olmadan dene (gerçek koşu oyunu ve deney) → veliler için (lacivert) → abonelik paketleri (yalnız ödeme açıkken; “Nasıl Çalışır?” kaldırıldı, proje sahibi 2026-12-27) → ücretsiz üyelik.
 * Yalnız doğru bilgi yazılır: uydurma öğrenci sayısı, yorum, geri sayım yok. Videolar VideoYeri.tsx'te takılır.
 */
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { CanliSahne } from '../../components/CanliSahne'
import { GizlilikMetni } from '../../components/Gizlilik'
import { Logo } from '../../components/Logo'
import { Modal } from '../../components/SettingsDialog'
import { sfx } from '../../audio/sfx'
import { ODEME_ACIK } from '../../odeme/ayar'
import type { SubjectId } from '../../content/types'
import type { MenuHedef } from '../UyelikSayfasi'
import { DersOrnegi, ORNEKLER } from './DersOrnegi'
import { DeneCerceve } from './DeneCerceve'
import { DersSimgesi, KitapResmi, KumandaResmi, PlanResmi, TestResmi3, TiklaOku } from './cizimler'
import { Oynat, VideoYeri } from './VideoYeri'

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
  { id: 'oyun', ad: 'Eğitici Oyunlar', yazi: 'Koş, doğru kapıdan geç' },
  { id: 'ders', ad: 'Dersler', yazi: 'Ada ada ilerle, konuyu bitir' },
  { id: 'lab', ad: 'Menta Lab', yazi: 'Yüzer mi, batar mı? Dene' },
  { id: 'test', ad: 'Testler', yazi: 'Konuyu öğrendin mi, gör' },
  { id: 'plan', ad: 'Çalışma Planı', yazi: 'Zorlandığın konudan başla' },
]
const MENU: [string, Sekme | null][] = [['Keşfet', null], ['Dersler', 'ders'], ['Oyunlar', 'oyun'], ['Menta Lab', 'lab'], ['Testler', 'test']]
/** “Neler Var?” kartları: dokununca aşağıdaki deneme alanında o bölüm açılır */
const KARTLAR: { id: Sekme; ad: string; yazi: string; resim: ReactNode; zemin: string }[] = [
  { id: 'ders', ad: 'İnteraktif Dersler', yazi: 'Türkçe, Matematik, Fen ve Hayat Bilgisi, sınıfına göre.', resim: <KitapResmi />, zemin: '#ffb27d' },
  { id: 'oyun', ad: 'Eğitici Oyunlar', yazi: 'Zıpla, yarış, labirentten çık; soruları oynarken çöz.', resim: <KumandaResmi />, zemin: '#bda3ff' },
  { id: 'plan', ad: 'Kişisel Çalışma Planı', yazi: 'Zorlandığın konulardan başlayan haftalık plan.', resim: <PlanResmi />, zemin: '#86dba0' },
  { id: 'test', ad: 'Testler ve Raporlar', yazi: 'Yanlış yaptığın soruyu öğrenene kadar yeniden çöz.', resim: <TestResmi3 />, zemin: '#8ec2ff' },
]
/** ders şeridi: yalnız uygulamada olan dersler (İngilizce ve Almanca kaldırıldı, proje sahibi 2026-12-27) */
const DERSLER: { ad: string; renk: string; ders: SubjectId; simge: ReactNode }[] = [
  { ad: 'Türkçe', renk: '#d5262b', ders: 'turkce', simge: <DersSimgesi d="turkce" /> },
  { ad: 'Matematik', renk: '#1f7fe0', ders: 'matematik', simge: <DersSimgesi d="matematik" /> },
  { ad: 'Fen Bilimleri', renk: '#6a2fc0', ders: 'fen', simge: <DersSimgesi d="fen" /> },
  { ad: 'Hayat Bilgisi', renk: '#3f9424', ders: 'hayat', simge: <DersSimgesi d="hayat" /> },
]

const VELI: { ad: string; yazi: string; d: string; renk: string }[] = [
  { ad: 'Hangi derste zorlandığını gör', yazi: 'Derslere göre doğru cevap oranı ve haftalık çalışma süresi panelinde.', d: 'M4 20h16M6.5 16v-4M12 16V6M17.5 16V9', renk: '#ffb27d' },
  { ad: 'Ekran süresini sen belirle', yazi: 'Günlük sınır koy, mola hatırlatıcısını aç.', d: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM12 7.5V12l3 2', renk: '#86dba0' },
  { ad: 'Reklam yok, sohbet yok', yazi: 'Ebeveyn paneli yalnız senin veli şifrenle açılır.', d: 'M12 3l7.5 2.8v5.7c0 4.5-3 7.7-7.5 9.5-4.5-1.8-7.5-5-7.5-9.5V5.8zM8.7 12l2.4 2.4 4.3-4.6', renk: '#8ec2ff' },
]

const Dalga = ({ d, renk, className = '' }: { d: string; renk: string; className?: string }) => (
  <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className={`pointer-events-none absolute inset-x-0 h-[clamp(40px,8vw,120px)] w-full ${className}`} aria-hidden><path d={d} fill={renk} /></svg>
)
/** henüz hazırlanan bölüm: dürüstçe söylenir, yanında bugün yapılabilecek şey durur */
const Hazirlaniyor = ({ baslik, yazi, dugme, ac, resim }: { baslik: string; yazi: string; dugme: string; ac: () => void; resim: ReactNode }) => (
  <div className="absolute inset-0 overflow-hidden bg-[#d9f0ea]">
    <div className="absolute inset-y-0 left-1/2 w-full max-w-[860px] -translate-x-1/2">{resim}</div>
    <div className="absolute inset-0 grid place-items-center p-4">
      <div className="max-w-[min(440px,100%)] rounded-[24px] sm:max-w-[340px] bg-white/95 px-6 py-5 text-center">
        <h3 className="mk-display text-[clamp(21px,2vw,28px)] leading-tight">{baslik}</h3>
        <p className="mt-1 text-[clamp(16px,1.3vw,18px)] text-[#44527f]">{yazi}</p>
        <button onClick={ac} className="mk-tn-dugme mt-3 min-h-[48px] px-6 text-[17px]">{dugme}</button>
      </div>
    </div>
  </div>
)
const Goruntu = ({ src, alt, dugme, ac, sol = false }: { /** dar ekranda sol kenar kesilmesin */ sol?: boolean; src: string; alt: string; dugme: string; ac: () => void }) => (
  <div className="absolute inset-0 bg-[#e8f1ff]">
    <img src={src} alt={alt} draggable={false} className={`h-full w-full object-cover ${sol ? 'object-left-top' : 'object-top'}`} />
    <button onClick={ac} className="mk-tn-dugme absolute bottom-[4%] left-1/2 min-h-[48px] -translate-x-1/2 whitespace-nowrap px-6 text-[17px]">{dugme}</button>
  </div>
)

export function TanitimSayfasi({ girisYap, uyeOl, git, dersAc, paketler, kapali }: { girisYap: () => void; uyeOl: () => void; /** hesapsız gezinti */ git: (h: MenuHedef) => void; /** hesapsız: sınıf seçilir, o dersin yolu açılır */ dersAc: (d: SubjectId) => void; /** abonelik sayfası, yalnız ödeme açıkken (kapalıyken bölüm hiç görünmez) */ paketler?: ReactNode; /** önünde giriş penceresi açık */ kapali: boolean }) {
  const kok = useRef<HTMLDivElement>(null)
  const vitrin = useRef<HTMLElement>(null)
  const ilk = useRef<HTMLElement>(null)
  const son = useRef<HTMLElement>(null)
  const [sekme, setSekme] = useState<Sekme>('oyun')
  const cerceve = useRef<HTMLDivElement>(null)
  /** tanıtım videosu istendi: video varsa başlar, yoksa hazırlandığı söylenir */
  const [izle, setIzle] = useState(0)
  const [gizlilik, setGizlilik] = useState(false)
  const [ornek, setOrnek] = useState<SubjectId | null>(null)
  /** telefonda alttaki “Ücretsiz Başla”: karşılama geçilince çıkar, oyun penceresini ve paketleri örtmez, sondaki çağrı görününce çekilir */
  const [cubuk, setCubuk] = useState(false)
  useEffect(() => {
    const gorunen = new Set<Element>([ilk.current!])
    const g = new IntersectionObserver((l) => { l.forEach((x) => (x.isIntersecting ? gorunen.add(x.target) : gorunen.delete(x.target))); setCubuk(gorunen.size === 0) }, { root: kok.current, rootMargin: '-90px 0px 0px 0px' })
    ;[ilk.current!, document.getElementById('tn-sahne'), document.getElementById('tn-paketler'), son.current].forEach((e) => e && g.observe(e))
    return () => g.disconnect()
  }, [])
  const dokun = (f: () => void) => () => { sfx('tap'); f() }
  const kay = (e: HTMLElement | null) => e?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
  /** başlık atlanır: bölümler ve sahne (telefonda yalnız sahne) ekranı doldurur */
  // öbür bölümlerin resimleri önceden yüklenir: sekmeye basınca boş görünmesin
  useEffect(() => {
    const t = setTimeout(() => ['ders', 'plan'].forEach((x) => { new Image().src = `/assets/art/tanitim/${x}.webp` }), 2500)
    return () => clearTimeout(t)
  }, [])
  const sahneYeri = () => (innerHeight < 520 || innerWidth < 640 ? document.getElementById('tn-sahne') : document.getElementById('tn-alan'))
  const goster = (s: Sekme | null) => dokun(() => {
    if (!s) return void kok.current?.scrollTo({ top: 0, behavior: 'smooth' })
    setSekme(s)
    kay(sahneYeri())
  })
  const videoIzle = dokun(() => { setIzle((n) => n + 1); cerceve.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }) })

  return (
    <div ref={kok} inert={kapali} aria-hidden={kapali || undefined} className="mk-tn absolute inset-0 overflow-y-auto overflow-x-hidden bg-[#fffaf6] text-[#16265c]">
      {/* ---------------------------------------------- üst menü */}
      <header className="sticky top-0 z-30 bg-[#fffaf6] shadow-[0_1px_0_rgba(22,38,92,0.08)]">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-2 px-[clamp(12px,3vw,40px)] py-2.5">
          <button onClick={goster(null)} aria-label="MentaDers, sayfanın başı" className="flex min-h-[44px] items-center text-[clamp(18px,2.1vw,30px)]"><Logo size="ham" /></button>
          <nav aria-label="Ana menü" className="hidden items-center gap-1 text-[17px] font-semibold lg:flex">
            {MENU.map(([ad, s]) => (
              <button key={ad} onClick={goster(s)} className={`min-h-[44px] rounded-full px-[clamp(10px,1.3vw,20px)] transition-colors hover:bg-[#ffe9d8] ${s ? '' : 'bg-[#ffe3cd] text-[#b34a05]'}`}>{ad}</button>
            ))}
          </nav>
          <div className="flex shrink-0 items-center gap-2 text-[clamp(15px,1.2vw,17px)]">
            <button onClick={dokun(girisYap)} className="mk-tn-cizgi min-h-[46px] px-[clamp(12px,1.5vw,22px)]">Giriş Yap</button>
            <button onClick={dokun(uyeOl)} className="mk-tn-dugme hidden min-h-[46px] px-[clamp(12px,1.6vw,24px)] min-[480px]:block">Ücretsiz Başla</button>
          </div>
        </div>
      </header>

      {/* ---------------------------------------------- karşılama */}
      <section ref={ilk} className="relative overflow-hidden bg-[#fff6f0]">
        {/* dar ekranda leke yazının değil videonun arkasında */}
        <span aria-hidden className="absolute -right-[22%] bottom-[5%] h-[42%] w-[85%] -rotate-12 rounded-[50%] bg-[linear-gradient(45deg,#e9e2ff,#c9bbfc)] lg:hidden ks:hidden" />
        <svg viewBox="0 0 1440 440" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
          <defs><linearGradient id="tn-lila" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#e9e2ff" /><stop offset="1" stopColor="#bfaefb" /></linearGradient><linearGradient id="tn-seftali" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ffe6d3" /><stop offset="1" stopColor="#fff6f0" /></linearGradient></defs>
          <path d="M0 76C130 6 330 30 470 130S560 400 330 440H0z" fill="url(#tn-seftali)" className="hidden lg:block ks:block" />
          <path d="M860 0h580v30c-22 110-90 190-210 240-190 80-420-20-560 0-90 12-120-50-84-116C640 60 740 70 860 0z" fill="url(#tn-lila)" className="hidden lg:block ks:block" />
        </svg>
        <Dalga d="M0 78C200 20 420 22 720 52s520 30 720-14v82H0z" renk="#fffdfc" className="-bottom-px" />
        <div className="relative mx-auto grid max-w-[min(1240px,100%-2*clamp(16px,6vw,96px))] items-center gap-[clamp(20px,4vw,72px)] pb-[clamp(38px,2.4vw,44px)] pt-[clamp(18px,1.6vw,32px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.22fr)] ks:grid-cols-2 ks:max-w-[calc(100%-40px)] ks:gap-5 ks:pt-3">
          <div className="text-center lg:text-left ks:text-left">
            <p className="inline-block rounded-full bg-[#ffdfc6] px-5 py-1.5 text-[clamp(16px,1.2vw,18px)] font-bold leading-snug">1–4. sınıflar için</p>
            <h1 className="mk-display mt-3 text-[clamp(33px,3.5vw,54px)] leading-[1.1] [text-wrap:balance] ks:mt-2 ks:text-[28px]"><span className="lg:block">Dersleri Oyunlarla </span><span className="lg:block">Keşfet, Öğrenirken </span><span className="text-[#ea6410]">Eğlen!</span></h1>
            <p className="mx-auto mt-2.5 max-w-[30em] text-[clamp(17px,1.4vw,21px)] leading-snug text-[#33406f] [text-wrap:pretty] lg:mx-0">MentaDers, ilkokul öğrencileri için MEB programına uygun interaktif dersler, eğitici oyunlar ve akıllı çalışma araçları sunar.</p>
            <div className="mt-5 flex flex-wrap justify-center gap-3 text-[clamp(17px,1.3vw,20px)] lg:justify-start ks:mt-3 ks:justify-start">
              <button onClick={dokun(uyeOl)} className="mk-tn-dugme min-h-[52px] px-8">Ücretsiz Başla</button>
              <button onClick={videoIzle} className="mk-tn-cizgi flex min-h-[52px] items-center gap-2 px-5"><Cizgi d={D.izle} />Tanıtım Videosunu İzle</button>
            </div>
          </div>
          <div ref={cerceve} className="relative aspect-[16/9] w-full overflow-hidden rounded-[clamp(22px,2.4vw,36px)] border-[clamp(6px,0.7vw,10px)] border-white bg-[#cfe5fd] shadow-[0_16px_40px_rgba(80,60,150,0.2)]">
            <VideoYeri hangi="tanitim" ad="MentaDers tanıtım" basla={izle}>
              {/* sahnenin 940 birimlik bölümü: tilki solda, şato sağda, ortası oynat düğmesine boş */}
              <CanliSahne yedek="/assets/art/giris/mavi/arka.webp" style={{ left: '-31.9%', bottom: '-34.5%', width: '177.9%', aspectRatio: '1672 / 941' }} />
              {/* sahnenin altındaki beyaz dalga yerine çimen */}
              <svg viewBox="0 0 800 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-[19%] w-full" aria-hidden><defs><linearGradient id="tn-cimen" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#a9c94a" /><stop offset="1" stopColor="#5f9a35" /></linearGradient></defs><path d="M0 90C170 97 330 98 450 72S680 6 800 16v84H0z" fill="url(#tn-cimen)" /></svg>
              {izle ? (
                <div className="absolute inset-0 grid place-items-center bg-[#16265c]/40 p-3">
                  <div role="status" className="max-w-[360px] rounded-[24px] bg-white px-6 py-4 text-center">
                    <p className="mk-display text-[clamp(20px,1.7vw,25px)] leading-tight">Tanıtım videosu hazırlanıyor</p>
                    <p className="mt-1 text-[16px] leading-snug text-[#33406f]">Bu sırada üye olmadan koşu oyununu oynayabilirsin.</p>
                    <button onClick={goster('oyun')} className="mk-tn-dugme mt-3 min-h-[46px] px-6 text-[17px]">Oyunu Oyna</button>
                  </div>
                </div>
              ) : <button onClick={videoIzle} aria-label="Tanıtım videosunu oynat" className="group absolute inset-0 grid place-items-center"><Oynat /></button>}
            </VideoYeri>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------- neler var */}
      <section aria-labelledby="tn-neler" className="bg-[#fffdfc] px-[clamp(16px,6vw,96px)] pb-[clamp(14px,0.9vw,22px)] pt-0.5 ks:px-5">
        <div className="mx-auto grid max-w-[1240px] items-center gap-[clamp(14px,1.6vw,26px)] pc:grid-cols-[minmax(0,0.92fr)_minmax(0,4fr)]">
          <div className="text-center pc:text-left">
            <h2 id="tn-neler" className="mk-display text-[clamp(28px,2.3vw,38px)] leading-[1.1]">MentaDers’te <span className="pc:block">Neler Var?</span></h2>
            <p className="mx-auto mt-1.5 max-w-[32em] [text-wrap:balance] text-[clamp(16px,1.2vw,18px)] leading-snug text-[#33406f]">Öğrenmeyi eğlenceli ve kalıcı hâle getiren içerikler.</p>
          </div>
          <div className="grid gap-[clamp(10px,1.2vw,18px)] sm:grid-cols-2 pc:grid-cols-4">
            {KARTLAR.map((k) => (
              <button key={k.id} onClick={goster(k.id)} style={{ background: k.zemin }} className="mk-tn-kart flex items-center gap-4 rounded-[26px] px-4 py-3.5 text-left pc:flex-col pc:justify-start pc:gap-2 pc:p-2.5 pc:pb-3.5 pc:text-center">
                <span className="flex h-[84px] w-[112px] shrink-0 items-center justify-center rounded-[20px] bg-white/75 p-2 pc:h-[clamp(76px,6.4vw,100px)] pc:w-full">{k.resim}</span>
                <span className="min-w-0"><b className="mk-display block text-[clamp(19px,1.35vw,22px)] leading-tight">{k.ad}</b><span className="mt-0.5 block text-[clamp(16px,1.12vw,17px)] leading-snug text-[#16265c] [text-wrap:balance]">{k.yazi}</span></span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------- ders şeridi */}
      <section aria-labelledby="tn-dersler" className="relative overflow-hidden bg-[linear-gradient(180deg,#ffc48f,#ffa55c)] px-[clamp(16px,6vw,96px)] pb-[clamp(20px,2vw,32px)] pt-[clamp(32px,2.6vw,48px)] ks:px-5">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="absolute inset-x-0 -top-px h-[clamp(20px,2.4vw,38px)] w-full" aria-hidden><path d="M0 0h1440v24C1240 62 1040 46 800 38S260-6 0 46z" fill="#fffdfc" /></svg>
        <img src="/assets/art/giris/katman/bitki-sol.webp" alt="" className="absolute bottom-0 left-0 hidden w-[clamp(64px,5.6vw,104px)] pc:block" />
        <img src="/assets/art/giris/katman/bitki-sag.webp" alt="" className="absolute bottom-0 right-0 hidden w-[clamp(64px,5.6vw,104px)] pc:block" />
        <div className="relative mx-auto grid max-w-[1240px] items-center gap-[clamp(14px,2vw,32px)] pc:grid-cols-[auto_minmax(0,1fr)]">
          <div className="flex items-center justify-center gap-4 pc:justify-start">
            <span className="h-[clamp(54px,4.6vw,72px)] shrink-0"><TiklaOku /></span>
            <div><h2 id="tn-dersler" className="mk-display text-[clamp(22px,1.7vw,28px)] leading-[1.12]">Derslerden <span className="pc:block">İstediğine Tıkla!</span></h2><p className="mt-1 max-w-[16em] text-[16px] leading-snug text-[#33406f] ">Üye olmadan etkinliklere bak.</p></div>
          </div>
          <ul className="grid grid-cols-2 gap-y-1 rounded-[32px] bg-[#fffdfc] p-2 sm:grid-cols-4">
            {DERSLER.map((d, i) => {
              const ic = <><span style={{ color: d.renk }}>{d.simge}</span><span className="mk-display text-[clamp(16px,1.2vw,19px)] leading-tight">{d.ad}</span></>
              const sinif = 'flex h-full min-h-[84px] w-full flex-col items-center justify-center gap-1 rounded-[24px] px-1 text-center'
              return <li key={d.ad} className={`min-w-0 ${i ? 'sm:border-l' : ''} border-[#f3d3bd]`}><button onClick={dokun(() => (ORNEKLER[d.ders] ? setOrnek(d.ders) : dersAc(d.ders)))} aria-label={`${d.ad} dersini aç`} className={`${sinif} transition-colors hover:bg-[#fff0e4]`}>{ic}</button></li>
            })}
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
              <div id="tn-sahne" role="tabpanel" aria-labelledby={`tn-t-${sekme}`} className={`relative scroll-mt-[74px] ${sekme === 'oyun' || sekme === 'lab' ? 'h-[clamp(440px,calc(100svh-92px),760px)] sm:h-[clamp(440px,calc(100svh-178px),940px)]' : 'aspect-[6/5] sm:aspect-[3/2] lg:aspect-auto lg:h-[clamp(440px,calc(100svh-178px),940px)]'} w-full overflow-hidden rounded-[clamp(22px,2.2vw,32px)] border-[clamp(5px,0.6vw,8px)] border-white bg-white shadow-[0_14px_36px_rgba(40,70,140,0.16)] ks:!aspect-auto ks:!h-[calc(100dvh-84px)]`}>
                {sekme === 'oyun' && <DeneCerceve key="oyun" ne="kosu" ad="Kaşif Koşusu" zemin="/assets/art/backgrounds/bg-forest.webp" bitti="Koşuyu tamamladın!" uyeOl={dokun(uyeOl)} diger={{ ad: 'Diğer Oyunlar', ac: dokun(() => git('oyunlar')) }} />}
                {sekme === 'ders' && <VideoYeri hangi="ders" ad="Örnek ders"><Goruntu src="/assets/art/tanitim/ders.webp" alt="3. sınıf Matematik Yolu: konular ada ada sıralanır" dugme="Derslere Göz At" ac={dokun(() => git('dersler'))} /></VideoYeri>}
                {sekme === 'lab' && <DeneCerceve key="lab" ne="yuzme" ad="Yüzme ve batma deneyi" zemin="/assets/art/lab/02/oda.webp" bitti="Deneyi tamamladın!" uyeOl={dokun(uyeOl)} diger={{ ad: 'Diğer Deneyler', ac: dokun(() => git('lab')) }} />}
                {sekme === 'test' && <Hazirlaniyor baslik="Konu testleri hazırlanıyor" yazi="Bu sırada koşu oyununu oynayabilirsin." dugme="Oyunu Oyna" ac={dokun(() => setSekme('oyun'))} resim={<TestResmi />} />}
                {sekme === 'plan' && <Goruntu sol src="/assets/art/tanitim/plan.webp" alt="Örnek öğrencinin haftalık çalışma planı: her gün 15 dakikalık bir konu" dugme="Planını Oluştur" ac={dokun(uyeOl)} />}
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
            <div className="mt-6 text-center lg:text-left"><button onClick={dokun(uyeOl)} className="mk-tn-dugme min-h-[54px] px-8 text-[clamp(18px,1.4vw,20px)]">Ücretsiz Hesap Aç</button></div>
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

      {/* ---------------------------------------------- son çağrı */}
      <section ref={son} className="relative overflow-hidden bg-[#1d2b6f] px-[clamp(16px,3vw,40px)] pb-[clamp(16px,2vw,28px)] pt-[clamp(56px,6.5vw,96px)] text-white">
        <Dalga d="M0 0h1440v30C1180 96 900 4 640 30S200 100 0 44z" renk={paketler ? '#fdf3ee' : '#1d2b6f'} className="-top-px" />
        <div className="relative mx-auto grid max-w-[1240px] items-center gap-[clamp(14px,3vw,44px)] sm:grid-cols-[auto_minmax(0,1fr)]">
          <img src="/assets/art/characters/findik-cheer.webp" alt="" draggable={false} className="mx-auto h-[clamp(150px,23vw,330px)] w-auto" />
          <div className="min-w-0 text-center sm:text-left">
            <h2 className="mk-display text-[clamp(28px,3.1vw,46px)] leading-[1.1] [text-wrap:balance]">İlk etkinliğine bugün başla</h2>
            <p className="mt-2 text-[clamp(17px,1.5vw,21px)] text-[#dbe4ff]">Ücretsiz üye ol, çocuğunun sınıfını seç, ilk derse geç.</p>
            <div className="mt-5 flex flex-wrap justify-center gap-3 text-[clamp(18px,1.4vw,20px)] sm:justify-start">
              <button onClick={dokun(uyeOl)} className="mk-tn-dugme min-h-[56px] px-9">Ücretsiz Başla</button>
            </div>
          </div>
        </div>
        <footer className="relative mx-auto mt-6 flex max-w-[1240px] flex-wrap items-center justify-center gap-x-6 text-[16px] font-bold max-[479px]:pb-2">
          <button onClick={dokun(() => setGizlilik(true))} className="min-h-[44px] underline underline-offset-4">Gizlilik ve KVKK</button>
          <span className="text-[#dbe4ff]">Reklam ve sohbet yok</span>
        </footer>
      </section>

      {cubuk && (
        <div className="mk-tn-cubuk fixed inset-x-0 bottom-0 z-30 bg-white/95 p-3 pb-[max(12px,env(safe-area-inset-bottom))] shadow-[0_-6px_20px_rgba(40,70,140,0.14)] min-[480px]:hidden">
          <button onClick={dokun(uyeOl)} className="mk-tn-dugme min-h-[52px] w-full text-[19px]">Ücretsiz Başla</button>
        </div>
      )}
      {ornek && <DersOrnegi ders={ornek} kapat={() => setOrnek(null)} uyeOl={dokun(() => { setOrnek(null); uyeOl() })} derseGit={dokun(() => dersAc(ornek))} />}
      {gizlilik && <Modal onClose={() => setGizlilik(false)} label="Gizlilik ve KVKK"><GizlilikMetni /><button onClick={() => setGizlilik(false)} className="mk-tn-dugme mt-4 min-h-[48px] w-full text-[18px]">Kapat</button></Modal>}
    </div>
  )
}

/** konu testi çizimi: kâğıt, işaretler, kalem */
const TestResmi = () => (
  <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" className="h-full w-full bg-[#d9f0ea]" aria-hidden>
    <g transform="rotate(5 160 90)"><rect x="98" y="16" width="124" height="150" rx="12" fill="#fff" />
      {[44, 76, 108, 140].map((y, i) => <g key={y} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="6"><path d={`M114 ${y}l7 7 12-13`} stroke="#4c8fe0" /><path d={`M150 ${y}h${[54, 42, 54, 36][i]}`} stroke="#cdd8ee" /></g>)}</g>
    <g transform="rotate(24 236 100)"><rect x="228" y="46" width="17" height="86" rx="4" fill="#f4772a" /><path d="M228 132h17l-8.5 20z" fill="#ffe0b8" /><rect x="228" y="40" width="17" height="13" rx="5" fill="#f3a6b4" /></g>
  </svg>
)
