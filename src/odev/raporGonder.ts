/**
 * ÖĞRETMENE GÖNDER — öğrencinin ilerlemesi ve ödev sonuçları tek bir rapor bağlantısına konur.
 * Bağlantı yalnızca öğretmenin MentaDers'ında anlam taşır: öğretmen dokununca rapor, öğretmen panelindeki
 * öğrenci satırına kendiliğinden işlenir (düz yazı olarak okunmaz, başka bir uygulamada işe yaramaz).
 * Sunucu olmadığı için bağlantıyı öğrenci öğretmenine mesajla iletir.
 */
import { useGame } from '../state/store'
import { gameById } from '../content/games'
import { SUBJECTS } from '../content/subjects'
import { levelFromXp } from '../learning/mastery'
import { raporKodla, type Rapor } from './rapor'
import { soruDurum } from './odev'

/** kayıttan ilerleme özeti (öğrencinin kendi cihazında ya da öğretmenin sınıf listesinde) */
export function ilerlemeOzeti(st: Pick<ReturnType<typeof useGame.getState>, 'nickname' | 'grade' | 'stars' | 'xp' | 'gameResults' | 'sessions'>): Omit<Rapor, 'odevler'> {
  const dersler: Record<string, number> = {}
  for (const id of Object.keys(st.gameResults)) {
    const d = gameById(id)?.subject
    if (!d) continue
    const ad = SUBJECTS.find((x) => x.id === d)?.short ?? d
    dersler[ad] = (dersler[ad] ?? 0) + 1
  }
  const hafta = new Date(Date.now() - 7 * 86400000).toISOString()
  const son = st.sessions.filter((x) => x.date >= hafta)
  return {
    ad: st.nickname,
    sinif: st.grade,
    tarih: new Date().toISOString(),
    yildiz: st.stars,
    seviye: levelFromXp(st.xp).level,
    etkinlik: Object.keys(st.gameResults).length,
    dersler,
    hafta: { oyun: son.length, dakika: Math.round(son.reduce((a, x) => a + x.seconds, 0) / 60) },
    basari: st.sessions.length ? Math.round((st.sessions.reduce((a, x) => a + x.accuracy, 0) / st.sessions.length) * 100) : 0,
  }
}

export function raporOlustur(): Rapor {
  const st = useGame.getState()
  return {
    ...ilerlemeOzeti(st),
    odevler: st.odevler.filter((o) => st.odevSonuc[o.id]).map((o) => ({ id: o.id, baslik: o.baslik, dogru: st.odevSonuc[o.id].dogru, puanlanan: st.odevSonuc[o.id].puanlanan, tarih: st.odevSonuc[o.id].tarih, d: soruDurum(o, st.odevSonuc[o.id].cevaplar) })),
  }
}

/** Raporu öğretmene iletmek üzere paylaşır; kullanıcıya gösterilecek kısa durum yazısını döndürür */
export async function ogretmeneGonder(): Promise<string> {
  const r = raporOlustur()
  const link = `${location.origin}${location.pathname}#rapor=${raporKodla(r)}`
  try {
    if (navigator.share) {
      await navigator.share({ title: 'MentaDers · öğretmenime', text: `${r.ad} · MentaDers sonucu (öğretmen bu bağlantıya dokununca paneline işlenir)`, url: link })
      return 'Bağlantıyı öğretmenine gönder; dokununca sonucun onun paneline işlenir.'
    }
    await navigator.clipboard.writeText(link)
    return 'Öğretmen bağlantısı kopyalandı; öğretmenine mesajla gönder. Dokununca sonucun paneline işlenir.'
  } catch (e) {
    if (e instanceof DOMException && e.name === 'AbortError') return '' // paylaşım menüsü kapatıldı
    // paylaşım ya da pano kullanılamıyorsa dosya olarak indir
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([JSON.stringify(r)], { type: 'application/json' }))
    a.download = `${r.ad.replace(/[^\p{L}\p{N}]+/gu, '-') || 'ogrenci'}-rapor.mentarapor`
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 2000)
    return 'Sonuç dosyası indirildi; öğretmenine gönder. Açınca sonucun paneline işlenir.'
  }
}
