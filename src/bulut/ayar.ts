/**
 * Hesap sunucusu (Supabase) bağlı mı? Adres ve yayınlanabilir anahtar .env dosyalarından gelir.
 * Yalnızca geliştirme sunucusunda: localStorage'da `mk-yerel-mod = 1` varsa sunucu yok sayılır —
 * uçtan uca test (npm run smoke) gerçek hesap açmasın diye. Yayın sürümünde bu anahtarın etkisi yoktur.
 */
const yerelMod = () => {
  try {
    return import.meta.env.DEV && localStorage.getItem('mk-yerel-mod') === '1'
  } catch {
    return false
  }
}
export const bulutVar = !!(import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY) && !yerelMod()
