/**
 * ÖDEME ANAHTARI — veli Premium aboneliği (Stripe). YALNIZCA YERELDE (2026-12-21, proje sahibinin kararı):
 * proje sahibi "yayına al" diyene kadar canlı sitede hiçbir ödeme ekranı görünmez.
 * Yerelde açmak için .env.local → VITE_ODEME=1. Yayın derlemesinde bu değerin etkisi yoktur.
 * Telefon uygulamasında her zaman kapalıdır (mağazaların kendi ödeme kuralları var).
 */
export const ODEME_ACIK: boolean = import.meta.env.DEV && import.meta.env.VITE_ODEME === '1' && !(typeof window !== 'undefined' && 'Capacitor' in window)
