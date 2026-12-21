/**
 * 12. DENEY — İtme ve Çekme Kuvveti (referans: docs/reference/lab-12-kuvvet.jpg)
 * Arabaya ağırlık konur, yayla itilir, dinamometreyle çekilir; kuvvet değişince alınan yol karşılaştırılır.
 * Sahne koordinatı referansın 1600 px'lik görünümüdür (y − 84). Oda, eller ve ağırlıklar scripts/art/lab-12-kuvvet.py ile kesilir; araba, yay ve dinamometre burada çizilir.
 */
import { motion } from 'framer-motion'
import { useState, type ReactNode } from 'react'
import { AnaDugme } from '../DeneyDuzeni'
import { useSonra } from '../parcalar'
import { labSes } from '../soundEffects'
import type { YeniDeneyProps } from './Fasulye'
import { useKadraj } from './kadraj'
import { Rehber } from './Rehber'
import { SahneAlti } from './SahneAlti'

const P = '/assets/art/lab/12/'
type Yuzey = 'ahsap' | 'hali' | 'cam'
type Tur = 'it' | 'cek'
interface Kayit { kuvvet: number; cm: number; agirlik: number; yuzey: Yuzey }
const AGIRLIK = [50, 100, 200]
const YUZEY: { id: Yuzey; ad: string; kayma: number; renk: string }[] = [
  { id: 'ahsap', ad: 'Ahşap', kayma: 0.7, renk: 'linear-gradient(170deg,#dba062,#c4843f)' },
  { id: 'hali', ad: 'Halı', kayma: 0.4, renk: 'radial-gradient(#b7a48c 18%,transparent 20%) 0 0/6px 6px,#dccdb6' },
  { id: 'cam', ad: 'Cam', kayma: 1, renk: 'linear-gradient(125deg,#c9e3f3 35%,#f2faff 36% 48%,#c9e3f3 49% 60%,#f2faff 61% 66%,#c9e3f3 67%)' },
]
const KUVVET = [{ n: 2, ad: 'Az', renk: '#ffdca0', boy: 48 }, { n: 4, ad: 'Orta', renk: '#ffbd5e', boy: 70 }, { n: 6, ad: 'Güçlü', renk: '#f88f35', boy: 100 }]
/** alınan yol: kuvvetle artar, yükle ve pürüzle azalır */
const yolHesapla = (kuvvet: number, agirlik: number, yuzey: Yuzey) => Math.round((36 * (kuvvet / 6) * YUZEY.find((y) => y.id === yuzey)!.kayma) / (1 + agirlik / 300))
const KARTLAR = { x: 226, y: 512, w: 954, h: 130 }
/** 1 cm kaç sahne birimi (cetvelle aynı) */
const CM = 9.1

