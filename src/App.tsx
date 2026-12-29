import { AnimatePresence, motion, MotionConfig } from 'framer-motion'
import { lazy, Suspense, useEffect, useState } from 'react'
import { bulutVar, oturumuAc } from './bulut/hesap'
import { evEkrani, useGame, type Screen } from './state/store'
import type { SubjectId } from './content/types'
import { WelcomeScreen } from './screens/WelcomeScreen'
import { GirisScreen } from './screens/GirisScreen'
import { baglantiyiAl, bekleyeniEkle } from './odev/gelenBaglanti'
import { AdSecimi } from './components/AdSecimi'
import { cocuklariGetir } from './bulut/kardes'
import { sayaciBaslat } from './olcum/say'
import { haftaBasi } from './plan/plan'
import { ozetYaz } from './plan/haftaOzet'
import { GradeSelectScreen } from './screens/GradeSelectScreen'
import { WorldOverlay } from './screens/WorldScreen'
import { SubjectScreen } from './screens/SubjectScreen'
import { OkumaYazmaScreen } from './screens/OkumaYazmaScreen'
import { HarfScreen } from './screens/HarfScreen'
import { MatYoluScreen, TemaScreen } from './screens/MatYoluScreen'
import { AlanScreen, HayatYoluScreen } from './screens/HayatYoluScreen'
import { KitapAdaScreen, KitapYoluScreen } from './screens/KitapYoluScreen'
import { PanelScreen } from './screens/PanelScreen'
import { KimScreen } from './screens/KimScreen'
import { BadgeToast } from './components/BadgeToast'
import { LETTER_ORDER } from './content/letters'
import { ODEME_ACIK } from './odeme/ayar'
import { erisimIzle, useErisim } from './odeme/erisim'
import { KasifTepkisi } from './components/KasifTepkisi'
import { ScreenTimeGuard } from './components/ScreenTimeGuard'
import { GameHost } from './games/GameHost'
import { LoadingIsland } from './components/LoadingIsland'
import { stopSpeaking } from './audio/speech'
import { useBackgroundArt } from './art/artRegistry'
import { setLearnedIdx } from './content/letters'

// ikincil ekranlar ayrı parçalarda: ilk açılışta indirilmez, ekran ilk açıldığında yüklenir
const OdevScreen = lazy(() => import('./screens/OdevScreen').then((m) => ({ default: m.OdevScreen })))
// ödeme yayına alınana kadar uyarının kodu yayın paketine girmez (docs/ODEME.md)
const PaketUyarisi = ODEME_ACIK ? lazy(() => import('./components/PaketUyarisi').then((m) => ({ default: m.PaketUyarisi }))) : null
const DeneyScreen = lazy(() => import('./lab/DeneyScreen').then((m) => ({ default: m.DeneyScreen })))
const SoruKutusuScreen = lazy(() => import('./kutu/SoruKutusuScreen').then((m) => ({ default: m.SoruKutusuScreen })))
const TaramaScreen = lazy(() => import('./tarama/TaramaScreen').then((m) => ({ default: m.TaramaScreen })))
const ParentScreen = lazy(() => import('./screens/ParentScreen').then((m) => ({ default: m.ParentScreen })))
const YarismaScreen = lazy(() => import('./screens/yarisma/YarismaScreen').then((m) => ({ default: m.YarismaScreen })))
const TreasureScreen = lazy(() => import('./screens/TreasureScreen').then((m) => ({ default: m.TreasureScreen })))
const MolaScreen = lazy(() => import('./screens/MolaScreen').then((m) => ({ default: m.MolaScreen })))
const AvatarScreen = lazy(() => import('./screens/AvatarScreen').then((m) => ({ default: m.AvatarScreen })))
const KitapScreen = lazy(() => import('./screens/KitapEkranlari').then((m) => ({ default: m.KitapScreen })))
const MagazaScreen = lazy(() => import('./screens/KitapEkranlari').then((m) => ({ default: m.MagazaScreen })))
const YoneticiScreen = lazy(() => import('./screens/YoneticiPaneli').then((m) => ({ default: m.YoneticiScreen })))
const WorldScene = lazy(() => import('./world/WorldScene'))
const PaintedWorld = lazy(() => import('./world/PaintedWorld'))

