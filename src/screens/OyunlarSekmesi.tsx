/**
 * OYUNLAR — ana menüdeki ayrı sekme: tek başına oyunlar (XOX, SOS, Sayı Birleştir, Solo Test),
 * Yarışma Modu ve arkadaşlar (arkadaş bul / istek gönder / davet edip birlikte oyna).
 * Arkadaşlar kaşif karakterleridir (gerçek kişi değil), bkz. GorevlerSekmesi.tsx.
 */
import { AnimatePresence, motion } from 'framer-motion'
import { useState, type ReactNode } from 'react'
import { useGame } from '../state/store'
import { Obj } from '../components/ui/Obj'
import { MOLA, type MolaOyun } from '../content/mola'
import { adBenzersiz, KARAKTERLER, karakterSinifi } from '../yarisma/motor'
import { Rozet } from './yarisma/parcalar'
import { haftaBasi, karakterYildizi, ProfilKarti } from './GorevlerSekmesi'
import { sfx } from '../audio/sfx'
import { Alev } from '../components/KasifTepkisi'

const INK = '#1b2559'
const SOFT = '#5b6486'

function Kart({ baslik, ikon, children }: { baslik: string; ikon: string; children: ReactNode }) {
  return (
    <section className="rounded-[26px] border-2 border-[#dccff5] bg-white p-[clamp(12px,1.4vw,20px)] shadow-[0_10px_24px_rgba(70,50,140,0.10)]">
      <h2 className="mk-display mb-3 flex items-center gap-2 text-[clamp(18px,1.9vw,24px)]" style={{ color: INK }}>
        <Obj name={ikon} size={30} shadow={false} />
        {baslik}
      </h2>
      {children}
    </section>
  )
}

