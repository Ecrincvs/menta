/**
 * 19. DENEY — Basit Elektrik Devresi Kurma (referans: docs/reference/lab-19-devre.jpg)
 * Tepsideki elemanlar devre tahtasına yerleştirilir, kablolarla birleştirilir; anahtar kapanınca ampul yanar, açılınca söner.
 * Sahne koordinatı referansın 1600 px'lik görünümüdür (y − 84). Masa, pil, pil yatağı, duy ve anahtar tabanı scripts/art/lab-19-devre.py ile kesilir; tahta, ampul, kol ve kablolar burada çizilir.
 */
import { motion } from 'framer-motion'
import { useState } from 'react'
import { AnaDugme } from '../DeneyDuzeni'
import { useSonra } from '../parcalar'
import { labSes } from '../soundEffects'
import type { YeniDeneyProps } from './Fasulye'
import { useKadraj } from './kadraj'
import { Rehber } from './Rehber'
import { SahneAlti } from './SahneAlti'

const P = '/assets/art/lab/19/'
type Id = 'pil' | 'yatak' | 'ampul' | 'duy' | 'anahtar' | 'kablo'
interface Eleman { id: Id; ad: string; alt?: string; resim: string; once?: Id; soz: string; /** tahtadaki yeri */ yer: [number, number, number, number] }
const ELEMAN: Eleman[] = [
  { id: 'pil', ad: 'Pil', alt: '1,5 V', resim: 'i-pil.webp', once: 'yatak', soz: 'Pil elektrik enerjisi sağlar.', yer: [524.3, 446.4, 145.2, 47.8] },
  { id: 'yatak', ad: 'Pil Yatağı', resim: 'i-yatak.webp', soz: 'Pil yatağı pili yerinde tutar.', yer: [505.5, 443.2, 183.3, 66.4] },
  { id: 'ampul', ad: 'Ampul', resim: 'i-ampul.svg', once: 'duy', soz: 'Ampul, elektrik geçince ışık verir.', yer: [552, 176, 90, 122] },
  { id: 'duy', ad: 'Duy', alt: 'Ampul yuvası', resim: 'i-duy.webp', soz: 'Duy, ampulün takıldığı yuvadır.', yer: [550, 276.1, 95.1, 65.9] },
  { id: 'anahtar', ad: 'Anahtar', resim: 'i-anahtar.webp', soz: 'Anahtar devreyi açıp kapatır.', yer: [779.9, 353.9, 145.7, 64.6] },
  { id: 'kablo', ad: 'Bağlantı Kablosu', resim: 'i-kablo.svg', soz: 'Kablolar elektriği taşır.', yer: [312, 286, 580, 210] },
]
const PARCA: Id[] = ['yatak', 'pil', 'duy', 'ampul', 'anahtar']
/** akımın yolu: pilden çıkıp devreyi dolaşır */
const KABLO: { d: string; renk: 'mavi' | 'kirmizi' }[] = [
  { d: 'M506 471C466 471 440 492 392 492S346 482 324 471', renk: 'mavi' },
  { d: 'M314 462C280 432 292 372 346 344', renk: 'kirmizi' },
  { d: 'M362 340C392 300 428 296 466 303S520 314 552 313', renk: 'mavi' },
  { d: 'M644 313C692 316 736 294 784 298S846 326 851 368', renk: 'kirmizi' },
  { d: 'M857 404C880 436 872 462 834 480S740 486 689 471', renk: 'kirmizi' },
]
const RENK = { mavi: ['#17365f', '#3f86cf', '#8fc0ee'], kirmizi: ['#6d1c1a', '#dd443d', '#f59a92'] }
const KARTLAR = { x: 48, y: 570, w: 1140, h: 128 }

