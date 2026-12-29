/** Ücretsiz paketin dışındaki etkinliğe dokununca: Menta Plus / Menta Pro uyarısı */
import { AnimatePresence } from 'framer-motion'
import { useErisim } from '../odeme/erisim'
import { UCRETSIZ_ETKINLIK } from '../odeme/kural'
import { useGame } from '../state/store'
import { Mascot } from '../characters/Mascot'
import { Modal, PanelDugme } from './SettingsDialog'

/** Abonelik sayfasını açar; telefonda paketler alt alta olduğu için Menta Plus kartına kaydırır */
function plusaGit(kalan = 25) {
  const kart = document.getElementById('paket-plus')
  if (!kart) return void (kalan > 0 && setTimeout(() => plusaGit(kalan - 1), 120))
  if (window.innerWidth < 768) setTimeout(() => kart.scrollIntoView({ block: 'start', behavior: 'smooth' }), 250)
}

export function PaketUyarisi() {
  const uyari = useErisim((s) => s.uyari)
  const go = useGame((s) => s.go)
  const kapat = () => useErisim.setState({ uyari: null })
  return (
    <AnimatePresence>
      {uyari && (
        <Modal onClose={kapat} label={uyari !== 'baglanti' ? 'Menta Plus gerekli' : 'Paket okunamadı'}>
          <div className="flex flex-col items-center gap-3 text-center text-[#1b2559]">
            <span className="[@media(max-height:480px)]:hidden"><Mascot pose="think" size={120} /></span>
            {uyari !== 'baglanti' ? (
              <>
                <h2 className="mk-title text-[clamp(22px,5.6vw,28px)] leading-tight">{uyari === 'tarama' ? 'Bu test' : uyari === 'kutu' ? 'Soru Kutusu testi' : uyari === 'deney' ? 'Bu deney' : 'Bu etkinlik'} Menta Plus ve Menta Pro’da!</h2>
                <p className="text-[16px] font-bold leading-snug">
                  {uyari === 'tarama' ? 'Her ünitenin 1. testi ücretsiz.' : uyari === 'kutu' ? 'Yanlış yaptığın sorular kutunda birikmeye devam eder.' : uyari === 'deney' ? `Her sınıfın ilk ${UCRETSIZ_ETKINLIK} deneyi ücretsiz.` : `Her konunun ilk ${UCRETSIZ_ETKINLIK} etkinliği ücretsiz.`} {uyari === 'kutu' ? 'Benzerlerini çözmek için' : 'Devamını açmak için'} <b>Menta Plus</b> ya da <b>Menta Pro</b>’ya geçmek gerekir. Paketlere bir büyüğünle birlikte bak.
                </p>
                <div className="grid w-full gap-2.5 sm:grid-cols-2">
                  <PanelDugme tur="ana" onClick={() => { kapat(); go({ name: 'panel', sekme: 'abonelik' }); plusaGit() }}>{uyari === 'deney' ? 'Menta Plus’a Geç' : 'Paketleri gör'}</PanelDugme>
                  <PanelDugme onClick={kapat}>Şimdi değil</PanelDugme>
                </div>
              </>
            ) : (
              <>
                <h2 className="mk-title text-[clamp(22px,5.6vw,28px)] leading-tight">Paketin şu an okunamadı</h2>
                <p className="text-[16px] font-bold leading-snug">İnternet bağlantını kontrol edip yeniden dene.</p>
                <PanelDugme tur="ana" onClick={kapat}>Tamam</PanelDugme>
              </>
            )}
          </div>
        </Modal>
      )}
    </AnimatePresence>
  )
}

/** kilitli etkinlik kartındaki küçük paket etiketi */
export const PaketEtiketi = () => (
  <span className="mk-display inline-flex items-center gap-1 rounded-full bg-[#ffe6cb] px-2.5 py-0.5 text-[13px] leading-snug text-[#8a2a06]">
    <img src="/assets/objects/crown.png" alt="" width={16} height={16} draggable={false} /> Menta Plus
  </span>
)
