/**
 * ERİŞİM — giriş yapan hesabın paketi (sunucudan) ve etkinlik kilidi.
 * Ödeme kapalıyken (ODEME_ACIK = false) hiçbir şey kilitlenmez. Öğretmen hesabında da kilit yoktur.
 */
import { sureDolduysaDon } from '../state/sureKilidi'
import { create } from 'zustand'
import { sfx } from '../audio/sfx'
import { bulutVar } from '../bulut/ayar'
import type { Grade, SubjectId } from '../content/types'
import { deneyKaydi } from '../lab/experimentsData'
import { useGame, type Screen } from '../state/store'
import { ODEME_ACIK } from './ayar'
import { harfinUcretsiziBitti, planYeter, ucretliMi, type ErisimPlani } from './kural'
import { aboneligiGetir, type Abonelik } from './odeme'
import type { Plan } from './paketler'

interface Erisim {
  plan: ErisimPlani
  /** tam erişim hesabı: paket, sıra ve harf kilidi dahil hiçbir kilit yok */
  tam: boolean
  /** paket sunucudan okundu mu? */
  hazir: boolean
  /** açık uyarı: kilitli etkinliğe dokunuldu */
  uyari: 'paket' | 'deney' | 'kutu' | 'tarama' | 'baglanti' | null
}
const BOS: Erisim = { plan: 'ucretsiz', tam: false, hazir: false, uyari: null }
export const useErisim = create<Erisim>()(() => BOS)

/* son bilinen paket: internet yokken abone olan çocuk kilitli kalmasın (en çok 7 gün) */
const KAYIT = 'mk-erisim'
const kayitOku = (uid: string | null): Partial<Erisim> => {
  try {
    const k = JSON.parse(localStorage.getItem(KAYIT) ?? 'null')
    return uid && k?.uid === uid && Date.now() - k.an < 7 * 86400_000 ? { plan: k.plan, tam: !!k.tam } : {}
  } catch {
    return {}
  }
}

let sonIstek = 0
let sonYazilan = 0
let sonAn = 0
/** paketi sunucudan okur; geç gelen eski cevap yenisinin üstüne yazmaz */
export async function erisimYenile(tazele = false): Promise<Abonelik> {
  const no = ++sonIstek
  const uid = useGame.getState().hesap
  const a = await aboneligiGetir(tazele)
  if (no > sonYazilan && uid === useGame.getState().hesap) {
    sonYazilan = no
    sonAn = Date.now()
    useErisim.setState({ plan: a.plan, tam: a.tamErisim, hazir: true })
    if (uid) localStorage.setItem(KAYIT, JSON.stringify({ uid, plan: a.plan, tam: a.tamErisim, an: sonAn }))
  }
  return a
}

/** App bir kez çağırır: hesap değişince ve uygulama öne gelince (5 dakikada bir) paket yeniden okunur */
export function erisimIzle(): () => void {
  if (!ODEME_ACIK) return () => {}
  let kim: string | null = null
  const bak = () => {
    const { oturum, hesap } = useGame.getState()
    const yeni = oturum && hesap ? hesap : null
    if (yeni === kim) return
    kim = yeni
    sonYazilan = sonIstek // önceki hesabın yoldaki cevapları geçersiz
    useErisim.setState({ ...BOS, ...kayitOku(yeni) })
    if (yeni) void erisimYenile().catch(() => {})
  }
  const one = () => {
    if (document.visibilityState === 'visible' && kim && Date.now() - sonAn > 5 * 60_000) void erisimYenile().catch(() => {})
  }
  bak()
  const birak = useGame.subscribe(bak)
  document.addEventListener('visibilitychange', one)
  return () => {
    birak()
    document.removeEventListener('visibilitychange', one)
  }
}

const kilitli = (gameId: string, e: Erisim, sinif: Grade | null, rol: string) => ODEME_ACIK && !e.tam && rol !== 'ogretmen' && !planYeter(e.plan, 'plus') && ucretliMi(gameId, sinif)
const simdiKilitli = (gameId: string) => kilitli(gameId, useErisim.getState(), useGame.getState().grade, useGame.getState().rol)

/** ekranlar için: hangi etkinlik pakette kilitli, sıra kilidi geçerli mi, bu paket yeterli mi */
export function useKilit() {
  const e = useErisim()
  const grade = useGame((s) => s.grade)
  const rol = useGame((s) => s.rol)
  return {
    tam: ODEME_ACIK && e.tam,
    paketKilidi: (gameId: string) => kilitli(gameId, e, grade, rol),
    yeter: (gerek: Plan) => !ODEME_ACIK || e.tam || planYeter(e.plan, gerek),
  }
}

/** Etkinliği açar; paket dışındaysa uyarı gösterir. Bütün ekranlar etkinliği bununla açar. */
export const etkinlikAc = (gameId: string) => kilitliAc(() => simdiKilitli(gameId), { name: 'game', gameId }, 'paket')
/** Menta Lab deneyini açar (aynı paket kuralı) */
export const deneyAc = (id: string) => kilitliAc(() => simdiKilitli(deneyKaydi(id)), { name: 'deney', id }, 'deney')

/** Soru Kutusu testi Menta Plus/Pro özelliğidir; yanlışlar ücretsiz pakette de birikir */
const kutuKilitli = (e: Erisim, rol: string) => ODEME_ACIK && !e.tam && rol !== 'ogretmen' && !planYeter(e.plan, 'plus')
export const kutuTestiAc = (ders?: SubjectId) => kilitliAc(() => kutuKilitli(useErisim.getState(), useGame.getState().rol), { name: 'soru-kutusu', test: true, ders }, 'kutu')

/** Konu tarama testleri: her ünitenin 1. testi ücretsiz, kalanı Menta Plus/Pro */
export const taramaKilitli = (no: number, e: Erisim, rol: string) => no > 1 && kutuKilitli(e, rol)
export const taramaAc = (yol: string, ada: string, no: number) => kilitliAc(() => taramaKilitli(no, useErisim.getState(), useGame.getState().rol), { name: 'tarama', yol, ada, no }, 'tarama')

async function kilitliAc(kilit: () => boolean, hedef: Screen, uyari: 'paket' | 'deney' | 'kutu' | 'tarama') {
  if (sureDolduysaDon()) return // “Sıradaki” ile süre sınırı atlanmasın
  let sorun = false
  // paket henüz okunmadıysa önce sorulur: abone olana yanlışlıkla uyarı çıkmasın
  if (kilit() && !useErisim.getState().hazir && bulutVar && !useGame.getState().misafir) {
    const ekran = useGame.getState().screen
    await Promise.race([erisimYenile(), new Promise((_, r) => setTimeout(() => r(new Error('süre')), 6000))]).catch(() => (sorun = true))
    if (useGame.getState().screen !== ekran) return // beklerken başka sayfaya geçti
  }
  if (kilit()) {
    sfx('wrong')
    useErisim.setState({ uyari: sorun ? 'baglanti' : uyari })
    return
  }
  sfx('whoosh')
  useGame.getState().go(hedef)
}

/** harf adası bitti mi? Oyunu pakette kilitliyse ücretsiz etkinlikler yeter. */
export function harfTamam(gameId: string): string | null {
  const m = gameId.match(/^oy-([^-]+)-(.+)$/)
  if (!m) return null
  if (m[2] === 'oyun') return m[1]
  return simdiKilitli(`oy-${m[1]}-oyun`) && harfinUcretsiziBitti(m[1], { ...useGame.getState().gameResults, [gameId]: 1 }) ? m[1] : null
}