export function DevreDeneyi(p: YeniDeneyProps) {
  const [konan, setKonan] = useState<Id[]>([])
  const [kapali, setKapali] = useState(false)
  const [mesgul, setMesgul] = useState(false)
  const sonra = useSonra()
  const kadraj = useKadraj({ w: 1600, h: 816 }, { x: 30, y: 168, w: 1160, h: 504 }, true, 1190)
  const bitti = p.adim >= 4
  const var_ = (i: Id) => konan.includes(i)
  const yanik = kapali && var_('kablo')

  const koy = (e: Eleman) => {
    if (mesgul) return
    if (var_(e.id)) return p.soyle(e.soz)
    if (e.once && !var_(e.once)) return p.soyle(e.id === 'pil' ? 'Pilin duracağı yer lazım. Önce pil yatağını koy.' : 'Ampul duya takılır. Önce duyu koy.')
    if (e.id === 'kablo' && p.adim < 1) return p.soyle('Önce öbür elemanları yerleştir. Kablolar onları birleştirecek.')
    const l = [...konan, e.id]
    labSes('pop'); setKonan(l); setMesgul(true); p.soyle(e.soz)
    sonra(e.id === 'kablo' ? 2100 : 480, () => {
      labSes(e.id === 'kablo' ? 'ding' : 'cat'); setMesgul(false)
      if (e.id === 'kablo') { p.soyle('Bütün elemanlar birbirine bağlandı. Şimdi anahtarı kapat!'); p.bitir(1) } else if (PARCA.every((x) => l.includes(x))) p.bitir(0)
    })
  }
  const anahtar = (kapat: boolean) => {
    if (mesgul) return
    if (p.adim < 2) return p.soyle(p.adim < 1 ? 'Önce devre elemanlarını tahtaya yerleştir.' : 'Elemanlar bağlı değil. Önce bağlantı kablosuna dokun.')
    if (kapat === kapali) return p.soyle(kapat ? 'Anahtar zaten kapalı, ampul yanıyor.' : 'Anahtar açık, akım geçmiyor. Ampul sönük.')
    setKapali(kapat); setMesgul(true); labSes('cat')
    sonra(300, () => { if (kapat) labSes('buzz') })
    sonra(1100, () => { setMesgul(false); p.soyle(kapat ? 'Devre kapandı, akım dolaşıyor. Ampul yandı!' : 'Devre açıldı, yol koptu. Akım geçemiyor, ampul söndü.'); p.bitir(kapat ? 2 : 3) })
  }
  const denetle = () => {
    if (mesgul) return
    const eksik = PARCA.filter((x) => !var_(x)).map((x) => ELEMAN.find((e) => e.id === x)!.ad)
    p.soyle(eksik.length ? `Eksik: ${eksik.join(', ')}.` : !var_('kablo') ? 'Elemanlar tamam, kablolar eksik.' : kapali ? 'Devre tamam ve kapalı. Akım geçiyor!' : 'Devre tamam ama anahtar açık. Akım geçmiyor.')
  }
  const istek = ['Devre elemanlarını tahtaya yerleştir. Tepsiden birine dokun!', 'Şimdi elemanları bağlantı kablosuyla birleştir.', 'Devren hazır! Anahtarı kapat. Ampul yanacak mı?', 'Işık yandı! Anahtarı açarsan ne olur?', 'Harika! Akım yalnızca kapalı devrede dolaşır.'][Math.min(p.adim, 4)]
  const dugme = 'flex min-w-0 flex-col items-center justify-center rounded-[12px] border-[3px] px-1 text-center text-[clamp(13px,3.400vw,18px)] font-extrabold leading-[1.080] text-[#3a2413] active:scale-95 pc:min-h-0 pc:text-[clamp(13.500px,1.080vw,22px)] ks:min-h-0 ks:text-[12px]'
  const halka = 'border-[#ff9d2e] ring-4 ring-[#ff9d2e]/40'
  const siradaki = (e: Eleman) => !mesgul && !var_(e.id) && (p.adim === 0 ? e.id !== 'kablo' && (!e.once || var_(e.once)) : p.adim === 1)

  return (
    <div className="lab-dik [--tepsi:42vh] relative flex flex-1 flex-col gap-2 gen:block gen:min-h-[480px] gen:overflow-hidden ks:min-h-[250px]">
      <div ref={kadraj.ref} className="relative order-3 max-h-[66vw] min-h-[130px] w-full flex-1 overflow-hidden rounded-[20px] border-[3px] border-[#f0c39b] pc:absolute pc:inset-0 pc:max-h-none pc:min-h-0 pc:rounded-none pc:border-0 ks:absolute ks:bottom-[4%] ks:left-[calc(1.200%+210px)] ks:right-[calc(1.700%+min(168px,21%)+6px)] ks:top-[4%] ks:max-h-none ks:min-h-0 ks:w-auto ks:rounded-[16px]">
        <svg viewBox={kadraj.viewBox} preserveAspectRatio="xMidYMid slice" role="group" aria-label={`Devre tahtası. ${konan.length} eleman yerinde. Ampul ${yanik ? 'yanıyor' : 'sönük'}`} className="absolute inset-0 h-full w-full select-none" fontFamily="Nunito, sans-serif">
          <image href={`${P}masa.webp`} width="1600" height="816" />
          <SahneAlti resim={`${P}masa.webp`} h={816} uzat={kadraj.uzat} />
          <Tahta konan={konan} kapali={kapali} yanik={yanik} koy={koy} cevir={() => anahtar(!kapali)} />
        </svg>
      </div>

      {/* eleman tepsisi ve anahtar düğmeleri: geniş ekranda masanın önünde, telefonda altta, yatay telefonda solda */}
      <div data-yan className={`${bitti ? 'kp:hidden' : ''} relative z-20 order-4 flex flex-col gap-1.5 pc:absolute pc:left-[var(--l)] pc:top-[var(--t)] pc:grid pc:h-[max(var(--h),108px)] pc:w-[var(--w)] pc:grid-cols-[2.150fr_1fr] pc:gap-[1.500%] ks:absolute ks:bottom-[4%] ks:left-[1.200%] ks:top-[4%] ks:w-[204px] ks:rounded-[16px] ks:border-2 ks:border-[#f3cfae] ks:bg-[#fbeedd] ks:p-1.5`} style={kadraj.sigan(KARTLAR)}>
        <section aria-label="Devre elemanları tepsisi" className="grid grid-cols-3 gap-1.5 rounded-[18px] border-[4px] border-[#a86a35] bg-gradient-to-b from-[#ecc48d] to-[#dfae72] p-1.5 shadow-[0_5px_12px_rgba(90,50,20,0.3)] pc:min-h-0 pc:grid-cols-6 pc:gap-[1%] pc:p-[1.200%] ks:min-h-0 ks:flex-[2.200] ks:gap-1 ks:border-2 ks:p-1">
          {ELEMAN.map((e) => (
            <button key={e.id} onClick={() => koy(e)} aria-label={e.ad} className={`relative flex min-h-[70px] [@media(max-height:620px)]:min-h-[60px] min-w-0 flex-col items-center justify-center rounded-[12px] border-[3px] px-0.5 text-center text-[clamp(12.500px,3.200vw,17px)] font-extrabold leading-[1.050] text-[#3a2413] active:scale-95 pc:min-h-0 pc:text-[clamp(12.500px,1vw,20px)] ks:min-h-0 ks:text-[11.500px] ${siradaki(e) ? 'border-[#ff9d2e] bg-[#fff6e2]' : var_(e.id) ? 'border-[#7dba8b] bg-[#eaf6e4]' : 'border-transparent bg-[#fff6e2]/60'}`}>
              <img src={`${P}${e.resim}`} alt="" draggable={false} className="h-[38px] w-auto max-w-[88%] object-contain gen:h-0 gen:min-h-0 gen:w-full gen:flex-1" style={{ opacity: var_(e.id) ? 0.4 : 1 }} />
              <span className="mt-0.5">{e.ad}</span>
              {var_(e.id) && <svg viewBox="0 0 24 24" aria-hidden className="absolute right-0.5 top-0.5 h-[18px] w-[18px]"><circle cx="12" cy="12" r="11" fill="#2f9e5c" /><path d="M6.500 12.500 10.500 16.500 17.500 8" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>}
            </button>
          ))}
        </section>
        <section aria-label="Anahtar" className="grid grid-cols-2 gap-1.5 rounded-[16px] bg-[#fbeedd]/95 p-1.5 shadow-[0_4px_12px_rgba(90,50,20,0.25)] pc:min-h-0 pc:grid-rows-[1.500fr_1fr] pc:gap-[5%] pc:p-[4%] ks:min-h-0 ks:flex-1 ks:gap-1 ks:bg-transparent ks:p-0 ks:shadow-none">
          <button onClick={() => anahtar(true)} aria-label="Anahtarı Kapat" className={`${dugme} min-h-[48px] ${p.adim === 2 && !mesgul ? halka : 'border-[#efd9bd]'} ${kapali ? 'bg-[#ffeccb]' : 'bg-[#fffdf8]'}`}>Anahtarı Kapat<span className="text-[0.840em] font-bold text-[#8a4310]">Işığı yak</span></button>
          <button onClick={() => anahtar(false)} aria-label="Anahtarı Aç" className={`${dugme} min-h-[48px] bg-[#fffdf8] ${p.adim === 3 && !mesgul ? halka : 'border-[#efd9bd]'}`}>Anahtarı Aç<span className="text-[0.840em] font-bold text-[#8a4310]">Işığı söndür</span></button>
          <button onClick={denetle} aria-label="Devreyi Kontrol Et" className={`${dugme} col-span-2 min-h-[38px] border-[#efd9bd] bg-[#fffdf8] ks:hidden [@media(max-height:620px)_and_(orientation:portrait)]:hidden`}>Devreyi Kontrol Et</button>
        </section>
      </div>

      <Rehber
        metin={p.mesaj?.metin ?? istek}
        hata={p.mesaj?.hata}
        tilki={`${P}tilki.webp`}
        okunus={`4 adımın ${Math.min(p.adim, 4)} tanesi bitti`}
        gruplar={[{ baslik: 'DEVRE ELEMANLARI', renk: '#8a4310', maddeler: [[var_('pil'), 'Pili pil yatağına yerleştir'], [var_('ampul'), 'Ampulü duya tak'], [var_('anahtar'), 'Anahtarı koy'], [p.adim > 1, 'Kabloları bağla'], [p.adim > 2, 'Anahtarı kapat, ışığı yak'], [p.adim > 3, 'Anahtarı aç, ışığı söndür']] }]}
        alt={var_('kablo') ? (kapali ? 'Devre kapalı: akım var' : 'Devre açık: akım yok') : 'Devre kuruluyor'}
      />

      <div className={`${bitti ? 'flex' : 'hidden'} z-20 order-5 items-center justify-center pc:absolute pc:bottom-[1.500%] pc:left-[var(--l)] pc:w-[var(--w)] ks:absolute ks:bottom-[calc(4%+7px)] ks:left-[calc(1.200%+216px)] ks:right-[calc(1.700%+min(168px,21%)+12px)]`} style={kadraj.sigan({ x: 240, y: 712, w: 740, h: 80 })}>
        <AnaDugme nabiz onClick={p.sonuca}>Deneyi Tamamla</AnaDugme>
      </div>
    </div>
  )
}

