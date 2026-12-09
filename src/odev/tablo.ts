/**
 * ÖĞRETMEN DÖKÜMLERİ — gelen raporlardan hesaplanan saf işlevler:
 *  • odevDokumu: bir ödevde kaç öğrenci teslim etti, ortalama, soru soru doğru/yanlış sayısı
 *  • sonucTablosu: sınıfın sonuçları, Excel'de açılan tablo (CSV, noktalı virgülle)
 */
import type { Odev } from './odev'
import type { Rapor } from './rapor'

export interface Grup {
  ad: string
  uyeler: string[]
}
export const adAnahtar = (ad: string) => ad.toLocaleLowerCase('tr').trim()

export interface OdevDokum {
  /** ödevin verildiği öğrenciler */
  hedef: string[]
  teslim: number
  yapmayan: string[]
  /** teslim edenlerin ortalama başarısı (0–100); puanlanan soru yoksa null */
  ortalama: number | null
  /** soru soru: kaç öğrenci doğru, kaç öğrenci yanlış yaptı */
  sorular: { dogru: number; yanlis: number }[]
  /** en az bir öğrenciden soru bazında bilgi geldi mi */
  dokumVar: boolean
}

export function odevDokumu(o: Odev, ogrenciler: string[], raporlar: Record<string, Rapor>): OdevDokum {
  const hedef = o.ogrenciler.length ? o.ogrenciler : ogrenciler
  const sorular = o.sorular.map(() => ({ dogru: 0, yanlis: 0 }))
  const yapmayan: string[] = []
  let teslim = 0, toplam = 0, puanli = 0, dokumVar = false
  for (const ad of hedef) {
    const s = raporlar[adAnahtar(ad)]?.odevler.find((x) => x.id === o.id)
    if (!s) { yapmayan.push(ad); continue }
    teslim++
    if (s.puanlanan > 0) { toplam += s.dogru / s.puanlanan; puanli++ }
    // ödev sonradan düzenlenip soru sayısı değiştiyse eski döküm sayılmaz
    if (s.d && s.d.length === sorular.length) {
      dokumVar = true
      ;[...s.d].forEach((c, i) => { if (c === '1') sorular[i].dogru++; else if (c === '0') sorular[i].yanlis++ })
    }
  }
  return { hedef, teslim, yapmayan, ortalama: puanli ? Math.round((toplam / puanli) * 100) : null, sorular, dokumVar }
}

/** hücre: tırnaklanır; formül gibi başlayan yazı (=, +, -, @) Excel'de çalışmasın diye öne tek tırnak alır */
const hucre = (v: string | number) => {
  const s = String(v)
  return `"${(/^[=+\-@]/.test(s) ? `'${s}` : s).replace(/"/g, '""')}"`
}

export function sonucTablosu(ogrenciler: string[], raporlar: Record<string, Rapor>, odevler: Odev[], gruplar: Grup[]): string {
  const baslik = ['Öğrenci', 'Grup', 'Sınıf', 'Seviye', 'Yıldız', 'Etkinlik', 'Başarı %', 'Son rapor', ...odevler.map((o) => `${o.baslik} (doğru/soru)`)]
  const satirlar = ogrenciler.map((ad) => {
    const r = raporlar[adAnahtar(ad)]
    const grup = gruplar.filter((g) => g.uyeler.includes(ad)).map((g) => g.ad).join(', ')
    const odev = odevler.map((o) => {
      if (o.ogrenciler.length && !o.ogrenciler.includes(ad)) return 'verilmedi'
      const s = r?.odevler.find((x) => x.id === o.id)
      return s ? (s.puanlanan ? `${s.dogru}/${s.puanlanan}` : 'tamamladı') : 'yapmadı'
    })
    return r
      ? [ad, grup, r.sinif ?? '', r.seviye, r.yildiz, r.etkinlik, r.basari, new Date(r.tarih).toLocaleDateString('tr-TR'), ...odev]
      : [ad, grup, '', '', '', '', '', 'rapor yok', ...odev]
  })
  return [baslik, ...satirlar].map((s) => s.map(hucre).join(';')).join('\r\n')
}
