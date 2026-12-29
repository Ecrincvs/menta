/**
 * SATIŞ BELGELERİ — satıcı bilgisi ve belge tarihi. TASLAK: yayından önce satıcı bilgisi doldurulur, metni hukukçu inceler.
 * Metin (src/components/SatisBelgeleri.tsx) değişince SATIS_TARIHI de değiştirilir: velinin hangi metni onayladığı bununla kaydedilir.
 * Bu dosyayı ödeme sunucusu da okur: yalnızca silinebilir tipler kullan, import ekleme.
 */
export const SATIS_TARIHI = '28 Aralık 2026'
export const SATICI: { unvan: string; mersisVergi: string; adres: string; telefon: string; eposta: string } = {
  unvan: '',
  mersisVergi: '',
  adres: '',
  telefon: '',
  eposta: 'dersmenta@gmail.com',
}
/** boş bilgi varken satış yapılamaz (ön bilgilendirmede hepsi zorunludur) */
export const saticiTamam = (s: typeof SATICI = SATICI) => Object.values(s).every((x) => x.trim().length > 0)