const GIR = { initial: { opacity: 0, y: 130, scale: 0.7 }, animate: { opacity: 1, y: 0, scale: 1 }, transition: { type: 'spring', bounce: 0.25, duration: 0.55 } } as const
function Tahta({ konan, kapali, yanik, koy, cevir }: { konan: Id[]; kapali: boolean; yanik: boolean; koy: (e: Eleman) => void; cevir: () => void }) {
  const var_ = (i: Id) => konan.includes(i)
  const el = (i: Id) => ELEMAN.find((e) => e.id === i)!
  const resim = (i: Id) => { const [x, y, w, h] = el(i).yer; return <motion.g key={i} {...GIR}><image href={`${P}${i}.webp`} x={x} y={y} width={w} height={h} /></motion.g> }
  const bos = (i: Id, x: number, y: number, w: number, h: number, ad: string, r = 14) => !var_(i) && <g key={i} onClick={() => koy(el(i))} className="cursor-pointer"><rect x={x} y={y} width={w} height={h} rx={r} fill="#fff" fillOpacity=".5" stroke="#c08a4c" strokeWidth="3" strokeDasharray="11 8" /><text x={x + w / 2} y={y + h / 2 + 6} textAnchor="middle" fontSize="19" fontWeight="800" fill="#8a5a2a">{ad}</text></g>
  const etiket = (x: number, y: number, g: number, ad: string, alt: string, ok: string, no: [number, number]) => <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pointer-events-none max-[700px]:hidden ks:hidden"><path d={ok} stroke="#6b4a2a" strokeWidth="2.500" fill="none" /><circle cx={no[0]} cy={no[1]} r="4.500" fill="#6b4a2a" /><rect x={x - g / 2} y={y - 22} width={g} height="46" rx="10" fill="#fffaf0" stroke="#e2c6a0" strokeWidth="2" /><text textAnchor="middle" fill="#3a2413"><tspan x={x} y={y - 2} fontSize="18" fontWeight="900">{ad}</tspan><tspan x={x} y={y + 16} fontSize="15" fontWeight="700">{alt}</tspan></text></motion.g>
  return (
    <g>
      <defs>
        <linearGradient id="dv-tahta" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f9e9cf" /><stop offset="1" stopColor="#fdf5e6" /></linearGradient>
        <radialGradient id="dv-isik"><stop offset="0" stopColor="#fff6b8" stopOpacity=".95" /><stop offset=".35" stopColor="#ffe98a" stopOpacity=".55" /><stop offset="1" stopColor="#ffe98a" stopOpacity="0" /></radialGradient>
        <radialGradient id="dv-cam"><stop offset="0" stopColor="#fffde6" /><stop offset=".6" stopColor="#ffec9a" /><stop offset="1" stopColor="#ffdc6e" /></radialGradient>
        <linearGradient id="dv-kol" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e8ecf0" /><stop offset="1" stopColor="#a5adb8" /></linearGradient>
      </defs>
      {/* devre tahtası */}
      <path d="M176 562H1036L1052 552 902 292H300Z" fill="#6b3f1c" opacity=".22" />
      <path d="M180 544H1027V556Q1027 559 1023 559H184Q180 559 180 556Z" fill="#dcb78a" stroke="#7a5230" strokeWidth="2.500" />
      <path d="M309 277H894L1027 544H180Z" fill="url(#dv-tahta)" stroke="#7a5230" strokeWidth="2.500" strokeLinejoin="round" />
      {[[320, 288], [886, 288], [207, 528], [999, 528]].map(([x, y]) => <g key={`${x}${y}`}><ellipse cx={x} cy={y} rx="7.500" ry="5" fill="#b8bec6" stroke="#5d6470" strokeWidth="1.800" /><path d={`M${x - 4} ${y + 2} ${x + 4} ${y - 2}`} stroke="#5d6470" strokeWidth="1.800" /></g>)}
      {bos('duy', 545, 262, 106, 82, 'Duy')}
      {bos('yatak', 506, 440, 184, 70, 'Pil Yatağı')}
      {bos('anahtar', 782, 352, 144, 68, 'Anahtar')}
      <image href={`${P}uc.webp`} x="341" y="312" width="30.400" height="41.400" /><image href={`${P}uc.webp`} x="299.800" y="434.300" width="30.400" height="41.400" />
      {['yatak', 'pil', 'duy', 'anahtar'].filter((i) => var_(i as Id)).map((i) => resim(i as Id))}

      {/* kablolar: sırayla uzanır; akım geçince ışıklı noktalar dolaşır */}
      {var_('kablo') && KABLO.map((k, i) => (
        <g key={k.d} fill="none" strokeLinecap="round" className="pointer-events-none">
          {[[9.5, 0], [6.2, 1], [1.8, 2]].map(([g, r]) => <motion.path key={r} d={k.d} stroke={RENK[k.renk][r]} strokeWidth={g} transform={r === 2 ? 'translate(0 -1.500)' : undefined} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: i * 0.36, duration: 0.4 }} />)}
          {yanik && <motion.path d={k.d} stroke="#ffe35a" strokeWidth="5" strokeDasharray="1 21" animate={{ strokeDashoffset: [0, -22] }} transition={{ duration: 0.55, repeat: Infinity, ease: 'linear' }} />}
        </g>
      ))}

      {/* anahtarın kolu */}
      {var_('anahtar') && (
        <motion.g {...GIR}>
          <g onClick={cevir} className="cursor-pointer"><rect x="780" y="300" width="160" height="120" fill="transparent" />
            <g transform="translate(815.500 370)">
              <motion.g initial={false} animate={{ rotate: kapali ? 0 : -31 }} transition={{ type: 'spring', bounce: 0.3, duration: 0.5 }} style={{ transformBox: 'view-box', transformOrigin: '0px 0px' }}>
                <path d="M-4-6H88V6H-4Q-9 0-4-6Z" fill="url(#dv-kol)" stroke="#3a4250" strokeWidth="2.200" strokeLinejoin="round" /><rect x="84" y="-9.500" width="36" height="19" rx="6" fill="#454b57" stroke="#23272e" strokeWidth="2.200" /><path d="M90-4.500H112" stroke="#8a919e" strokeWidth="2.500" strokeLinecap="round" />
              </motion.g><circle r="4.200" fill="#d9a24a" stroke="#6b4312" strokeWidth="1.800" />
            </g>
          </g>
        </motion.g>
      )}

      {/* ampul */}
      {var_('ampul') && (
        <motion.g {...GIR} className="pointer-events-none">
          <motion.circle cx="597" cy="222" r="118" fill="url(#dv-isik)" initial={false} animate={{ opacity: yanik ? 1 : 0 }} />
          <path d="M578 272H616V281L613 284 616 288 611 296H583L578 288 581 284 578 281Z" fill="#aeb4bb" stroke="#4b525c" strokeWidth="2.200" strokeLinejoin="round" /><path d="M579 280H615M580 288H614" stroke="#6b7480" strokeWidth="1.800" />
          <path d="M597 180A41 41 0 0 1 638 221C638 243 621 249 618 273H576C573 249 556 243 556 221A41 41 0 0 1 597 180Z" fill={yanik ? 'url(#dv-cam)' : '#e9f1f3'} fillOpacity={yanik ? 1 : 0.78} stroke={yanik ? '#c98f33' : '#6d7c86'} strokeWidth="2.800" />
          <path d="M589 272 582 226 590 233 597 224 604 233 612 226 605 272" fill="none" stroke={yanik ? '#e08a1c' : '#8a939b'} strokeWidth="2.200" strokeLinejoin="round" /><path d="M568 212C571 203 576 197 584 194" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
          {yanik && <motion.g stroke="#fff1a0" strokeWidth="5" strokeLinecap="round" animate={{ opacity: [0.55, 1, 0.55] }} transition={{ duration: 1.6, repeat: Infinity }}>{[-150, -120, -90, -60, -30, 0, 180].map((a) => { const r = (a * Math.PI) / 180; return <path key={a} d={`M${597 + Math.cos(r) * 53} ${221 + Math.sin(r) * 53}L${597 + Math.cos(r) * 68} ${221 + Math.sin(r) * 68}`} /> })}</motion.g>}
        </motion.g>
      )}
      {var_('duy') && bos('ampul', 556, 178, 82, 92, 'Ampul', 40)}
      {var_('yatak') && bos('pil', 526, 450, 142, 40, 'Pil', 10)}

      {var_('ampul') && etiket(468, 212, 100, 'Ampul', 'Işık verir', 'M518 216 548 222', [550, 222])}
      {var_('duy') && etiket(598, 372, 110, 'Duy', 'Ampul yuvası', 'M598 350V340', [598, 338])}
      {var_('anahtar') && etiket(1030, 294, 156, 'Anahtar', 'Açıp kapatır', 'M952 300 912 338', [910, 340])}
      {var_('kablo') && etiket(992, 492, 176, 'Bağlantı Kablosu', 'Akımı iletir', 'M904 486 872 468', [870, 466])}
      {var_('kablo') && <g className="pointer-events-none max-[700px]:hidden ks:hidden"><rect x="958" y="352" width="190" height="50" rx="10" fill={yanik ? '#dff3df' : '#f6e9e2'} stroke={yanik ? '#3f9d5b' : '#c9826c'} strokeWidth="2.500" /><text textAnchor="middle" fill={yanik ? '#1e6b38' : '#93402a'} fontWeight="900"><tspan x="1053" y="373" fontSize="17">{yanik ? 'Devre Kapalı' : 'Devre Açık'}</tspan><tspan x="1053" y="392" fontSize="15">{yanik ? 'Akım geçiyor' : 'Akım geçmiyor'}</tspan></text></g>}
    </g>
  )
}
