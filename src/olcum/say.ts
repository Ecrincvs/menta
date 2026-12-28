/**
 * İSİMSİZ SAYAÇ — “bugün şu kadar kez oldu” sayısı. Kim olduğu, hesabı, cihazı ya da adresi gönderilmez; çerez ve kimlik yoktur.
 * Sunucu: docs/bulut/uyelik.sql → say(). Kurulmadıysa sessizce durur. Tarayıcısında “izlenmek istemiyorum” açık olan sayılmaz.
 */
import { bulutVar } from '../bulut/ayar'
import { useGame } from '../state/store'

type Olay = 'acilis' | 'uyelik-ac' | 'kod-gonder' | 'uye-oldu' | 'misafir' | 'oyun-basla' | 'oyun-bitti'
const URL_ = import.meta.env.VITE_SUPABASE_URL as string | undefined
const ANAHTAR = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined
let kuyruk: { o: Olay; a?: string }[] = []
let zaman: ReturnType<typeof setTimeout> | undefined
let acik = false

export function say(o: Olay, a?: string): void {
  if (!acik) return
  kuyruk.push(a ? { o, a: a.slice(0, 60) } : { o })
  if (kuyruk.length >= 30) gonder()
  else zaman ??= setTimeout(gonder, 20_000)
}
function gonder(): void {
  clearTimeout(zaman)
  zaman = undefined
  const l = kuyruk
  kuyruk = []
  if (!l.length || !acik) return
  // oturum bilgisi bilerek eklenmez: istek kime ait olduğu belli olmadan gider
  void fetch(`${URL_}/rest/v1/rpc/say`, { method: 'POST', keepalive: true, headers: { apikey: ANAHTAR!, 'content-type': 'application/json' }, body: JSON.stringify({ p_olaylar: l }) })
    .then((r) => { if (r.status === 404) acik = false }).catch(() => {})
}

/** uygulama açılırken bir kez. Geliştirmede kapalıdır (sayılar karışmasın); testte localStorage mk-say=1 ile açılır */
export function sayaciBaslat(): void {
  const n = navigator as Navigator & { globalPrivacyControl?: boolean }
  const deneme = import.meta.env.DEV && localStorage.getItem('mk-say') !== '1'
  if (acik || !bulutVar || deneme || n.doNotTrack === '1' || n.globalPrivacyControl) return
  acik = true
  say('acilis')
  let oynanan: string | null = null
  useGame.subscribe((s, o) => {
    if (s.screen !== o.screen) {
      oynanan = s.screen.name === 'game' ? s.screen.gameId : null
      if (oynanan) say('oyun-basla', oynanan)
    }
    if (s.sessions !== o.sessions && oynanan && s.sessions[s.sessions.length - 1]?.gameId === oynanan) {
      say('oyun-bitti', oynanan)
      oynanan = null
    }
    if (s.misafir && !o.misafir) say('misafir')
  })
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') gonder() })
}
