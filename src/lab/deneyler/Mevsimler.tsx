/**
 * 7. DENEY — Mevsimler ve Giyinme (referans: docs/reference/lab-07-valizler.png)
 * Dört mevsim valizi: 12 giysi ve eşya uygun mevsimin valizine yerleştirilir. Parçalar scripts/art/lab-07-mevsimler.py ile kesilir.
 * Sahne koordinatı referansın 1354 px'lik görünümüdür (x − 3, y − 1).
 */
import { motion } from 'framer-motion'
import { useState, type ReactNode } from 'react'
import { AnaDugme } from '../DeneyDuzeni'
import { Hedef, Tasi, TasimaAlani } from '../parcalar'
import { labSes } from '../soundEffects'
import type { YeniDeneyProps } from './Fasulye'
import { useKadraj } from './kadraj'
import { Rehber } from './Rehber'

const P = '/assets/art/lab/07/'
type MevsimId = 'ilkbahar' | 'sonbahar' | 'yaz' | 'kis'
interface Mevsim { id: MevsimId; ad: string; derece: number; kac: number; renk: [string, string]; istek: string; bitti: string }
/** masadaki sıra (referanstaki gibi) */
const MEVSIM: Mevsim[] = [
  { id: 'ilkbahar', ad: 'İlkbahar', derece: 15, kac: 2, renk: ['#fbdbe6', '#ec9dbb'], istek: 'İlkbaharda hava bazen yağmurlu, bazen serindir. Valize ne koyalım?', bitti: 'İlkbahar valizi hazır! Yağmura ve serin havaya karşı önlem aldık.' },
  { id: 'sonbahar', ad: 'Sonbahar', derece: 12, kac: 2, renk: ['#fbdcbb', '#e79a52'], istek: 'Sonbaharda hava serinler, yağmur yağar. Valize ne koyalım?', bitti: 'Sonbahar valizi hazır! Serin ve yağmurlu günlere hazırız.' },
  { id: 'yaz', ad: 'Yaz', derece: 25, kac: 4, renk: ['#ffecac', '#eeb934'], istek: 'Yaz tatiline çıkıyoruz! Yazın kullandığımız eşyaları Yaz valizine taşı.', bitti: 'Yaz valizi hazır! İnce giysiler serin tutar, şapka güneşten korur.' },
  { id: 'kis', ad: 'Kış', derece: -5, kac: 4, renk: ['#d8ecfb', '#86b9e2'], istek: 'Kışın hava çok soğuk! Bizi sıcak tutan eşyaları Kış valizine taşı.', bitti: 'Kış valizi hazır! Kalın giysiler vücudumuzun ısısını korur.' },
]
/** hazırlama sırası */
const SIRA: MevsimId[] = ['yaz', 'sonbahar', 'kis', 'ilkbahar']
const ORTA: MevsimId[] = ['ilkbahar', 'sonbahar']
/** İlkbahar ve sonbaharda hava benzer: dört eşya ikisine de uyar */
const ESYA: { id: string; ad: string; uygun: MevsimId[]; ipucu: string }[] = [
  { id: 'gozluk', ad: 'Güneş Gözlüğü', uygun: ['yaz'], ipucu: 'Güneş gözlüğü gözlerimizi parlak yaz güneşinden korur.' },
  { id: 'sort', ad: 'Şort', uygun: ['yaz'], ipucu: 'Şort incedir ve kısadır. Onu sıcak havada giyeriz.' },
  { id: 'mayo', ad: 'Mayo', uygun: ['yaz'], ipucu: 'Mayoyu yazın denizde ve havuzda giyeriz.' },
  { id: 'sapka', ad: 'Güneş Şapkası', uygun: ['yaz'], ipucu: 'Güneş şapkası başımızı yaz güneşinden korur.' },
  { id: 'atki', ad: 'Atkı ve Bere', uygun: ['kis'], ipucu: 'Atkı ve bere bizi en soğuk mevsimde sıcak tutar.' },
  { id: 'mont', ad: 'Kalın Mont', uygun: ['kis'], ipucu: 'Kalın mont en soğuk mevsim içindir.' },
  { id: 'bot', ad: 'Kar Botu', uygun: ['kis'], ipucu: 'Kar botunu kar yağınca giyeriz.' },
  { id: 'yagmurluk', ad: 'Yağmurluk', uygun: ORTA, ipucu: 'Yağmurluk yağmurlu ve serin mevsimler içindir.' },
  { id: 'semsiye', ad: 'Şemsiye', uygun: ORTA, ipucu: 'Şemsiyeyi en çok yağmurlu mevsimlerde kullanırız.' },
  { id: 'hirka', ad: 'Hırka', uygun: ORTA, ipucu: 'Hırka ne çok kalın ne çok incedir. Serin mevsimlerde giyeriz.' },
  { id: 'ayakkabi', ad: 'Spor Ayakkabı', uygun: ORTA, ipucu: 'Spor ayakkabı serin günlerde ayaklarımızı korur.' },
  { id: 'eldiven', ad: 'Kar Eldiveni', uygun: ['kis'], ipucu: 'Kar eldiveni ellerimizi karda sıcak tutar.' },
]
const VALIZLER = { x: 246, y: 226, w: 854, h: 238 }
const TEPSI = { x: 180, y: 486, w: 950, h: 98 }
const PANO = { x: 424, y: 48, w: 506, h: 158 }

