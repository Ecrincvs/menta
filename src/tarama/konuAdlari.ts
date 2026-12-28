import { useEffect, useState } from 'react'
import { konuDurumu, konuSirasi, type TaramaKaydi } from './hesap'
import { uniteYukle } from './kayit'

/** Çözülmüş testlerin tekrar isteyen konularının adları. Adlar soru bankasındadır; yalnız bu kanca kullanılınca okunur. */
export function useZayifKonular(testler: string[]) {
  const [adlar, setAdlar] = useState<Record<string, string>>({})
  const birimler = [...new Set(testler.map((id) => id.replace(/-\d+$/, '')))].join()
  useEffect(() => {
    let acik = true
    void Promise.all(birimler.split(',').filter(Boolean).map(async (b) => {
      const [yol, ada] = b.split('-')
      return Object.entries((await uniteYukle(yol, ada))?.konular ?? {}).map(([k, x]) => [`${b}|${k}`, x.ad])
    })).then((l) => { if (acik) setAdlar(Object.fromEntries(l.flat())) }).catch(() => {})
    return () => { acik = false }
  }, [birimler])
  return (id: string, k: TaramaKaydi) => konuSirasi(k).filter(([, x]) => konuDurumu(x) !== 'tamam').map(([ad]) => adlar[`${id.replace(/-\d+$/, '')}|${ad}`]).filter(Boolean)
}
