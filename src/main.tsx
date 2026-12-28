import { lazy, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
// yazı tipleri paketin içinde: internet yokken de doğru görünür (Türkçe harfler latin-ext içinde)
import '@fontsource/baloo-2/latin-500.css'
import '@fontsource/baloo-2/latin-ext-500.css'
import '@fontsource/baloo-2/latin-600.css'
import '@fontsource/baloo-2/latin-ext-600.css'
import '@fontsource/baloo-2/latin-700.css'
import '@fontsource/baloo-2/latin-ext-700.css'
import '@fontsource/baloo-2/latin-800.css'
import '@fontsource/baloo-2/latin-ext-800.css'
import '@fontsource/nunito/latin-500.css'
import '@fontsource/nunito/latin-ext-500.css'
import '@fontsource/nunito/latin-600.css'
import '@fontsource/nunito/latin-ext-600.css'
import '@fontsource/nunito/latin-700.css'
import '@fontsource/nunito/latin-ext-700.css'
import '@fontsource/nunito/latin-800.css'
import '@fontsource/nunito/latin-ext-800.css'
import '@fontsource/nunito/latin-900.css'
import '@fontsource/nunito/latin-ext-900.css'
import './styles/index.css'
import App from './App'
import { HataSiniri, yuklemeHatasiniDinle } from './components/HataSiniri'
import { GizlilikSayfasi } from './components/Gizlilik'
import { ODEME_ACIK } from './odeme/ayar'
import { loadArtManifest } from './art/artRegistry'

void loadArtManifest()
yuklemeHatasiniDinle()

// tanıtım sayfasındaki deneme penceresi (yalnız sayfanın içindeyken): gerçek oyun ve deney, üye olmadan
const ne = window.parent !== window ? new URLSearchParams(location.search).get('dene') : null
const Satis = import.meta.env.DEV && ODEME_ACIK ? lazy(() => import('./components/SatisBelgeleri').then((m) => ({ default: m.SatisSayfasi }))) : null
// haftalık özet e-postasındaki “Artık istemiyorum” bağlantısı
const iptal = new URLSearchParams(location.search).get('ozet-iptal')
const OzetIptal = lazy(() => import('./screens/VeliAyarlari').then((m) => ({ default: m.OzetIptal })))
const Dene = lazy(() => import('./screens/tanitim/Dene').then((m) => ({ default: m.Dene })))

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HataSiniri>{location.pathname.replace(/\/$/, '') === '/gizlilik' ? <GizlilikSayfasi /> : iptal && /^[0-9a-f-]{36}$/.test(iptal) ? <Suspense fallback={null}><OzetIptal kod={iptal} /></Suspense> : Satis && location.pathname.replace(/\/$/, '') === '/satis' ? <Suspense fallback={null}><Satis /></Suspense> : ne === 'kosu' || ne === 'yuzme' || ne === 'turkce' || ne === 'matematik' || ne === 'fen' || ne === 'hayat' ? <Suspense fallback={null}><Dene ne={ne} /></Suspense> : <App />}</HataSiniri>
  </StrictMode>,
)

// yayın sürümünde: bir kez açıldıktan sonra internetsiz de açılsın (geliştirmede kapalı; telefon uygulaması kabuğunda gerekmez)
if (import.meta.env.PROD && 'serviceWorker' in navigator && location.protocol.startsWith('http') && !('Capacitor' in window)) {
  window.addEventListener('load', () => void navigator.serviceWorker.register('/sw.js').catch(() => {}))
}
