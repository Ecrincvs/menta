/**
 * İLERLEME RAPORU — öğrencinin kendi cihazından öğretmenine gönderdiği özet.
 * Sunucu olmadığı için öğretmen öğrencinin durumunu ancak bu raporla görür: öğrenci "İlerleme raporu gönder"e dokunur,
 * oluşan bağlantıyı ya da dosyayı öğretmenine yollar; öğretmen açınca öğrenci satırı güncellenir.
 * Raporda yalnızca takma ad, sınıf ve ilerleme sayıları vardır.
 */
export interface Rapor {
  ad: string
  sinif: number | null
  tarih: string
  yildiz: number
  seviye: number
  /** en az bir kez tamamlanan etkinlik sayısı */
  etkinlik: number
  /** ders adı → tamamlanan etkinlik sayısı */
  dersler: Record<string, number>
  /** son 7 günde oynanan oyun sayısı ve dakika */
  hafta: { oyun: number; dakika: number }
  /** ortalama başarı (0–100) */
  basari: number
  /** d: soru soru durum ('1' doğru, '0' yanlış, '-' puanlanmaz); eski raporlarda yoktur */
  odevler: { id: string; baslik: string; dogru: number; puanlanan: number; tarih: string; d?: string }[]
}

const b64 = {
  kodla: (s: string) => btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''),
  coz: (s: string) => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0))),
}
export const raporKodla = (r: Rapor) => b64.kodla(JSON.stringify(r))

/** dışarıdan gelen raporu doğrular: yalnızca beklenen alanlar, sayılar sınırlanır */
export function raporCoz(veri: string): Rapor | null {
  try {
    const j = JSON.parse(veri.trim().startsWith('{') ? veri : b64.coz(veri.trim())) as Partial<Rapor>
    if (!j || typeof j.ad !== 'string' || !j.ad.trim() || typeof j.yildiz !== 'number') return null
    const sayi = (x: unknown, ust = 100000) => (typeof x === 'number' && isFinite(x) ? Math.max(0, Math.min(ust, Math.round(x))) : 0)
    const kes = (s: unknown, n: number) => (typeof s === 'string' ? s.slice(0, n) : '')
    const dersler: Record<string, number> = {}
    for (const [k, v] of Object.entries(j.dersler ?? {}).slice(0, 8)) dersler[kes(k, 24)] = sayi(v)
    return {
      ad: kes(j.ad, 24).trim(),
      sinif: typeof j.sinif === 'number' && j.sinif >= 1 && j.sinif <= 4 ? j.sinif : null,
      tarih: kes(j.tarih, 30) || new Date().toISOString(),
      yildiz: sayi(j.yildiz),
      seviye: sayi(j.seviye, 999),
      etkinlik: sayi(j.etkinlik),
      dersler,
      hafta: { oyun: sayi(j.hafta?.oyun), dakika: sayi(j.hafta?.dakika) },
      basari: sayi(j.basari, 100),
      odevler: Array.isArray(j.odevler) ? j.odevler.slice(0, 40).map((o) => ({ id: kes(o.id, 40), baslik: kes(o.baslik, 80), dogru: sayi(o.dogru, 60), puanlanan: sayi(o.puanlanan, 60), tarih: kes(o.tarih, 30), d: typeof o.d === 'string' && /^[01-]{1,60}$/.test(o.d) ? o.d : undefined })).filter((o) => o.id) : [],
    }
  } catch {
    return null
  }
}
