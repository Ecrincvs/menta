/**
 * ABONELİK PAKETLERİ — tek kaynak: ekran, ödeme sunucusu ve Stripe kurulumu (npm run odeme:kur) buradan okur.
 * Fiyatlar TL. Yıllık fiyat = 12 ay − %30 (tasarım: docs/reference/abonelik-*-referans.png).
 * Bu dosyayı Node da doğrudan okur: yalnızca silinebilir tipler kullan, import ekleme.
 */
export type Plan = 'plus' | 'pro'
export type Donem = 'aylik' | 'yillik'
export type PaketKodu = `${Plan}_${Donem}`

export const YILLIK_INDIRIM = 30
export const PLANLAR: Record<Plan, { ad: string; aylik: number; yillik: number }> = {
  plus: { ad: 'Menta Plus', aylik: 200, yillik: 1680 },
  pro: { ad: 'Menta Pro', aylik: 650, yillik: 5460 },
}
export const PAKETLER: { kod: PaketKodu; plan: Plan; donem: Donem; /** kuruş */ tutar: number; /** Stripe lookup_key */ anahtar: string }[] = (['plus', 'pro'] as const).flatMap((plan) =>
  (['aylik', 'yillik'] as const).map((donem) => ({ kod: `${plan}_${donem}` as const, plan, donem, tutar: PLANLAR[plan][donem] * 100, anahtar: `menta_${plan}_${donem}` })),
)
export const paketBul = (kod: unknown) => PAKETLER.find((p) => p.kod === kod)