export function KuvvetDeneyi(p: YeniDeneyProps) {
  const [agirlik, setAgirlik] = useState(0)
  const [yuzey, setYuzey] = useState<Yuzey>('ahsap')
  const [kuvvet, setKuvvet] = useState(4)
  const [yol, setYol] = useState(0)
  const [hareket, setHareket] = useState<Tur | null>(null)
  const [kayit, setKayit] = useState<Partial<Record<Tur, Kayit>>>({})
  const sonra = useSonra()
  const kadraj = useKadraj({ w: 1600, h: 816 }, { x: 96, y: 236, w: 1000, h: 290 }, false, 1220, { x: 8, w: 1304 })
  const bitti = p.adim >= 4

  const uygula = (tur: Tur) => {
    if (hareket) return
    if (p.adim === 0) return p.soyle('Önce arabaya bir ağırlık ekle.')
    if (p.adim === 1 && tur === 'cek') return p.soyle('Önce yayı itelim. Sonra ipi çekeceğiz.')
    if (p.adim === 2 && tur === 'it') return p.soyle('İtmeyi denedin. Şimdi ipi çek!')
    const cm = yolHesapla(kuvvet, agirlik, yuzey)
    const once = kayit[tur]
    const adim = p.adim
    const basla = tur === 'it' ? 260 : 650
    setHareket(tur)
    labSes('pop')
    sonra(basla, () => setYol(cm))
    sonra(basla + 1050, () => {
      labSes('ding')
      setKayit((k) => ({ ...k, [tur]: { kuvvet, cm, agirlik, yuzey } }))
      const ayni = once && once.agirlik === agirlik && once.yuzey === yuzey
      if (adim === 1) { p.soyle(`İttik, araba bizden uzaklaştı: ${cm} cm!`); p.bitir(1) }
      else if (adim === 2) { p.soyle(`Çektik, araba bize yaklaştı: ${cm} cm!`); p.bitir(2) }
      else if (adim === 3 && once && ayni && once.kuvvet !== kuvvet) { p.soyle(`${once.kuvvet} N ile ${once.cm} cm, ${kuvvet} N ile ${cm} cm. Kuvvet büyüyünce yol uzuyor!`); p.bitir(3) }
      else if (adim === 3) p.soyle(once && !ayni ? 'Yalnızca kuvveti değiştir ki sonucu doğru karşılaştıralım.' : `${cm} cm gitti. Şimdi başka bir kuvvet seçip yeniden dene.`)
      else p.soyle(`Araba ${cm} cm gitti.`)
    })
    sonra(basla + 2100, () => { setYol(0); setHareket(null) })
  }
  const agirlikSec = (g: number) => {
    if (hareket) return
    labSes('pop')
    setAgirlik(agirlik === g ? 0 : g)
    if (agirlik !== g) p.bitir(0)
  }
  const istek = ['Arabaya bir ağırlık ekleyelim. Birini seç!', '“Yayı İt!” düğmesine dokun. Araba ne kadar gidecek?', 'Şimdi ipi çek! Dinamometre kuvveti gösterir.', 'Başka bir kuvvet seç, yeniden dene. Yol değişecek mi?', 'Harika! İtme ve çekme kuvvetini ölçtün.'][Math.min(p.adim, 4)]
  const veri = (t: Tur) => (kayit[t] ? `${kayit[t].kuvvet} N → ${kayit[t].cm} cm` : '—')
  const eylem = (t: Tur, ad: string, sira: boolean) => (
    <motion.button onClick={() => uygula(t)} disabled={!!hareket} animate={sira && !hareket ? { scale: [1, 1.05, 1] } : { scale: 1 }} transition={sira && !hareket ? { duration: 1.1, repeat: Infinity } : undefined} aria-label={ad} className="flex min-h-[50px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-[14px] border-[3px] border-[#fff0c4] bg-gradient-to-b from-[#ffd873] to-[#f5a92c] px-[clamp(12px,1.500vw,30px)] text-[clamp(17px,1.450vw,28px)] font-extrabold text-[#5b3212] shadow-[0_4px_0_#c97f1c,0_8px_16px_rgba(120,70,20,0.3)] disabled:opacity-70 disabled:saturate-50 pc:flex-none ks:min-h-[42px] ks:text-[15px]">
      {ad}<svg viewBox="0 0 30 20" aria-hidden className="h-[0.900em]" fill="#fff8ea" stroke="#5b3212" strokeWidth="2" strokeLinejoin="round"><path d="M2 7H17V2L28 10 17 18V13H2Z" /></svg>
    </motion.button>
  )

  return (
    <div className="lab-dik [--tepsi:38vh] relative flex flex-1 flex-col gap-2 gen:block gen:min-h-[480px] gen:overflow-hidden ks:min-h-[250px]">
      <div ref={kadraj.ref} className="relative order-3 max-h-[61vw] min-h-[150px] w-full flex-1 overflow-hidden rounded-[20px] border-[3px] border-[#f0c39b] pc:absolute pc:inset-0 pc:max-h-none pc:min-h-0 pc:rounded-none pc:border-0 ks:absolute ks:bottom-[4%] ks:left-[calc(1.200%+210px)] ks:right-[calc(1.700%+min(168px,21%)+6px)] ks:top-[4%] ks:max-h-none ks:min-h-0 ks:w-auto ks:rounded-[16px]">
        <svg viewBox={kadraj.viewBox} preserveAspectRatio="xMidYMid slice" role="group" aria-label={`Ölçüm pistinde araba. Yük ${agirlik} gram, kuvvet ${kuvvet} newton, gidilen yol ${yol} santimetre`} className="absolute inset-0 h-full w-full select-none" fontFamily="Nunito, sans-serif">
          <image href={`${P}lab.webp`} width="1600" height="816" />
          <SahneAlti resim={`${P}lab.webp`} h={816} uzat={kadraj.uzat} />
          <Duzenek agirlik={agirlik} yuzey={yuzey} kuvvet={kuvvet} yol={yol} hareket={hareket} />
        </svg>
      </div>

      {/* seçim kartları: geniş ekranda masanın üstünde, telefonda sahnenin altında satır satır, yatay telefonda solda */}
      <div data-yan className="relative z-20 order-4 flex flex-col gap-1.5 pc:absolute pc:left-[var(--l)] pc:top-[var(--t)] pc:grid pc:h-[max(var(--h),112px)] pc:w-[var(--w)] pc:grid-cols-4 pc:gap-[1.500%] ks:absolute ks:bottom-[4%] ks:left-[1.200%] ks:top-[4%] ks:w-[204px] ks:justify-between ks:rounded-[16px] ks:border-2 ks:border-[#f3cfae] ks:bg-[#fbeedd] ks:p-1.5" style={kadraj.sigan(KARTLAR, 78)}>
        <Kart baslik="Ağırlık Ekle">{AGIRLIK.map((g, i) => <Secenek key={g} ad={`${g} gram`} yazi={`${g} g`} secili={agirlik === g} sec={() => agirlikSec(g)}><img src={`${P}ag${g}.webp`} alt="" draggable={false} className="max-h-full max-w-full object-contain" style={{ height: `${[64, 82, 100][i]}%` }} /></Secenek>)}</Kart>
        <Kart baslik="Yüzey Seç">{YUZEY.map((y) => <Secenek key={y.id} ad={y.ad} yazi={y.ad} secili={yuzey === y.id} sec={() => { if (!hareket) { labSes('pop'); setYuzey(y.id) } }}><span className="h-[78%] w-full rounded-[8px] border-2 border-[#8b6a48]/70" style={{ background: y.renk }} /></Secenek>)}</Kart>
        <Kart baslik="Kuvvet Seç">{KUVVET.map((k) => <Secenek key={k.n} ad={k.ad} yazi={k.ad} secili={kuvvet === k.n} sec={() => { if (!hareket) { labSes('pop'); setKuvvet(k.n) } }}><span className="w-full rounded-[8px] border-2 border-[#c9772a]" style={{ background: k.renk, height: `${k.boy}%` }} /></Secenek>)}</Kart>
        <section aria-label="Deney verileri" className="flex items-center justify-between gap-2 rounded-[14px] border-[3px] border-[#4a5365] bg-[#fffdf6] px-2.5 py-1 text-[clamp(13px,2.200vw,17px)] font-bold leading-snug text-[#3a2413] shadow-[0_4px_10px_rgba(90,50,20,0.25)] pc:flex-col pc:items-start pc:justify-center pc:gap-[4%] pc:text-[clamp(12.500px,1vw,20px)] ks:gap-1 ks:px-1.5 ks:text-[11px]">
          <h3 className="hidden font-extrabold text-[#8a4310] pc:block">Deney Verileri</h3>
          <p>İtme: <b className="whitespace-nowrap">{veri('it')}</b></p><p>Çekme: <b className="whitespace-nowrap">{veri('cek')}</b></p>
        </section>
      </div>

      <Rehber
        metin={p.mesaj?.metin ?? istek}
        hata={p.mesaj?.hata}
        tilki={`${P}tilki.webp`}
        okunus={`4 adımın ${Math.min(p.adim, 4)} tanesi bitti`}
        gruplar={[{ baslik: 'DENEY ADIMLARI', renk: '#8a4310', maddeler: [[p.adim > 0, 'Arabaya ağırlık ekle'], [p.adim > 1, 'İtme kuvveti uygula'], [p.adim > 2, 'Çekme kuvveti uygula'], [p.adim > 3, 'Kuvveti değiştir, yolu karşılaştır']] }]}
        alt={`${Math.min(p.adim, 4)}/4 adım bitti`}
      />

      <div className="z-20 order-5 flex flex-wrap items-center justify-center gap-2 pc:absolute pc:bottom-[1.500%] pc:left-[var(--l)] pc:w-[var(--w)] pc:flex-nowrap pc:gap-[2%] ks:absolute ks:bottom-[calc(4%+7px)] ks:left-[calc(1.200%+216px)] ks:right-[calc(1.700%+min(168px,21%)+12px)]" style={kadraj.sigan(KARTLAR)}>
        <div className={`${bitti ? 'hidden' : 'flex'} w-full gap-2 pc:flex pc:w-auto pc:gap-3`}>{eylem('it', 'Yayı İt!', p.adim === 1)}{eylem('cek', 'İpi Çek!', p.adim === 2)}</div>
        <div className={bitti ? '' : 'hidden'}><AnaDugme nabiz onClick={p.sonuca}>Deneyi Tamamla</AnaDugme></div>
      </div>
    </div>
  )
}

