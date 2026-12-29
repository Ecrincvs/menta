/** SINIF ÖDEVLERİ — sunucu istemcisi: öğretmen ödev verir ve sonuçları görür, öğrencinin ödevi kendiliğinden gelir ve sonucu öğretmene gider. */
import { useEffect } from 'react'
import { useGame } from '../state/store'
import type { Odev, OdevSonuc } from '../odev/odev'
import { soruDurum } from '../odev/odev'
import { gelenOdev, type GelenOdev, type OdevGrubu, type SinifOdevi } from '../odev/sinifOdevi'
import { bulutVar } from './ayar'
import { dene, oku } from './uyelik'

/* ---------------------------------------------------------------- öğretmen */
export const SINIF_ODEV_OLAYI = 'mk-sinif-odev'
export async function sinifOdevVer(sinif: string, o: Odev, hedef: string[] | null, gruplar: OdevGrubu[] | null) {
  const odev = { baslik: o.baslik, ogretmen: o.ogretmen, son: o.son, not: o.not, sorular: o.sorular }
  const r = await dene<{ id: string }>('sinif_odev_ver', { p_sinif: sinif, p_odev: odev, p_hedef: hedef, p_gruplar: gruplar })
  if (r.ok) window.dispatchEvent(new Event(SINIF_ODEV_OLAYI))
  return r
}
export const sinifOdevListesi = (sinif: string) => oku<SinifOdevi[]>('sinif_odev_listesi', { p_sinif: sinif })
/** ödevin içeriği görselleriyle; liste görselsiz gelir */
export const sinifOdevIcerik = (id: string) => oku<Pick<Odev, 'sorular'> | null>('sinif_odev_icerik', { p_odev: id })
/** açık uçlu soruların kontrolü; false: öğrenci bu arada yeniden yolladı */
export const odevKontrol = (odev: string, ogrenci: string, durum: string, cozum: string) => oku<boolean>('odev_kontrol', { p_odev: odev, p_ogrenci: ogrenci, p_durum: durum, p_cozum: cozum })
export const sinifOdevSil = (id: string) => oku<null>('sinif_odev_sil', { p_odev: id })

/* ---------------------------------------------------------------- öğrenci */
const BEKLEYEN = 'mk-teslim-bekleyen'
const bekleyenler = (): string[] => {
  try { return JSON.parse(localStorage.getItem(BEKLEYEN) ?? '[]') as string[] } catch { return [] }
}
const beklet = (id: string, ekle: boolean) => {
  try { localStorage.setItem(BEKLEYEN, JSON.stringify([...bekleyenler().filter((x) => x !== id), ...(ekle ? [id] : [])].slice(-60))) } catch { /* depolama kapalı */ }
}
/** sonucu öğretmene yollar; gidemezse internet gelince yeniden denenir */
export async function teslimEt(o: Odev, s: OdevSonuc): Promise<boolean> {
  beklet(o.id, true)
  const r = await oku<boolean>('odev_teslim', { p_odev: o.id, p_cevaplar: s.cevaplar, p_dogru: s.dogru, p_puanlanan: s.puanlanan, p_durum: soruDurum(o, s.cevaplar) })
  if (r.ok && r.veri) { beklet(o.id, false); void odevleriCek(); return true }
  return false
}

/** yer kalmadığı için bu cihazda tutulmayan eski ödevler: her seferinde yeniden indirilmesin */
const atilan = new Set<string>()
let suruyor = false
export async function odevleriCek(): Promise<void> {
  const uygun = () => { const s = useGame.getState(); return bulutVar && s.oturum && !s.misafir && !s.cocuk && s.rol !== 'ogretmen' }
  if (suruyor || !uygun()) return
  suruyor = true
  try {
    const once = useGame.getState().nickname
    const elde = useGame.getState().odevler.filter((o) => o.sinif).map((o) => o.id)
    const r = await oku<GelenOdev[]>('sinif_odevlerim', { p_bilinen: [...new Set([...elde, ...atilan])] })
    // bu arada hesap değiştiyse önceki hesabın ödevleri yazılmaz
    if (!r.ok || !uygun() || useGame.getState().nickname !== once) return
    const st = useGame.getState()
    const gelen = r.veri.flatMap((s) => gelenOdev(s, st.odevler.find((o) => o.id === s.id)) ?? [])
    const hepsi = [...st.odevler.filter((o) => !o.sinif), ...gelen].sort((a, b) => b.tarih.localeCompare(a.tarih))
    if (JSON.stringify(hepsi) !== JSON.stringify(st.odevler)) st.odevlerYaz(hepsi)
    const kalan = new Set(useGame.getState().odevler.map((o) => o.id))
    gelen.forEach((o) => { if (!kalan.has(o.id)) atilan.add(o.id) })
    const bekleyen = bekleyenler()
    for (const s of r.veri) {
      const o = useGame.getState().odevler.find((x) => x.id === s.id), sonuc = useGame.getState().odevSonuc[s.id]
      if (o && sonuc && (!s.cozum || bekleyen.includes(s.id))) await oku('odev_teslim', { p_odev: o.id, p_cevaplar: sonuc.cevaplar, p_dogru: sonuc.dogru, p_puanlanan: sonuc.puanlanan, p_durum: soruDurum(o, sonuc.cevaplar) }).then((x) => x.ok && x.veri && beklet(o.id, false))
    }
    // öğretmenin kontrolü: açık uçluların doğru/yanlışı çocuğun sonucuna işlenir
    if (r.veri.some((x) => x.cozum)) {
      const k = await oku<{ odev: string; durum: string; dogru: number; puanlanan: number }[]>('odev_sonuclarim')
      if (!k.ok || !uygun() || useGame.getState().nickname !== once) return
      const kalanlar = bekleyenler()
      for (const x of k.veri) {
        const s = useGame.getState().odevSonuc[x.odev]
        if (s && !kalanlar.includes(x.odev) && x.durum.length === s.cevaplar.length && s.durum !== x.durum) useGame.getState().odevSonucYaz(x.odev, { ...s, durum: x.durum, dogru: x.dogru, puanlanan: x.puanlanan })
      }
    }
  } finally {
    suruyor = false
  }
}
/** öğrencinin ana sayfasında: açılışta, sayfaya dönünce ve iki dakikada bir */
export function useSinifOdevleri() {
  useEffect(() => {
    const bak = () => { if (document.visibilityState === 'visible') void odevleriCek() }
    bak()
    const t = setInterval(bak, 120_000)
    window.addEventListener('focus', bak); window.addEventListener('online', bak)
    return () => { clearInterval(t); window.removeEventListener('focus', bak); window.removeEventListener('online', bak) }
  }, [])
}
