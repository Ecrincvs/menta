/**
 * ÖDEME ANAHTARI — veli aboneliği (AICirkit billing, Stripe). Üç aşama:
 *  1. Yerelde: .env.local → VITE_ODEME=1.
 *  2. Canlıda deneme (ODEME_HERKESE = false): abonelik yalnız /?odeme-deneme=1 bağlantısını açan tarayıcıda görünür
 *     (/?odeme-deneme=0 kapatır). Başka hiç kimse ne paket ne kilit görür; sunucu da yalnız ODEME_DENEME listesine satar.
 *  3. Herkese açık: proje sahibi söyleyince ODEME_HERKESE = true yapılır, sunucudaki ODEME_DENEME silinir.
 * Telefon uygulamasında her zaman kapalıdır (mağazaların kendi ödeme kuralları var).
 */
export const ODEME_HERKESE: boolean = false
const DENEME = 'mk-odeme-deneme'

/** Saf: bu ortamda abonelik açık mı? */
export const odemeAcikMi = (o: { gelistirme: boolean; yerelAyar: boolean; herkese: boolean; deneme: boolean; telefonUygulamasi: boolean }) =>
  !o.telefonUygulamasi && (o.gelistirme ? o.yerelAyar : o.herkese || o.deneme)

function denemeTarayicisi(): boolean {
  try {
    const d = new URLSearchParams(location.search).get('odeme-deneme')
    if (d === '1') localStorage.setItem(DENEME, '1')
    if (d === '0') localStorage.removeItem(DENEME)
    return localStorage.getItem(DENEME) === '1'
  } catch {
    return false
  }
}
export const ODEME_ACIK: boolean = odemeAcikMi({
  gelistirme: import.meta.env.DEV,
  yerelAyar: import.meta.env.VITE_ODEME === '1',
  herkese: ODEME_HERKESE,
  deneme: denemeTarayicisi(),
  telefonUygulamasi: typeof window !== 'undefined' && 'Capacitor' in window,
})
