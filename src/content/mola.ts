/** Mola oyunları: dersten bağımsız XOX ve SOS; 2–4. sınıf matematikte ayrıca Sayı Birleştir. Hafif dosya (ekranlar içe aktarır). */
export type MolaOyun = 'xox' | 'sos' | 'birlestir' | 'solo' | 'satranc' | 'kizma' | 'dort'
export const MOLA: Record<MolaOyun, { ad: string; kisa: string; alt: string }> = {
  xox: { ad: 'XOX', kisa: 'XO', alt: 'Fındık’a karşı' },
  sos: { ad: 'SOS', kisa: 'SO', alt: 'Fındık’a karşı' },
  birlestir: { ad: 'Sayı Birleştir', kisa: '2+2', alt: 'Kaydır, topla, büyüt' },
  solo: { ad: 'Solo Test', kisa: '●○', alt: 'Tek başına · taşları azalt' },
  satranc: { ad: 'Satranç', kisa: '♞', alt: 'Fındık’a karşı' },
  dort: { ad: 'Dört Sıra', kisa: '●●', alt: 'Dört taşını sıraya diz' },
  kizma: { ad: 'Kızma Birader', kisa: '⚅', alt: 'Zar at, piyonlarını eve götür' },
}
/** yol haritasında i. adadan sonra gelecek mola oyunu (her iki adada bir); matematik yollarında (2–4. sınıf) Sayı Birleştir de döner */
export function molaSirasi(i: number, adaSayisi: number, matematik: boolean): MolaOyun | null {
  if (i % 2 !== 1 || i >= adaSayisi - 1) return null
  const dizi: MolaOyun[] = matematik ? ['birlestir', 'xox', 'solo', 'sos'] : ['xox', 'sos', 'solo']
  return dizi[Math.floor(i / 2) % dizi.length]
}