export function MevsimlerDeneyi(p: YeniDeneyProps) {
  const [yer, setYer] = useState<Record<string, MevsimId>>({})
  const [secili, setSecili] = useState<MevsimId>('yaz')
  const kadraj = useKadraj({ w: 1351, h: 656 }, { x: 250, y: 0, w: 850, h: 656 })
  const icinde = (m: MevsimId, y = yer) => ESYA.filter((e) => y[e.id] === m)
  const dolu = (m: Mevsim, y = yer) => icinde(m.id, y).length === m.kac
  const bul = (id: MevsimId) => MEVSIM.find((m) => m.id === id)!
  const biten = MEVSIM.filter((m) => dolu(m)).length
  const bitti = biten === MEVSIM.length
  const aktif = bul(secili)

  const birak = (id: string, hedef: string) => {
    const e = ESYA.find((x) => x.id === id)!
    const m = bul(hedef as MevsimId)
    if (yer[id]) return
    if (!e.uygun.includes(m.id)) return p.hata(e.ipucu)
    if (dolu(m)) return p.soyle(`${m.ad} valizi doldu. Bunu ${bul(e.uygun.find((u) => u !== m.id) ?? m.id).ad} valizine koy.`)
    const yeni = { ...yer, [id]: m.id }
    setYer(yeni)
    labSes('ding')
    if (!dolu(m, yeni)) {
      setSecili(m.id)
      return p.soyle(`${e.ad} tam yerinde! ${m.ad} valizine ${m.kac - icinde(m.id, yeni).length} eşya daha koy.`)
    }
    p.soyle(m.bitti)
    p.bitir(MEVSIM.filter((x) => dolu(x, yeni)).length - 1)
    setSecili(SIRA.find((s) => !dolu(bul(s), yeni)) ?? m.id)
  }
  const sec = (m: Mevsim) => {
    labSes('pop')
    setSecili(m.id)
    p.soyle(dolu(m) ? m.bitti : m.istek)
  }
  const metin = p.mesaj?.metin ?? (bitti ? 'Harika! Dört valiz de hazır, yola çıkabiliriz.' : aktif.istek)

  return (
    <TasimaAlani birak={birak}>
      <div className="lab-dik [--tepsi:25vh] relative flex flex-1 flex-col gap-2 gen:block gen:min-h-[480px] gen:overflow-hidden ks:min-h-[250px]">
        <div ref={kadraj.ref} className="relative order-3 max-h-[112vw] min-h-[250px] w-full flex-1 overflow-hidden rounded-[20px] border-[3px] border-[#f0c39b] gen:absolute gen:inset-0 gen:max-h-none gen:min-h-0 gen:rounded-none gen:border-0">
          <svg viewBox={kadraj.viewBox} preserveAspectRatio="xMidYMid slice" aria-hidden className="absolute inset-0 h-full w-full"><image href={`${P}park.webp`} width="1351" height="656" /></svg>
          {/* valizler: geniş ekranda masada yan yana, telefonda ikişer ikişer */}
          <div className="absolute inset-1.5 grid grid-cols-2 grid-rows-2 gap-1 pc:inset-auto pc:left-[var(--l)] pc:top-[var(--t)] pc:h-[var(--h)] pc:w-[var(--w)] pc:grid-cols-4 pc:grid-rows-1 pc:gap-0 ks:bottom-[3%] ks:left-[222px] ks:right-[calc(var(--sag)+6px)] ks:top-[3%]" style={kadraj.sigan(VALIZLER)}>
            {/* Safari ızgaradaki SVG'nin yüzde boyunu bütün alana göre hesaplar: SVG hücrenin içine sabitlenir */}
            {MEVSIM.map((m) => <div key={m.id} className="relative min-h-0 min-w-0"><Valiz m={m} icinde={icinde(m.id).map((e) => e.id)} aktif={!bitti && m.id === secili} dolu={dolu(m)} /></div>)}
          </div>
        </div>

        {/* mevsim çarkı ve düğmeleri: yalnızca bilgisayar ve yatay tablette */}
        <div className="absolute left-[var(--l)] top-[var(--t)] z-10 hidden h-[var(--h)] w-[var(--w)] pc:block kp:hidden" style={kadraj.yer(PANO)}>
          <div className="absolute bottom-[18%] left-[16%] right-0 top-[18%] flex flex-col justify-center gap-[7%] rounded-[clamp(12px,1vw,20px)] border-2 border-[#f2d5a4] bg-[#fffaf0] pl-[15.500%] pr-[2.500%] shadow-[0_5px_14px_rgba(90,60,30,0.18)]">
            <div role="group" aria-label="Mevsimler" className="flex gap-[1.800%]">
              {MEVSIM.map((m) => (
                <button key={m.id} onClick={() => sec(m)} aria-pressed={m.id === secili} aria-label={m.ad} className="min-h-[44px] min-w-0 flex-1 rounded-[10px] border-2 px-0.5 text-[clamp(12px,0.950vw,19px)] font-extrabold leading-[1.150] text-[#5b3212]" style={{ background: m.renk[0], borderColor: m.renk[1], boxShadow: m.id === secili ? `0 0 0 3px ${m.renk[1]}` : undefined }}>
                  {m.ad}<span className="block text-[0.880em] font-bold">{m.derece}°C</span>
                </button>
              ))}
            </div>
            <p className="text-center text-[clamp(12.500px,1vw,20px)] font-bold leading-tight text-[#4a2a10]">{bitti ? 'Bütün valizler hazır!' : `${aktif.ad} mevsimi için valizi hazırla!`}</p>
          </div>
          <Cark secili={secili} />
        </div>

        {/* eşyalar: geniş ekranda bankın önünde, telefonda sahnenin altında, yatay telefonda solda */}
        <div data-yan className="relative z-20 order-4 grid grid-cols-6 gap-1 pc:absolute pc:left-[var(--l)] pc:top-[var(--t)] pc:flex pc:h-[var(--h)] pc:w-[var(--w)] pc:gap-[0.900%] ks:absolute ks:bottom-[4%] ks:left-[1.200%] ks:top-[4%] ks:w-[204px] ks:grid-cols-3 ks:grid-rows-4 ks:rounded-[16px] ks:border-2 ks:border-[#f3cfae] ks:bg-[#fbeedd] ks:p-1.5" style={kadraj.sigan(TEPSI)}>
          {ESYA.map((e) => yer[e.id] ? (
            <span key={e.id} className="min-h-[70px] min-w-0 flex-1 rounded-[12px] border-2 border-dashed border-[#c98f55]/70 bg-[#fff6e6]/50 gen:min-h-0" aria-hidden />
          ) : (
            <Tasi key={e.id} id={e.id} ad={e.ad} sinif="relative flex min-h-[70px] w-full min-w-0 flex-1 cursor-grab touch-none flex-col items-center justify-center gap-0.5 rounded-[12px] border-2 border-[#f3dcc0] bg-[#fffaf0] px-px py-1 shadow-[0_3px_8px_rgba(120,70,30,.24)] active:cursor-grabbing aria-pressed:border-[#f08a1c] aria-pressed:shadow-[0_0_0_3px_rgba(255,160,50,.45)] gen:min-h-0 ks:py-0" stil={{}}>
              <img src={`${P}${e.id}.webp`} alt="" draggable={false} className="pointer-events-none h-[clamp(32px,7.500vw,62px)] w-[84%] object-contain gen:h-0 gen:min-h-0 gen:flex-1" />
              <span className="pointer-events-none flex min-h-[2.100em] items-center text-center text-[clamp(11px,2vw,16px)] font-bold leading-[1.05] tracking-[-0.02em] text-[#3a2413] pc:text-[clamp(11.500px,0.900vw,18px)] ks:min-h-0 ks:text-[11px]">{e.ad}</span>
            </Tasi>
          ))}
        </div>

        <Rehber
          metin={metin}
          hata={p.mesaj?.hata}
          tilki={`${P}tilki.webp`}
          okunus={`4 adımın ${Math.min(p.adim, 4)} tanesi bitti`}
          gruplar={[
            { baslik: `${aktif.ad.toLocaleUpperCase('tr')} VALİZİ`, renk: '#8a4310', maddeler: Array.from({ length: aktif.kac }, (_, i): [boolean, string] => { const e = icinde(aktif.id)[i]; return [!!e, e?.ad ?? `${i + 1}. eşya`] }) },
            { baslik: 'VALİZLER', renk: '#8a4310', maddeler: MEVSIM.map((m): [boolean, string] => [dolu(m), m.ad]) },
          ]}
          alt={`${Object.keys(yer).length}/12 eşya yerleşti`}
        />

        <div className={`${bitti ? 'flex' : 'hidden'} sticky bottom-2 z-20 order-5 justify-center pc:absolute pc:bottom-[1.500%] pc:left-[var(--l)] pc:w-[var(--w)] ks:absolute ks:bottom-[5px] ks:left-1/2 ks:-translate-x-1/2`} style={kadraj.sigan(TEPSI)}>
          <AnaDugme hazir={bitti} nabiz={bitti} onClick={p.sonuca}>Deneyi Tamamla</AnaDugme>
        </div>
      </div>
    </TasimaAlani>
  )
}