export function OyunlarSekmesi() {
  const go = useGame((s) => s.go)
  const grade = useGame((s) => s.grade) ?? 1
  const nickname = useGame((s) => s.nickname)
  const sessions = useGame((s) => s.sessions)
  const arkadaslar = useGame((s) => s.arkadaslar)
  const istekler = useGame((s) => s.gelenIstekler)
  const istekYanitla = useGame((s) => s.istekYanitla)
  const karne = useGame((s) => s.karne)
  const galipSeri = useGame((s) => s.galipSeri)
  const enIyiSeri = useGame((s) => s.enIyiSeri)
  const rovansHam = useGame((s) => s.rovans)
  const rovansKapat = useGame((s) => s.rovansKapat)
  const rovans = rovansHam.filter((a) => arkadaslar.includes(a))
  const bekleyen = istekler.length + rovans.length
  const [ara, setAra] = useState('')
  // çok kullanıcıya göre: iki sekme (arkadaşlarım / kaşif bul), sabit yükseklikte kaydırılan liste, parça parça gösterim
  const [liste_, setListe] = useState<'arkadas' | 'istek' | 'bul'>(() => (useGame.getState().gelenIstekler.length || useGame.getState().rovans.length ? 'istek' : 'arkadas'))
  const SAYFA = 8
  const [adet, setAdet] = useState(SAYFA)
  const [acik, setAcik] = useState<string | null>(null)
  const git = (f: () => void) => () => {
    sfx('whoosh')
    f()
  }
  const oyunlar: MolaOyun[] = grade >= 2 ? ['satranc', 'kizma', 'dort', 'xox', 'sos', 'birlestir', 'solo'] : ['satranc', 'kizma', 'dort', 'xox', 'sos', 'solo']

  // profil kartı için haftalık sıra (Görevler'deki sıralamayla aynı hesap)
  const hafta = haftaBasi()
  const benimYildiz = sessions.filter((s) => s.date.slice(0, 10) >= hafta).reduce((a, s) => a + s.stars, 0)
  const sirali = [{ ben: true, ad: adBenzersiz(nickname || 'Kaşif', KARAKTERLER.map((k) => k.ad)), avatar: '', yildiz: benimYildiz }, ...KARAKTERLER.map((k) => ({ ben: false, ad: k.ad, avatar: k.avatar, yildiz: karakterYildizi(k.ad, hafta) }))].sort((a, b) => b.yildiz - a.yildiz || (a.ben ? -1 : 1))
  const secili = sirali.find((x) => x.ad === acik)
  const kucuk = (x: string) => x.toLocaleLowerCase('tr').trim()
  // önce arkadaşlar, sonra diğer kaşifler
  const havuz = liste_ === 'istek' ? KARAKTERLER.filter((k) => istekler.includes(k.ad) || rovans.includes(k.ad)) : KARAKTERLER.filter((k) => (liste_ === 'arkadas') === arkadaslar.includes(k.ad))
  const liste = havuz.filter((k) => kucuk(k.ad).includes(kucuk(ara))).sort((x, y) => x.ad.localeCompare(y.ad, 'tr'))
  const gorunen = liste.slice(0, adet)

  return (
    <div className="grid gap-[clamp(10px,1.3vw,20px)] lg:grid-cols-[1.2fr_1fr]">
      <div className="flex flex-col gap-[clamp(10px,1.3vw,20px)]">
        <Kart baslik="Birlikte Oyna" ikon="friends">
          <div className="grid gap-3 sm:grid-cols-2">
            <motion.button whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }} onClick={git(() => go({ name: 'yarisma', arkadas: 'lobi' }))} className="flex flex-col items-start gap-1 rounded-[22px] bg-[#5b3fd6] p-4 text-left text-white shadow-[0_10px_22px_rgba(91,63,214,0.35)]">
              <span className="mk-display text-[clamp(18px,1.9vw,23px)] leading-tight">Arkadaşlarını Davet Et</span>
              <span className="text-[13px] font-bold opacity-90">{arkadaslar.length ? `${arkadaslar.length} arkadaşın hazır: bilgi yarışı, satranç, Kızma Birader, XOX, SOS, Sayı Birleştir` : 'Önce yandaki listeden arkadaş edin'}</span>
            </motion.button>
            <motion.button whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }} onClick={git(() => go({ name: 'yarisma' }))} className="flex flex-col items-start gap-1 rounded-[22px] border-[3px] border-[#ffc21a] bg-[#fff6d6] p-4 text-left">
              <span className="mk-display text-[clamp(18px,1.9vw,23px)] leading-tight" style={{ color: INK }}>Yarışma Modu</span>
              <span className="text-[13px] font-bold" style={{ color: SOFT }}>Hızlı yarış, ikili yarış, takım, kupa yolu</span>
            </motion.button>
          </div>
        </Kart>
        <Kart baslik="Oyunlar" ikon="puzzle">
          <div className="grid grid-cols-2 gap-2 sm:gap-3">
            {oyunlar.map((o) => (
              <motion.button key={o} whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }} onClick={git(() => go({ name: 'mola', oyun: o }))} className="flex min-w-0 items-center gap-2 rounded-[22px] border-[3px] border-[#b9a8ee] bg-[#faf8fe] p-2.5 text-left sm:gap-3 sm:p-3">
                <span className="mk-display grid h-14 w-14 shrink-0 place-items-center rounded-[18px] bg-[#5b3fd6] tracking-tight text-white max-[430px]:[zoom:0.8]" style={{ fontSize: o === 'satranc' || o === 'kizma' ? 34 : 18 }}>{MOLA[o].kisa}</span>
                <span className="flex min-w-0 flex-col">
                  <span lang="tr" className="mk-display hyphens-auto text-[clamp(15px,4.3vw,17px)] leading-tight [overflow-wrap:anywhere] sm:text-[clamp(17px,1.8vw,22px)]" style={{ color: INK }}>{MOLA[o].ad}</span>
                  <span className="text-[13px] font-bold leading-snug" style={{ color: SOFT }}>{MOLA[o].alt}</span>
                </span>
              </motion.button>
            ))}
          </div>
        </Kart>
      </div>

      <Kart baslik="Arkadaşlar" ikon="handshake">
        <div className="mb-2 grid grid-cols-3 gap-1 rounded-full border-2 border-[#b9a8ee] bg-[#f8f5fe] p-1" role="tablist" aria-label="Arkadaş listesi">
          {([['arkadas', `Arkadaşlar (${arkadaslar.length})`], ['istek', 'İstekler'], ['bul', 'Kaşif Bul']] as const).map(([id, ad]) => (
            <button key={id} role="tab" aria-selected={liste_ === id} aria-label={id === 'istek' ? `Arkadaşlık istekleri: ${bekleyen} yeni` : undefined} onClick={() => { sfx('tap'); setListe(id); setAdet(SAYFA); setAra('') }} className={`relative min-w-0 rounded-full px-1.5 py-1.5 text-[clamp(12px,3.4vw,14px)] font-extrabold ${liste_ === id ? 'bg-[#5b3fd6] text-white' : ''}`} style={liste_ === id ? undefined : { color: INK }}>
              {ad}
              {id === 'istek' && bekleyen > 0 && <span className="ml-1 inline-grid h-5 min-w-5 place-items-center rounded-full bg-[#ef4444] px-1 text-[11px] leading-none text-white">{bekleyen}</span>}
            </button>
          ))}
        </div>
        {(galipSeri > 0 || enIyiSeri > 0) && (
          <div className="mb-2 flex items-center gap-2 rounded-[16px] bg-[#fff0d8] px-3 py-2" aria-label={`Galibiyet serin ${galipSeri}, en iyi serin ${enIyiSeri}`}>
            <Alev size={20 + Math.min(galipSeri, 6) * 3} />
            <span className="mk-display min-w-0 text-[clamp(14px,4vw,17px)] leading-tight text-[#b84a00]">{galipSeri > 0 ? `${galipSeri} galibiyet serisi!` : 'Serin bozuldu, yeniden başla!'}</span>
            <span className="ml-auto shrink-0 whitespace-nowrap text-[12px] font-extrabold text-[#8a5a00]">En iyi: {enIyiSeri}</span>
          </div>
        )}
        <label className="mb-3 flex items-center gap-2 rounded-full border-2 border-[#b9a8ee] bg-[#f8f5fe] px-3 py-2">
          <Obj name="magnifier" size={22} shadow={false} />
          <input value={ara} onChange={(e) => { setAra(e.target.value.slice(0, 16)); setAdet(SAYFA) }} placeholder={liste_ === 'bul' ? 'Kaşif ara' : 'Arkadaşını ara'} aria-label={liste_ === 'bul' ? 'Kaşif ara' : 'Arkadaşını ara'} className="min-w-0 flex-1 bg-transparent text-[15px] font-bold outline-none placeholder:text-[#8f84b8]" style={{ color: INK }} />
        </label>
        {liste.length === 0 && (
          <p className="rounded-[16px] bg-[#f8f5fe] px-3 py-4 text-center text-[14px] font-bold" style={{ color: SOFT }} aria-live="polite">
            {ara ? `“${ara}” adında bir kaşif bulunamadı.` : liste_ === 'arkadas' ? 'Henüz arkadaşın yok. “Kaşif Bul” sekmesinden arkadaşlık isteği gönder.' : liste_ === 'istek' ? 'Şu an bekleyen arkadaşlık isteği yok. Yeni istekler burada görünür.' : 'Bütün kaşiflerle arkadaşsın!'}
          </p>
        )}
        <p className="mb-1.5 text-[12px] font-extrabold" style={{ color: SOFT }} aria-live="polite">
          {liste.length ? (liste_ === 'istek' ? [istekler.length ? `${istekler.length} kaşif arkadaş olmak istiyor` : '', rovans.length ? `${rovans.length} arkadaşın rövanş istiyor` : ''].filter(Boolean).join(' · ') : `${liste.length} kişiden ${gorunen.length} tanesi gösteriliyor`) : ''}
        </p>
        <ul className="flex max-h-[clamp(220px,42vh,400px)] flex-col gap-1.5 overflow-y-auto overscroll-contain pr-1" aria-label="Kaşifler">
          {gorunen.map((k) => {
            const ark = arkadaslar.includes(k.ad)
            return (
              <li key={k.ad} className="flex min-w-0 items-center gap-2 rounded-[16px] border-2 border-[#eee8fb] bg-[#faf8fe] px-2.5 py-1.5">
                <button onClick={() => { sfx('tap'); setAcik(k.ad) }} aria-label={`${k.ad} profilini aç`} className="flex min-w-0 flex-1 items-center gap-2.5 text-left">
                  <Rozet avatar={k.avatar} size={40} />
                  <span className="flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[15px] font-extrabold leading-tight [overflow-wrap:anywhere]" style={{ color: INK }}>
                    {k.ad}
                    <span className="whitespace-nowrap rounded-full bg-[#ece6fb] px-2 py-0.5 text-[11px] text-[#3a2a8c]">{karakterSinifi(k.ad)}. sınıf</span>
                    {ark && karne[k.ad] && (
                      <span className="whitespace-nowrap rounded-full bg-[#fff0d8] px-2 py-0.5 text-[11px] text-[#8a4a00]" aria-label={`${karne[k.ad].g} galibiyet, ${karne[k.ad].m} yenilgi`}>
                        {karne[k.ad].g}G · {karne[k.ad].m}Y
                      </span>
                    )}
                  </span>
                </button>
                {liste_ === 'istek' && rovans.includes(k.ad) ? (
                  <span className="flex shrink-0 gap-1">
                    <button onClick={git(() => go({ name: 'yarisma', arkadas: k.ad }))} className="mk-display rounded-full bg-[#ff7a1a] px-2.5 py-1.5 text-[14px] text-white" aria-label={`${k.ad} ile rövanş oyna`}>
                      Rövanş!
                    </button>
                    <button onClick={() => { sfx('tap'); rovansKapat(k.ad) }} className="rounded-full border-2 border-[#b9a8ee] bg-white px-2.5 py-1.5 text-[13px] font-extrabold" style={{ color: INK }} aria-label={`${k.ad}: rövanşı sonraya bırak`}>
                      Sonra
                    </button>
                  </span>
                ) : liste_ === 'istek' ? (
                  <span className="flex shrink-0 gap-1.5">
                    <button onClick={() => { sfx('correct'); istekYanitla(k.ad, true) }} className="mk-display rounded-full bg-[#22a845] px-3 py-1.5 text-[14px] text-white" aria-label={`${k.ad}: isteği kabul et`}>
                      Kabul et
                    </button>
                    <button onClick={() => { sfx('tap'); istekYanitla(k.ad, false) }} className="rounded-full border-2 border-[#b9a8ee] bg-white px-2.5 py-1.5 text-[13px] font-extrabold" style={{ color: INK }} aria-label={`${k.ad}: isteği reddet`}>
                      Reddet
                    </button>
                  </span>
                ) : ark ? (
                  <button onClick={git(() => go({ name: 'yarisma', arkadas: k.ad }))} className="mk-display shrink-0 rounded-full bg-[#5b3fd6] px-3 py-1.5 text-[14px] text-white" aria-label={`${k.ad} ile oyna`}>
                    Oyna
                  </button>
                ) : (
                  <button onClick={() => { sfx('tap'); setAcik(k.ad) }} className="shrink-0 rounded-full border-2 border-[#b9a8ee] bg-white px-3 py-1.5 text-[13px] font-extrabold" style={{ color: INK }} aria-label={`${k.ad}: arkadaş ol`}>
                    Arkadaş ol
                  </button>
                )}
              </li>
            )
          })}
          {liste.length > adet && (
            <li>
              <button onClick={() => { sfx('tap'); setAdet((n) => n + SAYFA) }} className="w-full rounded-[16px] border-2 border-dashed border-[#b9a8ee] bg-white py-2 text-[14px] font-extrabold" style={{ color: INK }}>
                Daha fazla göster ({liste.length - adet})
              </button>
            </li>
          )}
        </ul>
        <p className="mt-3 text-[13px] font-bold leading-snug" style={{ color: SOFT }}>
          Bir kaşife dokun, profilini gör ve arkadaşlık isteği gönder. Arkadaşların kaşif karakterleridir.
        </p>
      </Kart>
      <AnimatePresence>{secili && <ProfilKarti key={secili.ad} satir={secili} sira={sirali.indexOf(secili) + 1} hafta={hafta} kapat={() => setAcik(null)} />}</AnimatePresence>
    </div>
  )
}
