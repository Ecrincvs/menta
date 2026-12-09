/**
 * Ada sonu oyunlarının türü — hangi oyunun hangi adada çıkacağı buradan, KONUMA göre belirlenir
 * (yol + ada numarası + adadaki kaçıncı oyun). Böylece hem soru üreticisi hem de ada ekranındaki oyun kartı
 * aynı türü bilir ve çocuk hangi oyunun nerede olduğunu kartın üstünde görür.
 * Hafif dosya: ekranlar da içe aktarır (soru üreticilerini yüklemez).
 */
export const OYUN_TURLERI = ['kosu', 'kanat', 'zipla', 'harf', 'firlat', 'labirent', 'solucan'] as const
export type OyunTuru = (typeof OYUN_TURLERI)[number]

export const OYUN_BILGI: Record<OyunTuru, { ad: string; icon: string; nasil: string }> = {
  kosu: { ad: 'Kaşif Koşusu', icon: 'running', nasil: 'Koş, doğru kartın içinden geç' },
  kanat: { ad: 'Kanat Çırp', icon: 'bird', nasil: 'Kuşu doğru aralıktan geçir' },
  zipla: { ad: 'Zıpla Geç', icon: 'shoe', nasil: 'Yanlışın üstünden zıpla, doğruya gir' },
  harf: { ad: 'Harf Tahmin', icon: 'balloon', nasil: 'Cevabı harf harf bul, balonları koru' },
  firlat: { ad: 'Fırlat', icon: 'target', nasil: 'Nişan al, doğru hedefi vur' },
  labirent: { ad: 'Labirent', icon: 'bee', nasil: 'Doğru kapıyı bul, arıya yakalanma' },
  solucan: { ad: 'Solucan', icon: 'worm', nasil: 'Doğru yemi ye, yanlıştan kaç' },
}

/**
 * @param onek   yolun ön eki (hb, hb2, tr3, fen3, my2…)
 * @param adaNo  adanın sırası (1'den başlar)
 * @param sira   adadaki kaçıncı oyun (0'dan başlar)
 * Aynı adanın iki oyunu ve komşu adalar farklı türe düşer; yollar birbirinden kaydırılmıştır.
 */
export function oyunTuru(onek: string, adaNo: number, sira: number): OyunTuru {
  let kayma = 0
  for (const c of onek) kayma += c.charCodeAt(0)
  return OYUN_TURLERI[(kayma + adaNo * 2 + sira) % OYUN_TURLERI.length]
}

/** Oyun kimliğinden (`<önek>-<ada>-<tür>`) ve adadaki sırasından oyun türü; ada sonu oyunu olmayan yollar için null */
export function oyunTuruKimlikten(oyunId: string, adaNo: number, sira: number): OyunTuru | null {
  const onek = oyunId.split('-')[0]
  // 1. sınıf Okuma Yazma (oy) ve Matematik (my) yollarının oyunları kendi türlerindedir (balon, hafıza, kelime avı)
  if (onek === 'oy' || onek === 'my') return null
  return oyunTuru(onek, adaNo, sira)
}
