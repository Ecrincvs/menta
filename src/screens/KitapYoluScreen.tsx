/**
 * KİTAP YOLU (2. sınıf ve sonrası) — content/yollar.ts kaydındaki her yol için ortak harita + ada ekranı.
 */
import { adaOyunlari, yolBul } from '../content/yollar'
import { TaramaKartlari } from '../tarama/TaramaKartlari'
import { YolAda, YolHarita, type YolConfig } from './YolScreen'

function cfgFor(yolId: string): YolConfig | null {
  const y = yolBul(yolId)
  if (!y) return null
  return {
    title: `${y.sinif}. Sınıf ${y.baslik}`,
    icon: y.icon,
    color: y.renk,
    unit: y.birim,
    adalar: y.adalar,
    oyunlari: (id) => adaOyunlari(y.id, id),
    adaScreen: (id) => ({ name: 'ada', yol: y.id, ada: id }),
    subject: y.ders,
    ek: (id) => <TaramaKartlari yolId={y.id} adaId={id} />,
    ustBaglanti: y.id === 'tr1' ? { ad: 'Okuma Yazma Yolu', alt: 'Harfleri sırayla öğren: ses, hece, kelime', icon: 'abc', screen: { name: 'okuma-yazma' } } : undefined,
  }
}

export function KitapYoluScreen({ yolId }: { yolId: string }) {
  const cfg = cfgFor(yolId)
  return cfg ? <YolHarita cfg={cfg} /> : null
}
export function KitapAdaScreen({ yolId, adaId }: { yolId: string; adaId: string }) {
  const cfg = cfgFor(yolId)
  return cfg ? <YolAda cfg={cfg} temaId={adaId} /> : null
}
