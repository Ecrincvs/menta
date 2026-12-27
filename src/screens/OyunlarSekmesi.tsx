/**
 * OYUNLAR — ana menüdeki ayrı sekme: Yarışma Modu, arkadaşla oynama, mola oyunları ve arkadaşlar.
 * Tasarım proje sahibinindir (docs/reference/oyunlar-referans.png; resimler scripts/art/oyunlar-sekme-kirp.py).
 * Arkadaşlar kaşif karakterleridir (gerçek kişi değil), bkz. GorevlerSekmesi.tsx.
 */
import { AnimatePresence, motion } from 'framer-motion'
import { useState, type ReactNode } from 'react'
import { useGame } from '../state/store'
import { MOLA, type MolaOyun } from '../content/mola'
import { adBenzersiz, KARAKTERLER, karakterSinifi } from '../yarisma/motor'
import { Rozet } from './yarisma/parcalar'
import { haftaBasi, karakterYildizi, ProfilKarti } from './GorevlerSekmesi'
import { sfx } from '../audio/sfx'
import { Alev } from '../components/KasifTepkisi'

const INK = '#17104f'
const SOFT = '#4b4479'
const ART = '/assets/art/oyunlar'

const Cizgi = ({ d, b = '1.3em', kalin = 2.4 }: { d: string; b?: string; kalin?: number }) => (
  <svg viewBox="0 0 24 24" style={{ width: b, height: b }} className="shrink-0" fill="none" stroke="currentColor" strokeWidth={kalin} strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>
)
const OK = 'M5 12h14M13 6l6 6-6 6'
const Kisiler = () => (
  <svg viewBox="0 0 28 20" className="h-[1.15em] shrink-0" fill="currentColor" aria-hidden><circle cx="14" cy="5" r="4" /><path d="M6.500 18.500c0-4.600 3-7 7.500-7s7.500 2.400 7.500 7z" /><circle cx="5" cy="6.500" r="2.900" /><circle cx="23" cy="6.500" r="2.900" /><path d="M0 16.500c0-3.700 2-5.600 5-5.600.9 0 1.700.2 2.300.5C5.700 12.700 5 14.500 5 16.500zM28 16.500c0-3.700-2-5.600-5-5.600-.9 0-1.700.2-2.300.5 1.600 1.300 2.300 3.100 2.300 5.100z" /></svg>
)

/** beyaz kalın çerçeveli, yuvarlak köşeli büyük kutu */
const Cerceve = ({ className = '', ic = '', children }: { className?: string; ic?: string; children: ReactNode }) => (
  <section className={`rounded-[clamp(26px,2.500cqw,40px)] bg-white p-[clamp(5px,0.550cqw,9px)] shadow-[0_8px_24px_rgba(110,80,200,0.14)] ${className}`} style={{ color: INK }}>
    <div className={`relative h-full overflow-hidden rounded-[clamp(21px,2cqw,32px)] ${ic}`}>{children}</div>
  </section>
)

