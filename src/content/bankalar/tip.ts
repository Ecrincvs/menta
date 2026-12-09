/**
 * EK SORU BANKALARI — her dosya TEK bir sınıf + ders içindir (sınıflar karışmaz).
 * Kaynak: 1–3. sınıf için MEB ders kitapları (docs/meb-kitaplar/metin/*.txt), 4. sınıf için öğretim programı (docs/meb/*.txt).
 * Dosya adı: <ders><sınıf>.ts  (ör. hayat1.ts, fen3.ts, turkce2.ts, sosyal4.ts, kultur3.ts)
 * Sorular düz veridir (fonksiyon yok); `src/content/bankalar/dogrula.test.ts` her dosyayı denetler.
 */
export type Ders = 'hayat' | 'fen' | 'turkce' | 'sosyal' | 'kultur'

/** dersin serbest oyunlarına karşılık gelen konu etiketleri */
export const KONULAR: Record<Ders, readonly string[]> = {
  hayat: ['trafik', 'saglik', 'ulkem', 'doga', 'okul'],
  fen: ['canlilar', 'madde', 'kuvvet', 'elektrik', 'dunya'],
  turkce: ['kelime', 'noktalama', 'deyim', 'anlam'],
  sosyal: ['harita', 'ekonomi', 'miras', 'dijital'],
  kultur: ['kultur', 'bilmece'],
}

export interface EkSoru {
  /** KONULAR[ders] içinden */
  konu: string
  /** soru metni (kısa, sınıf düzeyine uygun) */
  q: string
  /** tek doğru cevap */
  a: string
  /** 2 ya da 3 yanlış seçenek (1. sınıfta 2) */
  w: string[]
  /** doğru cevabın kısa açıklaması (çocuğa söylenir) */
  ex: string
  /** isteğe bağlı görsel: public/assets/objects/<img>.png */
  img?: string
  /** kaynak: kitap bölümü/sayfası ya da öğrenme çıktısı kodu (ör. "HB.2.3.1", "2. kitap s. 45") */
  kaynak: string
}

export interface Banka {
  ders: Ders
  sinif: 1 | 2 | 3 | 4
  sorular: EkSoru[]
}