/** açık valiz: eşyalar içine girer, ön yüzün arkasında kalır */
function Valiz({ m, icinde, aktif, dolu }: { m: Mevsim; icinde: string[]; aktif: boolean; dolu: boolean }) {
  const en = 156 / m.kac
  return (
    <svg viewBox="0 0 213.500 238" preserveAspectRatio="xMidYMid meet" role="group" aria-label={`${m.ad} valizi, ${icinde.length} eşya`} className="absolute inset-0 h-full w-full select-none">
      <ellipse cx="107" cy="231" rx="104" ry="6" fill="#5a3412" opacity=".28" />
      {aktif && <motion.path d="M20 14H190Q206 16 206 32L200 92 211 128V218Q210 235 194 235H20Q3 235 3 218V128L14 92 8 32Q8 16 20 14Z" fill="#fff3b0" stroke="#fff" strokeWidth="4" strokeDasharray="9 6" strokeLinejoin="round" animate={{ opacity: [0.65, 1, 0.65] }} transition={{ duration: 1.8, repeat: Infinity }} />}
      <image href={`${P}valiz-${m.id}.webp`} x="1" y="0" width="212" height="234" />
      {icinde.map((id, i) => (
        <motion.g key={id} initial={{ y: -46, opacity: 0 }} animate={{ y: [-46, 0, -5, 0], opacity: 1 }} transition={{ duration: 0.5 }}>
          <image href={`${P}${id}.webp`} x={107 - 78 + en * i + (en - Math.min(en + 4, 58)) / 2} y={125} width={Math.min(en + 4, 58)} height="58" preserveAspectRatio="xMidYMax meet" />
        </motion.g>
      ))}
      <image href={`${P}on-${m.id}.webp`} x="1" y="181.333" width="212" height="52.667" pointerEvents="none" />
      {dolu && <g pointerEvents="none"><circle cx="186" cy="30" r="17" fill="#2f9a4c" stroke="#fff" strokeWidth="4" /><path d="M178 31 184 37 195 24" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></g>}
      <Hedef id={m.id} ad={`${m.ad} valizi`}><path d="M18 12H194L206 30 198 92 212 128V230H2V128L16 92 8 30Z" fill="transparent" /></Hedef>
    </svg>
  )
}

