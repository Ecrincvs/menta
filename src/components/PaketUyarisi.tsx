/** Ücretsiz paketin dışındaki etkinliğe dokununca: Menta Plus / Menta Pro uyarısı */
import { AnimatePresence } from 'framer-motion'
import { useErisim } from '../odeme/erisim'
import { UCRETSIZ_ETKINLIK } from '../odeme/kural'
import { useGame } from '../state/store'
import { Mascot } from '../characters/Mascot'
import { Modal } from './SettingsDialog'
import { CandyButton } from './ui/Controls'

export function PaketUyarisi() {
  const uyari = useErisim((s) => s.uyari)
  const go = useGame((s) => s.go)
  const kapat = () => useErisim.setState({ uyari: null })
  return (
    <AnimatePresence>
      {uyari && (
        <Modal onClose={kapat} label={uyari === 'paket' ? 'Menta Plus gerekli' : 'Paket okunamadı'}>
          <div className="flex flex-col items-center gap-3 text-center text-[#1b2559]">
            <Mascot pose="think" size={120} />
            {uyari === 'paket' ? (
              <>
                <h2 className="mk-title text-[clamp(22px,5.6vw,28px)] leading-tight">Bu etkinlik Menta Plus ve Menta Pro’da!</h2>
                <p className="text-[16px] font-bold leading-snug">
                  Her konunun ilk {UCRETSIZ_ETKINLIK} etkinliği ücretsiz. Devamını açmak için <b>Menta Plus</b> ya da <b>Menta Pro</b>’ya geçmek gerekir. Paketlere bir büyüğünle birlikte bak.
                </p>
                <div className="grid w-full gap-2.5 sm:grid-cols-2">
                  <CandyButton color="orange" onClick={() => { kapat(); go({ name: 'panel', sekme: 'abonelik' }) }}>Paketleri gör</CandyButton>
                  <CandyButton color="sky" onClick={kapat}>Şimdi değil</CandyButton>
                </div>
              </>
            ) : (
              <>
                <h2 className="mk-title text-[clamp(22px,5.6vw,28px)] leading-tight">Paketin şu an okunamadı</h2>
                <p className="text-[16px] font-bold leading-snug">İnternet bağlantını kontrol edip yeniden dene.</p>
                <CandyButton color="green" onClick={kapat}>Tamam</CandyButton>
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
