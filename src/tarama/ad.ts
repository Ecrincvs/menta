import { testYolu } from './yollar'
import { DERS_ADI } from '../plan/plan'

/** "mat3-t1-2" → "Matematik · Sayılar ve Nicelikler 1 · 2. Test" */
export function taramaAdi(id: string): string {
  const [yol, ada, no] = id.split('-')
  const y = testYolu(yol)
  return [y && DERS_ADI[y.ders], y?.adalar.find((a) => a.id === ada)?.title, `${no}. Test`].filter(Boolean).join(' · ')
}