function Kart({ baslik, children }: { baslik: string; children: ReactNode }) {
  return (
    <section role="group" aria-label={baslik} className="flex min-h-0 items-center gap-2 rounded-[14px] bg-[#fffaf0] px-2.5 py-1 shadow-[0_4px_10px_rgba(90,50,20,0.22)] pc:flex-col pc:items-stretch pc:gap-[3%] pc:px-[5%] pc:py-[3.500%] ks:flex-1 ks:flex-col ks:items-stretch ks:gap-0 ks:px-1.5 ks:py-0.5">
      <h3 className="w-[25%] shrink-0 text-[clamp(13px,2.200vw,18px)] font-extrabold leading-tight text-[#3a2413] pc:w-auto pc:text-[clamp(13px,1.080vw,22px)] ks:w-auto ks:text-[11.500px]">{baslik}</h3>
      <div className="grid h-[56px] min-h-0 flex-1 grid-cols-3 gap-1.5 pc:h-auto ks:h-auto ks:gap-1">{children}</div>
    </section>
  )
}
function Secenek({ ad, yazi, secili, sec, children }: { ad: string; yazi: string; secili: boolean; sec: () => void; children: ReactNode }) {
  return (
    <button onClick={sec} aria-label={ad} aria-pressed={secili} className={`flex min-h-0 min-w-0 flex-col items-center rounded-[10px] border-2 px-[5%] py-[2px] active:scale-95 ${secili ? 'border-[#f08a1c] bg-[#ffeccb] shadow-[0_0_0_2px_rgba(255,160,50,.4)]' : 'border-[#f3e2cb] bg-white/60'}`}>
      <span className="flex min-h-0 w-full flex-1 items-end justify-center pt-[2px]">{children}</span>
      <span className="whitespace-nowrap text-[clamp(11.500px,1.900vw,15px)] font-bold leading-tight tracking-[-0.03em] text-[#3a2413] pc:text-[clamp(11.500px,0.880vw,18px)] ks:text-[11px]">{yazi}</span>
    </button>
  )
}