/** mevsim çarkı: seçili mevsimin dilimi öne çıkar */
function Cark({ secili }: { secili: MevsimId }) {
  const dilim: [MevsimId, string, string, number, number, ReactNode][] = [
    ['ilkbahar', 'İlkbahar', '#f9c9da', -1, -1, <g key="i" fill="#f48bb0" stroke="#c9547f" strokeWidth="1">{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx="0" cy="-6.500" rx="4.200" ry="5.500" transform={`rotate(${a})`} />)}<circle r="3" fill="#ffd45a" /></g>],
    ['yaz', 'Yaz', '#ffe37a', 1, -1, <g key="y" stroke="#e0951a" strokeWidth="2" strokeLinecap="round"><circle r="6.500" fill="#ffc02e" />{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <path key={a} d="M0-9.500V-12.500" transform={`rotate(${a})`} />)}</g>],
    ['sonbahar', 'Sonbahar', '#f6b37c', 1, 1, <path key="s" d="M0-12 3-6 8-8 7-2 12 1 6 4 6 8 1 6V13H-1V6L-6 8-6 4-12 1-7-2-8-8-3-6Z" fill="#dc5a28" stroke="#9a3413" strokeWidth="1" />],
    ['kis', 'Kış', '#c3e1f8', -1, 1, <path key="k" d="M0-12V12M-10-6 10 6M10-6-10 6M-3-10 0-7 3-10M-3 10 0 7 3 10" stroke="#4d9fe0" strokeWidth="2" strokeLinecap="round" fill="none" />],
  ]
  return (
    <svg viewBox="0 0 160 160" aria-hidden className="absolute left-0 top-0 h-full drop-shadow-[0_4px_8px_rgba(90,60,30,0.3)]" fontFamily="Nunito, sans-serif" fontWeight="800" textAnchor="middle">
      <circle cx="80" cy="80" r="77" fill="#f0b45c" stroke="#a96a22" strokeWidth="2.500" /><circle cx="80" cy="80" r="67" fill="#fff" stroke="#a96a22" strokeWidth="1.500" />
      {dilim.map(([id, ad, renk, x, y, simge]) => (
        <g key={id}>
          <path d={`M${80 + x} ${80 + y}V${80 + y * 66}A66 66 0 0 ${x * y > 0 ? 0 : 1} ${80 + x * 66} ${80 + y}Z`} fill={renk} stroke={secili === id ? '#8a4310' : 'none'} strokeWidth="4" strokeLinejoin="round" />
          <g transform={`translate(${80 + x * 33} ${80 + y * 36 - (y > 0 ? 6 : 4)})`}>{simge}</g><text x={80 + x * (y > 0 ? 31 : 36)} y={y > 0 ? 131 : 64} fontSize="10.500" fill="#4a2a10">{ad}</text>
        </g>
      ))}
      <circle cx="80" cy="80" r="21" fill="#fff8ea" stroke="#a96a22" strokeWidth="2" /><text x="80" y="78" fontSize="10.500" fill="#4a2a10">Mevsim</text><text x="80" y="90" fontSize="10.500" fill="#4a2a10">Çarkı</text>
    </svg>
  )
}
