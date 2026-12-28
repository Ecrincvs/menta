/**
 * BAĞLANTIYLA GELEN ÖDEV VE SONUÇ (#odev=…, #rapor=…) — bağlantı açılınca bekletilir, hesabın kaydı buluttan geldikten sonra eklenir.
 * Önce eklenseydi buluttan gelen liste üstüne yazar, ödev kaybolurdu.
 */
import { useGame } from '../state/store'
import { odevCoz } from './odev'
import { raporCoz } from './rapor'

const ANAHTAR = 'mk-gelen-baglanti'
type Gelen = { tur: 'odev' | 'rapor'; veri: string }
let bekleyen: Gelen[] | null = null
const oku = (): Gelen[] => {
  if (bekleyen) return bekleyen
  try {
    bekleyen = JSON.parse(localStorage.getItem(ANAHTAR) ?? '[]') as Gelen[]
  } catch {
    bekleyen = []
  }
  return bekleyen
}
const yaz = (l: Gelen[]) => {
  bekleyen = l
  try {
    if (l.length) localStorage.setItem(ANAHTAR, JSON.stringify(l))
    else localStorage.removeItem(ANAHTAR)
  } catch {
    /* depolama dolu: bu oturumda bellekten eklenir */
  }
}

/** adresteki bağlantıyı alır ve kullanıcıya bildirir */
export function baglantiyiAl(): void {
  const m = location.hash.match(/^#(odev|rapor)=([\w-]+)/)
  if (!m) return
  const [, tur, veri] = m as unknown as [string, Gelen['tur'], string]
  history.replaceState(null, '', location.pathname + location.search)
  const { bildir } = useGame.getState()
  if (tur === 'odev') {
    const o = odevCoz(veri)
    if (!o) return bildir('Bu ödev bağlantısı açılamadı.')
    bildir(`“${o.baslik}” ödevi alındı. Giriş yapınca “Ödevlerim”de göreceksin.`)
  } else {
    const r = raporCoz(veri)
    if (!r) return bildir('Bu sonuç bağlantısı açılamadı.')
    const son = r.odevler[r.odevler.length - 1]
    bildir(`${r.ad} adlı öğrencinin sonucu alındı${son ? `: ${son.baslik} ${son.puanlanan ? `${son.dogru}/${son.puanlanan} doğru` : 'tamamlandı'}` : ''}. Öğretmen olarak girince “Öğrencilerim”de görünür.`)
  }
  yaz([...oku().filter((g) => g.veri !== veri), { tur, veri }].slice(-10))
}

/** hesap açık ve eşitlenmişken çağrılır: bekleyenler kayda eklenir (öğrenci sonucu yalnız öğretmen hesabına) */
export function bekleyeniEkle(): void {
  const st = useGame.getState()
  if (!st.oturum || st.misafir || !oku().length) return
  const kalan: Gelen[] = []
  for (const g of oku()) {
    if (g.tur === 'odev') {
      const o = odevCoz(g.veri)
      if (o) st.odevEkle(o)
    } else if (st.rol !== 'ogretmen') kalan.push(g)
    else {
      const r = raporCoz(g.veri)
      if (r) st.raporEkle(r)
    }
  }
  yaz(kalan)
}