const CELIK = '#46505f'
function Duzenek({ agirlik, yuzey, kuvvet, yol, hareket }: { agirlik: number; yuzey: Yuzey; kuvvet: number; yol: number; hareket: Tur | null }) {
  const it = hareket === 'it', cek = hareket === 'cek'
  const git = { duration: yol ? 1 : 0.45, ease: 'easeOut' as const }
  const pist = 'M170 393H1085L1113 435H153Z'
  const olcek = (n: number) => 1052 + n * 15
  const cekis = cek ? kuvvet : 0
  const etiket = (x: number, y: number, g: number, yazi: string, ok: string) => <g className="max-[700px]:hidden"><path d={ok} stroke="#5a3a1c" strokeWidth="2.500" fill="none" strokeLinecap="round" /><rect x={x - g / 2} y={y - 22} width={g} height="34" rx="10" fill="#fffaf0" opacity=".93" /><text x={x} y={y + 2} textAnchor="middle" fontSize="19" fontWeight="800" fill="#3a2413">{yazi}</text></g>
  return (
    <g>
      <defs>
        <linearGradient id="kv-celik" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dfe4ec" /><stop offset=".5" stopColor="#aab2c0" /><stop offset="1" stopColor="#8b94a5" /></linearGradient>
        <linearGradient id="kv-tahta" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dfa468" /><stop offset="1" stopColor="#c07c3e" /></linearGradient>
        <linearGradient id="kv-cam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".85" /><stop offset=".5" stopColor="#dcecf4" stopOpacity=".75" /><stop offset="1" stopColor="#b9d0dd" stopOpacity=".85" /></linearGradient>
        <linearGradient id="kv-ok" x1="0" x2="1"><stop offset="0" stopColor="#ff9a3c" stopOpacity="0" /><stop offset=".4" stopColor="#ff9a3c" /></linearGradient>
        <linearGradient id="kv-ten" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2c5a1" /><stop offset="1" stopColor="#e0a680" /></linearGradient>
        <pattern id="kv-hali" width="9" height="7" patternUnits="userSpaceOnUse"><rect width="9" height="7" fill="#dccdb6" /><circle cx="2" cy="2" r="1.300" fill="#b7a48c" /><circle cx="6.500" cy="5" r="1.300" fill="#c3b198" /></pattern>
        <clipPath id="kv-pist"><path d={pist} /></clipPath>
      </defs>
      {[[323, 'İTME KUVVETİ', 198], [951, 'ÇEKME KUVVETİ', 220]].map(([x, y, g]) => <g key={y} className="max-[700px]:hidden"><rect x={+x - +g / 2} y="133" width={g} height="44" rx="9" fill="#ffdc98" stroke="#e39a3a" strokeWidth="2.500" /><text x={x} y="163" textAnchor="middle" fontSize="23" fontWeight="900" fill="#4a2a10">{y}</text></g>)}
      {/* pistin yüzeyi */}
      <path d={pist} fill={yuzey === 'ahsap' ? '#d9a066' : yuzey === 'cam' ? '#cfe6f3' : 'url(#kv-hali)'} stroke={CELIK} strokeWidth="2.500" strokeLinejoin="round" />
      <g clipPath="url(#kv-pist)" fill="none">
        {yuzey === 'ahsap' && <path d="M150 404Q400 398 640 405T1120 402M150 415Q360 421 600 414T1120 417M150 427Q440 421 760 428T1120 425" stroke="#b97c42" strokeWidth="1.800" />}
        {yuzey === 'cam' && [230, 480, 760, 1000].map((x) => <path key={x} d={`M${x} 436 ${x + 44} 392H${x + 74}L${x + 30} 436Z`} fill="#fff" opacity=".6" />)}
      </g>
      {/* yaylı itme düzeneği */}
      {etiket(262, 292, 196, 'Yaylı İtme Düzeneği', 'M250 304 254 334')}
      <motion.g initial={false} animate={{ x: it ? [0, 26, 26, 0] : 0 }} transition={{ duration: 1.1, times: [0, 0.2, 0.7, 1] }}>
        <path d="M150 366H320V379H150Z" fill="url(#kv-celik)" stroke={CELIK} strokeWidth="2" /><rect x="314" y="358" width="9" height="29" rx="4" fill="url(#kv-celik)" stroke={CELIK} strokeWidth="2" />
        <path d="M128 365H150V380H128Z" fill="#f0932f" stroke="#8d4f12" strokeWidth="2" /><ellipse cx="128" cy="372" rx="10" ry="20" fill="#ffab4a" stroke="#8d4f12" strokeWidth="2.500" />
      </motion.g>
      {[[168, 'a'], [290, 'b']].map(([x, k]) => <g key={k} stroke={CELIK} strokeWidth="2.500" strokeLinejoin="round"><path d={`M${+x + 11} 356 ${+x + 31} 338V416L${+x + 11} 436Z`} fill="#8f98a8" /><path d={`M${x} 356H${+x + 12}V436H${x}Z`} fill="url(#kv-celik)" /><path d={`M${x} 356 ${+x + 20} 338H${+x + 31}L${+x + 12} 356Z`} fill="#e6eaf0" /></g>)}
      <motion.g initial={false} animate={{ scaleX: it ? [1, 0.72, 1.04, 1] : 1 }} transition={{ duration: 0.7, times: [0, 0.35, 0.6, 1] }} style={{ originX: 1, originY: 0.5 }}>{Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx={208 + i * 11} cy="372" rx="7" ry="19" fill="none" stroke={i % 2 ? '#7c8596' : '#5d6675'} strokeWidth="3.500" />)}</motion.g>
      <motion.g initial={false} animate={{ x: it ? [0, 26, 26, 0] : 0 }} transition={{ duration: 1.1, times: [0, 0.2, 0.7, 1] }}><path d="M2 270-300 190V250L2 317Z" fill="url(#kv-ten)" /><image href={`${P}el-sol.webp`} x="0" y="266" width="152" height="110" /></motion.g>
      {/* dinamometre ve el: çekerken arabaya bağlanır */}
      <motion.g initial={false} animate={{ x: cek ? -340 + yol * CM : 0 }} transition={yol ? git : { duration: 0.5, ease: 'easeInOut' }}>
        {etiket(1066, 312, 130, 'Dinamometre', 'M1066 324V342')}
        <path d="M896 371H950" stroke="#a8763d" strokeWidth="6" strokeLinecap="round" /><path d="M896 371H950" stroke="#dcb678" strokeWidth="3" strokeDasharray="5 4" /><circle cx="892" cy="371" r="7" fill="none" stroke={CELIK} strokeWidth="3.500" />
        <circle cx="962" cy="371" r="12" fill="none" stroke="#6b7484" strokeWidth="5" /><path d="M972 366H990V376H972ZM1150 366H1180V376H1150Z" fill="url(#kv-celik)" stroke={CELIK} strokeWidth="2" />
        <rect x="986" y="345" width="168" height="52" rx="8" fill="url(#kv-cam)" stroke={CELIK} strokeWidth="2.500" />
        <motion.path initial={false} d={yayYolu(998, olcek(cekis))} animate={{ d: yayYolu(998, olcek(cekis)) }} transition={{ duration: 0.4 }} fill="none" stroke="#6b7484" strokeWidth="3" strokeLinejoin="round" />
        {[0, 2, 4, 6].map((n) => <g key={n}><path d={`M${olcek(n)} 382V392`} stroke="#3a2413" strokeWidth="2" /><text x={olcek(n)} y="360" textAnchor="middle" fontSize="14" fontWeight="800" fill="#3a2413">{n}</text></g>)}{[1, 3, 5].map((n) => <path key={n} d={`M${olcek(n)} 386V392`} stroke="#3a2413" strokeWidth="1.500" />)}
        <motion.rect initial={false} animate={{ x: olcek(cekis) - 2 }} transition={{ duration: 0.4 }} y="364" width="5" height="22" rx="2" fill="#e0342b" />
        <rect x="980" y="342" width="10" height="58" rx="4" fill="url(#kv-celik)" stroke={CELIK} strokeWidth="2" /><rect x="1149" y="342" width="10" height="58" rx="4" fill="url(#kv-celik)" stroke={CELIK} strokeWidth="2" />
        <circle cx="1194" cy="370" r="17" fill="none" stroke="#6b7484" strokeWidth="6" /><path d="M1309 357.700 1900 440V500L1309 404Z" fill="url(#kv-ten)" /><image href={`${P}el-sag.webp`} x="1193" y="324" width="118" height="88" />
      </motion.g>
      {/* araba */}
      <motion.g initial={false} animate={{ x: 326 + yol * CM }} transition={git}>
        <ellipse cx="112" cy="430" rx="112" ry="7" fill="#3a2413" opacity=".25" />
        <ellipse cx="44" cy="353" rx="24" ry="10" fill="#3f4147" /><ellipse cx="180" cy="353" rx="24" ry="10" fill="#3f4147" />
        <path d="M14 356H214L224 384H0Z" fill="#e9b67c" stroke="#7a4a1c" strokeWidth="2.500" strokeLinejoin="round" /><path d="M0 384H224V406Q224 410 220 410H4Q0 410 0 406Z" fill="url(#kv-tahta)" stroke="#7a4a1c" strokeWidth="2.500" /><path d="M8 393Q60 389 110 394T216 392" fill="none" stroke="#a8642f" strokeWidth="1.500" />
        <path d="M66 338H160L171 364H54Z" fill="#7f8898" stroke={CELIK} strokeWidth="2.500" strokeLinejoin="round" />
        {agirlik > 0 && <motion.image key={agirlik} href={`${P}ag${agirlik}.webp`} x="72" y={362 - (agirlik === 50 ? 42 : agirlik === 100 ? 54 : 66)} width="80" height={agirlik === 50 ? 42 : agirlik === 100 ? 54 : 66} preserveAspectRatio="xMidYMax meet" initial={{ y: -50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: 'spring', bounce: 0.35 }} />}
        <rect x="53" y="360" width="119" height="16" rx="3" fill="url(#kv-celik)" stroke={CELIK} strokeWidth="2.500" />
        <circle cx="231" cy="371" r="7" fill="none" stroke={CELIK} strokeWidth="3.500" />
        {[36, 188].map((x) => (
          <g key={x} transform={`translate(${x} 406)`}><circle r="26" fill="#3b3d42" stroke="#1f2023" strokeWidth="2" /><motion.g initial={false} animate={{ rotate: yol * 20 }} transition={git} style={{ originX: 0.5, originY: 0.5 }}><circle r="15" fill="#cfd5de" stroke="#6b7484" strokeWidth="2" /><path d="M0-12V-7M0 12V7M-12 0H-7M12 0H7" stroke="#8b94a5" strokeWidth="3" strokeLinecap="round" /></motion.g><circle r="4.500" fill="#8b94a5" stroke={CELIK} strokeWidth="1.500" /></g>
        ))}
        {hareket && <g><path d="M20 278H132V266L166 286 132 306V294H20Z" fill="url(#kv-ok)" stroke="none" /><path d="M-4 370H-60M-10 386H-46M-8 354H-40" stroke="#5d6675" strokeWidth="3" strokeLinecap="round" opacity={yol && it ? 0.8 : 0} /></g>}
        <g transform={`translate(112 ${hareket ? 244 : 262})`}><rect x="-72" y="-24" width="144" height="38" rx="11" fill="#fffaf0" stroke="#e9a85c" strokeWidth="2.500" /><text y="3" textAnchor="middle" fontSize="23" fontWeight="900" fill="#6b3410">{yol && hareket ? `Yol: ${yol} cm` : `Kuvvet: ${kuvvet} N`}</text></g>
      </motion.g>
    </g>
  )
}
/** dinamometrenin içindeki yay: kuvvet arttıkça uzar */
function yayYolu(a: number, b: number) {
  const n = 10, d = (b - a - 8) / n
  return `M${a} 374H${a + 4}` + Array.from({ length: n }, (_, i) => `L${(a + 4 + d * (i + 0.5)).toFixed(1)} ${i % 2 ? 386 : 366}`).join('') + `L${b} 374`
}