function screenKey(s: Screen) {
  if (s.name === 'subject') return `subject-${s.subject}${s.serbest ? '-serbest' : ''}`
  if (s.name === 'game') return `game-${s.gameId}`
  if (s.name === 'soru-kutusu') return `kutu-${s.test ? 'test' : 'liste'}`
  if (s.name === 'tarama') return `tarama-${s.yol}-${s.ada}-${s.no}`
  if (s.name === 'deney') return `deney-${s.id}`
  if (s.name === 'harf') return `harf-${s.letter}`
  if (s.name === 'tema') return `tema-${s.tema}`
  if (s.name === 'hb-alan') return `hb-alan-${s.alan}`
  if (s.name === 'yol') return `yol-${s.yol}`
  if (s.name === 'ada') return `ada-${s.yol}-${s.ada}`
  if (s.name === 'odev') return `odev-${s.id}`
  if (s.name === 'kitap' || s.name === 'magaza') return `${s.name}-${s.id}`
  if (s.name === 'mola') return `mola-${s.oyun}-${s.rakip ?? ''}`
  return s.name
}

export default function App() {
  const screen = useGame((s) => s.screen)
  const calm = useGame((s) => s.settings.calm)
  const [focus, setFocus] = useState<SubjectId | null>(null)
  const worldArt = useBackgroundArt('world')
  const world3d = useGame((s) => s.settings.world3d)
  const letterIdx = useGame((s) => s.letterIdx)
  // soru üreticileri öğrenilen harfi buradan okur
  // (tam erişim hesabında bütün harfler öğrenilmiş sayılır)
  const tam = useErisim((s) => s.tam)
  setLearnedIdx(ODEME_ACIK && tam ? LETTER_ORDER.length - 1 : (letterIdx ?? 11))
  useEffect(() => erisimIzle(), [])
  const select = (s: SubjectId) => window.dispatchEvent(new CustomEvent('mk-select', { detail: s }))
  const worldVisible = screen.name === 'welcome' || screen.name === 'world'
  const stepIn = ['subject', 'yol', 'matematik-yolu', 'hayat-yolu'].includes(screen.name) && !!useGame.getState().veil

  // ilk açılış: önceki ilerlemeden hak edilmiş rozetleri sessizce ver (eski kayıtlar için)
  useEffect(() => {
    // QR ile gelindiyse (…/?kod=1234) doğrudan yarışmaya katılma ekranı
    baglantiyiAl() // öğretmenin ödevi (#odev=…) ya da öğrencinin sonucu (#rapor=…)
    const kod = new URLSearchParams(location.search).get('kod')
    if (kod && /^\d{4,5}$/.test(kod)) {
      history.replaceState(null, '', location.pathname)
      useGame.getState().go({ name: 'yarisma', kod })
    }
  }, [])
  useEffect(() => {
    useGame.getState().checkBadges(true)
  }, [])
  useEffect(() => {
    sayaciBaslat()
    // veliye giden haftalık özet, her biten etkinlikte yenilenir
    return useGame.subscribe((s, o) => {
      if (s.sessions === o.sessions || s.misafir) return
      const haftaOzet = ozetYaz(s.haftaOzet, s.sessions, haftaBasi(), s.grade)
      if (haftaOzet !== s.haftaOzet) useGame.setState({ haftaOzet })
    })
  }, [])
  // kayıtlı oturum varsa ilerlemeyi buluttan al ve giriş sayfasını atla; şifre yenileme bağlantısıysa yeni şifre sor
  useEffect(() => {
    const sifre = () => useGame.setState({ screen: { name: 'giris', sifre: true }, history: [] })
    let cevrimdisi = false
    // bağlantıyla gelen ödev, hesabın kaydı buluttan geldikten sonra eklenir (girişte oturum, eşitlemeden sonra açılır)
    let hazir = false
    const birak = useGame.subscribe((s, o) => { if (hazir && s.oturum && !o.oturum) bekleyeniEkle() })
    const ac = () => void oturumuAc(sifre).then((d) => {
      cevrimdisi = d === 'cevrimdisi'
      const st = useGame.getState()
      if (d === 'sifre') sifre()
      // kod doğrulandı ama şifre oluşturulmadı: giriş sayfası "Şifreni oluştur" adımını gösterir
      else if (d === 'sifreOlustur') useGame.setState({ oturum: false, screen: { name: 'giris' }, history: [] })
      else if (d === 'gecersiz')
        useGame.setState({ screen: { name: 'giris', bilgi: 'Bu e-posta bağlantısının süresi dolmuş ya da daha önce kullanılmış. Giriş yap; hesabın onaylanmadıysa sana yeni bir kod göndereceğiz.' }, history: [] })
      // bulut açıkken oturum sunucuda bitmişse (süresi dolmuş, başka yerden çıkılmış) yeniden giriş istenir
      else if (d === 'yok' && bulutVar && st.oturum && !st.misafir) useGame.setState({ oturum: false, screen: { name: 'giris' }, history: [] })
      else if (d === 'acik') {
        if (!st.oturum) useGame.setState({ oturum: true })
        const s2 = useGame.getState()
        if (s2.screen.name === 'giris') useGame.setState({ screen: evEkrani(), history: [] })
        // birkaç çocuğun kullandığı hesapta uygulama açılınca kimin oynayacağı sorulur
        void cocuklariGetir().then((l) => {
          const s3 = useGame.getState()
          if (l && l.length > 1 && s3.screen.name === 'panel' && s3.screen.sekme !== 'abonelik' /* ödemeden dönen veli sonucu görsün */ && !s3.history.length) useGame.setState({ screen: { name: 'kim' }, history: [] })
        })
      }
      hazir = true
      bekleyeniEkle()
    })
    ac()
    // sunucuya ulaşılamadıysa oyun bu cihazdaki kayıtla sürer; bağlantı gelince hesap yeniden eşitlenir
    const dene = () => { if (cevrimdisi && !useGame.getState().misafir) { cevrimdisi = false; ac() } }
    window.addEventListener('online', dene)
    const t = setInterval(dene, 60_000)
    return () => { birak(); window.removeEventListener('online', dene); clearInterval(t) }
  }, [])

  useEffect(() => {
    // ekran değişince yarım kalan konuşmayı kes, odak sıfırla
    stopSpeaking()
    if (screen.name !== 'world') setFocus(null)
  }, [screen])

  return (
    <MotionConfig reducedMotion={calm ? 'always' : 'user'}>
      <div className={`relative h-full w-full overflow-hidden ${calm ? 'calm' : ''}`}>
        {/* Kalıcı 3D dünya katmanı: karşılama ve dünya ekranlarında aynı sahne (yeniden yükleme yok) */}
        {worldVisible && (
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(1200px 600px at 78% 8%, #fff7cf 0%, rgba(255,247,207,0) 55%), linear-gradient(180deg, #5ab8f5 0%, #9fdcff 45%, #dff4ff 100%)',
            }}
          >
            <Suspense fallback={<LoadingIsland />}>
              <div className="absolute inset-0" style={{ pointerEvents: screen.name === 'world' ? 'auto' : 'none' }}>
                {worldArt && !world3d ? (
                  <PaintedWorld src={worldArt} focus={focus} showLabels={screen.name === 'world'} onSelect={select} />
                ) : (
                  <WorldScene focus={focus} showLabels={screen.name === 'world'} onSelect={select} />
                )}
              </div>
            </Suspense>
          </div>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={screenKey(screen)}
            className="absolute inset-0"
            // binadan giriş: ders dünyası ışığın içinden, içeri adım atmış gibi hafif büyükten yerine oturur
            initial={stepIn ? { opacity: 1, scale: 1.02 } : { opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={stepIn ? { duration: 0.8, ease: [0.16, 1, 0.3, 1] } : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{ pointerEvents: 'none' }}
          >
            {/* dünya ekranında katman tıklamaları 3D sahneye geçirir; etkileşimli öğeler kendileri 'auto' alır */}
            <div className="absolute inset-0" style={{ pointerEvents: screen.name === 'world' ? 'none' : 'auto' }} data-screen={screen.name}>
              <Suspense fallback={<LoadingIsland />}>
              {screen.name === 'welcome' && <WelcomeScreen />}
              {screen.name === 'giris' && <GirisScreen />}
              {screen.name === 'odev' && <OdevScreen id={screen.id} />}
              {screen.name === 'grade' && <GradeSelectScreen />}
              {screen.name === 'panel' && <PanelScreen sekme={screen.sekme} />}
              {screen.name === 'world' && <WorldOverlay focus={focus} setFocus={setFocus} />}
              {screen.name === 'subject' && <SubjectScreen subject={screen.subject} serbest={screen.serbest} />}
              {screen.name === 'game' && <GameHost gameId={screen.gameId} />}
              {screen.name === 'deney' && <DeneyScreen id={screen.id} />}
              {screen.name === 'soru-kutusu' && <SoruKutusuScreen test={screen.test} ders={screen.ders} />}
              {screen.name === 'tarama' && <TaramaScreen yolId={screen.yol} adaId={screen.ada} no={screen.no} />}
              {screen.name === 'avatar' && <AvatarScreen />}
              {screen.name === 'parent' && <ParentScreen />}
              {screen.name === 'kim' && <KimScreen />}
              {screen.name === 'okuma-yazma' && <OkumaYazmaScreen />}
              {screen.name === 'harf' && <HarfScreen letter={screen.letter} />}
              {screen.name === 'matematik-yolu' && <MatYoluScreen />}
              {screen.name === 'tema' && <TemaScreen temaId={screen.tema} />}
              {screen.name === 'hayat-yolu' && <HayatYoluScreen />}
              {screen.name === 'hb-alan' && <AlanScreen alanId={screen.alan} />}
              {screen.name === 'yarisma' && <YarismaScreen kod={screen.kod} arkadas={screen.arkadas} />}
              {screen.name === 'yol' && <KitapYoluScreen yolId={screen.yol} />}
              {screen.name === 'ada' && <KitapAdaScreen yolId={screen.yol} adaId={screen.ada} />}
              {screen.name === 'hazine' && <TreasureScreen initialTab={screen.tab} />}
              {screen.name === 'mola' && <MolaScreen oyun={screen.oyun} rakip={screen.rakip} />}
              {screen.name === 'kitap' && <KitapScreen id={screen.id} />}
              {screen.name === 'magaza' && <MagazaScreen id={screen.id} />}
              {screen.name === 'yonetici' && <YoneticiScreen />}
              </Suspense>
            </div>
          </motion.div>
        </AnimatePresence>
        {/* her ekranın üstünde: yeni rozet kutlaması ve ekran süresi koruyucusu */}
        <Veil />
        <BadgeToast />
        {PaketUyarisi && <Suspense fallback={null}><PaketUyarisi /></Suspense>}
        <KasifTepkisi />
        <Bildirim />
        <AdSecimi />
        <ScreenTimeGuard />
      </div>
    </MotionConfig>
  )
}

/** Binaya giriş perdesi: dünya ekranı kapanır kapanmaz içerinin görüntüsü ekranı kaplar (boş kare olmaz), ders dünyası açılınca söner */
function Veil() {
  const veil = useGame((s) => s.veil)
  const setVeil = useGame((s) => s.setVeil)
  const leaving = useGame((s) => s.screen.name !== 'world')
  return (
    <AnimatePresence>
      {veil && leaving && (
        <motion.div
          key="veil"
          className="pointer-events-none fixed inset-0 z-[60]"
          style={{ background: veil }}
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ delay: 0.35, duration: 0.8, ease: 'easeOut' }}
          onAnimationComplete={() => setVeil(null)}
        />
      )}
    </AnimatePresence>
  )
}

/** bağlantıyla gelen ödev/sonuç bildirimi: üstte kısa süre görünür, dokununca kapanır */
function Bildirim() {
  const m = useGame((s) => s.bildirim)
  const bildir = useGame((s) => s.bildir)
  useEffect(() => {
    if (!m) return
    const t = setTimeout(() => bildir(null), 9000)
    return () => clearTimeout(t)
  }, [m, bildir])
  if (!m) return null
  return (
    <button onClick={() => bildir(null)} role="status" className="mk-display fixed left-1/2 top-3 z-[70] w-[min(560px,94vw)] -translate-x-1/2 rounded-[22px] border-2 border-[#22a845] bg-white px-4 py-3 text-left text-[clamp(14px,1.7vw,17px)] leading-snug text-[#1b2559] shadow-[0_14px_34px_rgba(40,25,110,0.28)]">
      <span className="mr-2 inline-grid h-7 w-7 place-items-center rounded-full bg-[#22a845] text-[15px] text-white">✓</span>
      {m}
    </button>
  )
}
