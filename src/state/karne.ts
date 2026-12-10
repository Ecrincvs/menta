/**
 * ARKADAŞ KARNESİ + GALİBİYET SERİSİ + KAŞİF TEPKİSİ
 * Kaşif karakterlerine karşı oynanan her oyunun sonucu cihazda tutulur. Oyun bitince rakip kaşif
 * hazır cümlelerden biriyle tepki verir (açık sohbet değildir).
 */
import { KARAKTERLER, karakterSinifi } from '../yarisma/motor'
import { useGame } from './store'

export type Sonuc = 'g' | 'm' | 'b'

const TEPKI: Record<Sonuc, string[]> = {
  // çocuk kazandı
  g: ['Bu sefer sen kazandın! Yarın rövanş isterim.', 'Vay, çok iyiydin! Tebrikler.', 'Harika oynadın! Bir dahaki sefere hazırlanacağım.', 'Seni yakalamak zor! Güzel oyundu.'],
  // çocuk kaybetti
  m: ['Güzel oyundu! Rövanş ister misin?', 'Az kalmıştı! Bir daha deneyelim mi?', 'Bu eli ben aldım ama sen de çok iyiydin.', 'Çok çekişmeliydi! Tekrar oynayalım.'],
  b: ['Berabere! İkimiz de iyi oynadık.', 'Kimse kazanamadı, tekrar oynayalım mı?'],
}
/** Saf: aynı ad + sayı → aynı cümle */
export function tepkiMetni(sonuc: Sonuc, ad: string, sayi: number): string {
  const l = TEPKI[sonuc]
  return l[(ad.length + sayi) % l.length]
}

/** Yarışmada kaşifin gücü: kendi sınıfı sorulardan yüksekse daha isabetli, düşükse daha zayıf (0.38–0.92) */
export function sinifaGoreIsabet(taban: number, kasifAdi: string, soruSinifi: number): number {
  return Math.min(0.92, Math.max(0.38, taban + (karakterSinifi(kasifAdi) - soruSinifi) * 0.09))
}

let son = { imza: '', an: 0 }
/** Oyun bitti: karneye yaz, seriyi güncelle, rakibin tepkisini göster. Aynı sonuç 2 sn içinde ikinci kez yazılmaz. */
export function sonucYaz(kayitlar: [string, Sonuc][], genel: Sonuc) {
  const gecerli = kayitlar.filter(([ad]) => KARAKTERLER.some((k) => k.ad === ad))
  if (!gecerli.length) return
  const imza = JSON.stringify([gecerli, genel])
  const an = Date.now()
  if (son.imza === imza && an - son.an < 2000) return
  son = { imza, an }
  const st = useGame.getState()
  st.macSonucu(gecerli, genel)
  const [ad, s] = gecerli.find(([, x]) => x === (genel === 'g' ? 'g' : genel)) ?? gecerli[0]
  const k = KARAKTERLER.find((x) => x.ad === ad)!
  const yeni = useGame.getState()
  const kr = yeni.karne[ad]
  useGame.setState({ tepki: { ad, avatar: k.avatar, metin: tepkiMetni(s, ad, kr.g + kr.m + kr.b), seri: genel === 'g' ? yeni.galipSeri : 0 } })
}