/** oyun kartının renkleri: zemin geçişi, kenar, ok düğmesi zemini ve rengi */
const RENK: Record<MolaOyun, [string, string, string, string]> = {
  satranc: ['#efe6ff', '#e3d8fb', '#e2d4fd', '#4a1fb8'],
  kizma: ['#ffeddb', '#fae3d0', '#ffe3c6', '#ff5a0a'],
  dort: ['#dcebff', '#d3e1fb', '#c5dffe', '#0f5fe0'],
  xox: ['#ffe0ee', '#fbd7e6', '#ffd3e5', '#f0136b'],
  sos: ['#def6df', '#d3efd5', '#cdf3cc', '#1f9a14'],
  birlestir: ['#ebe0ff', '#e0d3fb', '#e2d4fd', '#4a1fb8'],
  solo: ['#ffe9d6', '#fae0cc', '#ffe3c6', '#ff4f0a'],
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
  const [sekme, setSekme] = useState<'arkadas' | 'istek'>(() => (bekleyen ? 'istek' : 'arkadas'))
  /** oyunların görünümü: ikili ızgara ya da alt alta liste */
  const [izgara, setIzgara] = useState(true)
  const [acik, setAcik] = useState<string | null>(null)
  const git = (f: () => void) => () => {
    sfx('whoosh')
    f()
  }
  const oyunlar: MolaOyun[] = grade >= 2 ? ['satranc', 'kizma', 'dort', 'xox', 'sos', 'birlestir', 'solo'] : ['satranc', 'kizma', 'dort', 'xox', 'sos', 'solo']
  /** tek kalan son oyun kartı biraz daha geniştir (referans) */
  const tekSon = izgara && oyunlar.length % 2 === 1

  // profil kartı için haftalık sıra (Görevler'deki sıralamayla aynı hesap)
  const hafta = haftaBasi()
  const benimYildiz = sessions.filter((s) => s.date.slice(0, 10) >= hafta).reduce((a, s) => a + s.stars, 0)
  const sirali = [{ ben: true, ad: adBenzersiz(nickname || 'Kaşif', KARAKTERLER.map((k) => k.ad)), avatar: '', yildiz: benimYildiz }, ...KARAKTERLER.map((k) => ({ ben: false, ad: k.ad, avatar: k.avatar, yildiz: karakterYildizi(k.ad, hafta) }))].sort((a, b) => b.yildiz - a.yildiz || (a.ben ? -1 : 1))
  const secili = sirali.find((x) => x.ad === acik)
  const kucuk = (x: string) => x.toLocaleLowerCase('tr').trim()
  const bulunan = KARAKTERLER.filter((k) => kucuk(k.ad).includes(kucuk(ara))).sort((x, y) => x.ad.localeCompare(y.ad, 'tr'))
  const isteyen = bulunan.filter((k) => istekler.includes(k.ad) || rovans.includes(k.ad))
  const benimkiler = bulunan.filter((k) => arkadaslar.includes(k.ad))
  const digerleri = bulunan.filter((k) => !arkadaslar.includes(k.ad))
  const istekYazi = [istekler.length ? `${istekler.length} kaşif arkadaş olmak istiyor` : '', rovans.length ? `${rovans.length} arkadaşın rövanş istiyor` : ''].filter(Boolean).join(' · ')

  const yesil = 'flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-full bg-[linear-gradient(180deg,#3fae1d,#2f9410)] px-[clamp(11px,1cqw,18px)] text-[clamp(14px,1.050cqw,17px)] font-bold text-white transition active:scale-95'
  const beyaz = 'flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-full border-2 border-[#ddd2f8] bg-white px-[clamp(10px,0.900cqw,16px)] text-[clamp(14px,1.050cqw,17px)] font-bold transition active:scale-95'
  const mor = yesil.replace('#3fae1d,#2f9410', '#7446ea,#5a2fd0')

  const Satir = ({ k, dugme }: { k: (typeof KARAKTERLER)[number]; dugme: ReactNode }) => (
    <li className="flex min-w-0 flex-wrap items-center justify-end gap-x-2 gap-y-1.5 rounded-[clamp(24px,2.400cqw,40px)] border-2 border-[#efe8fd] bg-white p-1.5 pr-2.5 shadow-[0_3px_10px_rgba(110,80,200,0.10)]">
      <button onClick={() => { sfx('tap'); setAcik(k.ad) }} aria-label={`${k.ad} profilini aç`} className="flex min-w-[150px] flex-1 items-center gap-[clamp(8px,0.800cqw,14px)] text-left">
        <span className="shrink-0 rounded-full p-[3px]"><Rozet avatar={k.avatar} size={58} renk="#ffc03d" /></span>
        <span className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1">
          <span className="mk-display text-[clamp(17px,1.300cqw,21px)] leading-tight">{k.ad}</span>
          <span className="whitespace-nowrap rounded-full bg-[#ebe3fd] px-2.5 py-1 text-[14px] font-bold leading-none">{karakterSinifi(k.ad)}. sınıf</span>
          {arkadaslar.includes(k.ad) && karne[k.ad] && (
            <span className="whitespace-nowrap rounded-full bg-[#fff0d8] px-2.5 py-1 text-[14px] font-bold leading-none text-[#8a4a00]" aria-label={`${karne[k.ad].g} galibiyet, ${karne[k.ad].m} yenilgi`}>{karne[k.ad].g}G · {karne[k.ad].m}Y</span>
          )}
        </span>
      </button>
      <span className="flex shrink-0 gap-2">{dugme}</span>
    </li>
  )
  const Bos = ({ children }: { children: ReactNode }) => <p className="rounded-[20px] bg-[#f1ebfd] px-4 py-4 text-center text-[16px] font-semibold" style={{ color: SOFT }} aria-live="polite">{children}</p>
  const AltBaslik = ({ children }: { children: ReactNode }) => <h3 className="flex items-center gap-2.5 px-1 pt-1 text-[clamp(16px,1.200cqw,19px)] font-bold" aria-live="polite"><span className="text-[#3b2a7c]"><Kisiler /></span>{children}</h3>

  return (
    <>
    {/* ölçüler sayfanın değil bu alanın genişliğine göredir (cqw): solda menü varken de referanstaki oranlar korunur */}
    <div className="[container-type:inline-size]">
    <div className="grid items-stretch gap-[clamp(12px,1.200cqw,20px)] min-[1100px]:grid-cols-[1.360fr_1fr]">
      <div className="flex min-w-0 flex-col gap-[clamp(12px,1.200cqw,20px)]">
        {/* ------------------------------------------------ birlikte oyna */}
        <div className="grid gap-[clamp(5px,0.550cqw,9px)] rounded-[clamp(26px,2.500cqw,40px)] bg-white p-[clamp(5px,0.550cqw,9px)] shadow-[0_8px_24px_rgba(110,80,200,0.14)] sm:grid-cols-2">
          <motion.button whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }} onClick={git(() => go({ name: 'yarisma', arkadas: 'lobi' }))} className="relative min-h-[clamp(150px,13cqw,214px)] overflow-hidden rounded-[clamp(21px,2cqw,32px)] bg-[linear-gradient(120deg,#5c2dc4,#7643dc)] p-[clamp(16px,1.900cqw,34px)] text-left text-white">
            <svg aria-hidden viewBox="0 0 430 210" preserveAspectRatio="none" className="absolute inset-0 h-full w-full"><path d="M190 210C260 200 262 172 318 168S368 74 430 62V210Z" fill="#8653e6" fillOpacity="0.550" /><path d="M150 210c70-6 90-44 160-38s70 38 120 38z" fill="#5325b8" fillOpacity="0.450" /></svg>
            <span className="relative block w-[62%]">
              <span className="mk-display block text-[clamp(21px,1.950cqw,33px)] leading-[1.200]">Arkadaşlarını Davet Et</span>
              <span className="mt-1.5 block text-[clamp(15px,1.200cqw,20px)] font-medium leading-snug">{arkadaslar.length ? `${arkadaslar.length} arkadaşın hazır, birini seç ve oyna` : 'Önce arkadaş listesinden arkadaş edin'}</span>
            </span>
            <img src={`${ART}/zarf.webp`} alt="" draggable={false} className="absolute right-[7%] top-[10%] w-[30%] max-w-[150px]" />
            <span className="absolute bottom-[9%] right-[4%] grid h-[clamp(46px,3.500cqw,56px)] w-[clamp(46px,3.500cqw,56px)] place-items-center rounded-full bg-white text-[#5b2fd0]"><Cizgi d={OK} /></span>
          </motion.button>
          <motion.button whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }} onClick={git(() => go({ name: 'yarisma' }))} className="relative min-h-[clamp(150px,13cqw,214px)] overflow-hidden rounded-[clamp(21px,2cqw,32px)] bg-[linear-gradient(160deg,#ffecd9,#ffd9ae)] p-[clamp(16px,1.900cqw,34px)] text-left">
            <svg aria-hidden viewBox="0 0 440 210" preserveAspectRatio="none" className="absolute inset-0 h-full w-full"><path d="M0 200Q90 164 170 196T440 190V210H0Z" fill="#ffd3a0" fillOpacity="0.700" /><path d="M170 210C240 190 256 168 312 170S390 200 440 204V210Z" fill="#fcc182" /></svg>
            <span className="relative block w-[60%]">
              <span className="mk-display block text-[clamp(21px,1.950cqw,33px)] leading-[1.200]">Yarışma Modu</span>
              <span className="mt-1.5 block text-[clamp(15px,1.200cqw,20px)] font-medium leading-snug">Hızlı yarış, ikili yarış, takım, kupa yolu</span>
            </span>
            <img src={`${ART}/kupa.webp`} alt="" draggable={false} className="absolute right-[3%] top-[8%] w-[36%] max-w-[190px]" />
            <span className="absolute bottom-[9%] right-[4%] grid h-[clamp(46px,3.500cqw,56px)] w-[clamp(46px,3.500cqw,56px)] place-items-center rounded-full bg-white text-[#ff5a0a]"><Cizgi d={OK} /></span>
          </motion.button>
        </div>

        {/* ------------------------------------------------ oyunlar */}
        <Cerceve className="flex-1" ic="bg-[#fbf9ff] p-[clamp(10px,1.200cqw,20px)]">
          <svg aria-hidden viewBox="0 0 320 140" className="absolute bottom-0 right-0 hidden w-[36%] sm:block"><path d="M0 140C80 134 92 58 190 48S262 24 320 0V140Z" fill="#e8dcfd" /><path d="M135 140C210 128 214 54 320 52V140Z" fill="#cfb8fa" /></svg>
          <header className="relative mb-[clamp(10px,1.400cqw,24px)] flex items-center gap-[clamp(10px,1.500cqw,26px)] px-[clamp(2px,1cqw,16px)]">
            <svg viewBox="0 0 84 58" className="w-[clamp(52px,5.200cqw,84px)] shrink-0" aria-hidden><path d="M20 2c6 0 8 4 13 4h18c5 0 7-4 13-4 12 0 20 18 20 36 0 12-4 18-11 18-9 0-11-14-20-14H31c-9 0-11 14-20 14C4 56 0 50 0 38 0 20 8 2 20 2z" fill="#6a3ad6" /><path d="M24 15v18M15 24h18" stroke="#fff" strokeWidth="6" strokeLinecap="round" /><g fill="#fff"><circle cx="61" cy="16" r="3.600" /><circle cx="61" cy="32" r="3.600" /><circle cx="53" cy="24" r="3.600" /><circle cx="69" cy="24" r="3.600" /></g></svg>
            <div className="min-w-0 flex-1">
              <h2 className="mk-display text-[clamp(27px,2.700cqw,46px)] leading-none">Oyunlar</h2>
              <p className="mt-1 text-[clamp(15px,1.200cqw,20px)] font-medium leading-snug" style={{ color: SOFT }}>Seviyene uygun oyunlarla öğren, pratik yap ve eğlen!</p>
            </div>
            <div role="radiogroup" aria-label="Görünüm" className="flex shrink-0 rounded-[20px] border-2 border-[#e4dbfa] bg-white p-1 text-[clamp(16px,1.250cqw,20px)] max-[479px]:hidden">
              {([[true, 'Izgara', 'M5 5h5v5H5zM14 5h5v5h-5zM5 14h5v5H5zM14 14h5v5h-5z'], [false, 'Liste', 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01']] as const).map(([v, ad, d]) => (
                <button key={ad} role="radio" aria-checked={izgara === v} aria-label={ad} onClick={() => { sfx('tap'); setIzgara(v) }} className={`grid h-11 w-[clamp(46px,3.500cqw,56px)] place-items-center rounded-[16px] ${izgara === v ? 'bg-[linear-gradient(180deg,#7a45ea,#5f30cf)] text-white' : 'text-[#5a4a94]'}`}><Cizgi d={d} /></button>
              ))}
            </div>
          </header>
          <div className={`relative grid gap-[clamp(9px,0.950cqw,16px)] ${izgara ? 'min-[560px]:grid-cols-2' : ''}`}>
            {oyunlar.map((o, i) => {
              const [zemin, kenar, okZemin, okRenk] = RENK[o]
              return (
                <motion.button key={o} whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }} onClick={git(() => go({ name: 'mola', oyun: o }))} className={`relative flex min-w-0 items-center rounded-[clamp(26px,2.400cqw,40px)] border-2 pr-[clamp(10px,0.950cqw,18px)] text-left shadow-[0_4px_12px_rgba(110,80,200,0.10)] ${tekSon && i === oyunlar.length - 1 ? 'min-[560px]:col-span-2 min-[560px]:w-[60%]' : ''}`} style={{ borderColor: kenar, background: `linear-gradient(90deg, ${zemin} 20%, #fdfbff 85%)` }}>
                  <span className="relative block aspect-[143/118] w-[clamp(104px,8.900cqw,152px)] shrink-0"><img src={`${ART}/${o}.webp`} alt="" draggable={false} className="absolute left-0 top-0 h-full w-auto max-w-none" /></span>
                  <span className="min-w-0 flex-1 py-2 pl-[clamp(12px,1.300cqw,24px)] pr-1.5">
                    <span className="mk-display block text-[clamp(18px,1.600cqw,27px)] leading-tight">{MOLA[o].ad}</span>
                    <span className="mt-0.5 block text-[clamp(14.500px,1.150cqw,19px)] font-medium leading-snug" style={{ color: '#2c2461' }}>{MOLA[o].alt}</span>
                  </span>
                  <span className="grid h-[clamp(40px,3.200cqw,52px)] w-[clamp(40px,3.200cqw,52px)] shrink-0 place-items-center rounded-full" style={{ background: okZemin, color: okRenk }}><Cizgi d={OK} /></span>
                </motion.button>
              )
            })}
          </div>
        </Cerceve>
      </div>

      {/* ------------------------------------------------ arkadaşlar */}
      <Cerceve ic="flex flex-col bg-[#fbf9ff]">
        <div className="relative z-10 flex flex-col gap-[clamp(10px,1cqw,16px)] p-[clamp(8px,0.900cqw,14px)] pb-0">
          <div className="grid grid-cols-2 gap-1 rounded-[clamp(20px,1.900cqw,32px)] border-2 border-[#dfd4fa] bg-[#f0eafd] p-0.5" role="tablist" aria-label="Arkadaşlar">
            {([['arkadas', 'Arkadaşlarım'], ['istek', 'İstekler']] as const).map(([id, ad]) => (
              <button key={id} role="tab" aria-selected={sekme === id} aria-label={id === 'istek' ? `Arkadaşlık istekleri: ${bekleyen} yeni` : undefined} onClick={() => { sfx('tap'); setSekme(id); setAra('') }} className={`flex min-h-[clamp(50px,4.400cqw,70px)] min-w-0 items-center justify-center gap-[clamp(6px,0.700cqw,14px)] rounded-[clamp(18px,1.700cqw,29px)] text-[clamp(16px,1.450cqw,23px)] font-bold ${sekme === id ? 'bg-[linear-gradient(120deg,#5c2dc4,#7643dc)] text-white' : ''}`}>
                {id === 'arkadas' ? <span className="max-[359px]:hidden"><Kisiler /></span> : <Cizgi d="M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 2h-15zM10 21h4M12 5V3" b="1.450em" kalin={2} />}
                {ad}
                {id === 'istek' && bekleyen > 0 && <span className="grid h-[1.550em] min-w-[1.550em] place-items-center rounded-full bg-[#ff8a1c] px-1 text-[0.900em] leading-none text-white">{bekleyen}</span>}
              </button>
            ))}
          </div>
          <label className="flex min-h-[clamp(50px,4.100cqw,66px)] items-center gap-3 rounded-full border-2 border-[#d5c8f6] bg-[#f0eafd] px-[clamp(14px,1.300cqw,22px)] text-[#5a4a94] focus-within:border-[#7a45ea]">
            <Cizgi d="M10.500 17a6.500 6.500 0 1 0 0-13 6.500 6.500 0 0 0 0 13zM15.500 15.500 20.500 20.500" b="1.700em" />
            <input value={ara} onChange={(e) => setAra(e.target.value.slice(0, 16))} placeholder="Arkadaşını ara…" aria-label="Arkadaşını ara" className="min-w-0 flex-1 bg-transparent text-[clamp(16px,1.400cqw,23px)] font-medium outline-none placeholder:text-[#6d5fa3]" style={{ color: INK }} />
          </label>
          {sekme === 'arkadas' && (galipSeri > 0 || enIyiSeri > 0) && (
            <div className="flex items-center gap-2 rounded-[20px] bg-[#fff0d8] px-4 py-2" aria-label={`Galibiyet serin ${galipSeri}, en iyi serin ${enIyiSeri}`}>
              <Alev size={20 + Math.min(galipSeri, 6) * 3} />
              <span className="mk-display min-w-0 text-[17px] leading-tight text-[#b84a00]">{galipSeri > 0 ? `${galipSeri} galibiyet serisi!` : 'Serin bozuldu, yeniden başla!'}</span>
              <span className="ml-auto shrink-0 whitespace-nowrap text-[14px] font-bold text-[#8a5a00]">En iyi: {enIyiSeri}</span>
            </div>
          )}
          <div className="flex max-h-[clamp(300px,33cqw,560px)] flex-col gap-[clamp(8px,0.800cqw,14px)] overflow-y-auto overscroll-contain pb-1" role="tabpanel">
            {sekme === 'istek' ? (
              isteyen.length === 0 ? <Bos>{ara ? `“${ara}” adında bir istek yok.` : 'Şu an bekleyen istek yok. Yeni istekler burada görünür.'}</Bos> : (
                <>
                  <AltBaslik>{istekYazi}</AltBaslik>
                  <ul className="flex flex-col gap-[clamp(8px,0.800cqw,14px)]" aria-label="İstekler">
                    {isteyen.map((k) => (
                      <Satir key={k.ad} k={k} dugme={rovans.includes(k.ad) ? (
                        <>
                          <button onClick={git(() => go({ name: 'yarisma', arkadas: k.ad }))} className={yesil.replace('#3fae1d,#2f9410', '#e8590c,#c9480a')} aria-label={`${k.ad} ile rövanş oyna`}>Rövanş!</button>
                          <button onClick={() => { sfx('tap'); rovansKapat(k.ad) }} className={beyaz} aria-label={`${k.ad}: rövanşı sonraya bırak`}>Sonra</button>
                        </>
                      ) : (
                        <>
                          <button onClick={() => { sfx('correct'); istekYanitla(k.ad, true) }} className={yesil} aria-label={`${k.ad}: isteği kabul et`}><Cizgi d="M4 12.500l5 5L20 6.500" kalin={3} b="1.150em" />Kabul Et</button>
                          <button onClick={() => { sfx('tap'); istekYanitla(k.ad, false) }} className={beyaz} aria-label={`${k.ad}: isteği reddet`}><Cizgi d="M6 6l12 12M18 6 6 18" kalin={3} b="1em" />Reddet</button>
                        </>
                      )} />
                    ))}
                  </ul>
                </>
              )
            ) : (
              <>
                {bulunan.length === 0 && <Bos>“{ara}” adında bir kaşif bulunamadı.</Bos>}
                {!ara && arkadaslar.length === 0 && <Bos>Henüz arkadaşın yok. Aşağıdan bir kaşife arkadaşlık isteği gönder.</Bos>}
                {benimkiler.length > 0 && <ul className="flex flex-col gap-[clamp(8px,0.800cqw,14px)]" aria-label="Arkadaşlarım">{benimkiler.map((k) => <Satir key={k.ad} k={k} dugme={<button onClick={git(() => go({ name: 'yarisma', arkadas: k.ad }))} className={mor} aria-label={`${k.ad} ile oyna`}>Oyna</button>} />)}</ul>}
                {digerleri.length > 0 && (
                  <>
                    <AltBaslik>Yeni kaşifler</AltBaslik>
                    <ul className="flex flex-col gap-[clamp(8px,0.800cqw,14px)]" aria-label="Yeni kaşifler">{digerleri.map((k) => <Satir key={k.ad} k={k} dugme={<button onClick={() => { sfx('tap'); setAcik(k.ad) }} className={beyaz} aria-label={`${k.ad}: arkadaş ol`}>Arkadaş ol</button>} />)}</ul>
                  </>
                )}
              </>
            )}
          </div>
          <p className="flex items-center gap-[clamp(10px,0.900cqw,16px)] px-1 text-[clamp(15px,1.200cqw,20px)] font-medium leading-snug">
            <span className="mk-display grid h-[clamp(42px,3.300cqw,54px)] w-[clamp(42px,3.300cqw,54px)] shrink-0 place-items-center rounded-full border-2 border-[#d5c3fa] bg-[#e4d6fd] text-[1.300em] text-[#5b2fd0]" aria-hidden>i</span>
            Bir kaşife dokun, profilini gör ve arkadaşlık isteği gönder. Arkadaşların kaşif karakterleridir.
          </p>
        </div>
        <img src={`${ART}/manzara.webp`} alt="" draggable={false} className="mt-auto block w-full pt-2" style={{ maskImage: 'linear-gradient(180deg,transparent,#000 22%)', WebkitMaskImage: 'linear-gradient(180deg,transparent,#000 22%)' }} />
      </Cerceve>
    </div>
    </div>
    <AnimatePresence>{secili && <ProfilKarti key={secili.ad} satir={secili} sira={sirali.indexOf(secili) + 1} hafta={hafta} kapat={() => setAcik(null)} />}</AnimatePresence>
    </>
  )
}
