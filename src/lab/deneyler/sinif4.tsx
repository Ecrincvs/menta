/** 4. sınıf deneyleri: mıknatıs, sürtünme, besin testi, elektrik devresi, Dünya'nın hareketleri */
import { motion } from 'framer-motion'
import { useState } from 'react'
import { Dokun, Dugme, Hedef, Kaydirici, Resim, Sahne, Soru, Tasi, TasimaAlani, Tepsi, useSonra, Yazi, type DeneyProps } from '../parcalar'
import { labSes } from '../soundEffects'

/* ------------------------------------------------ 16. Mıknatıs */
const MIKNATIS_ESYA = [
  { id: 'civi', ad: 'Demir çivi', resim: 'lab/civi', ceker: true },
  { id: 'kalem', ad: 'Kurşun kalem', resim: 'pencil', ceker: false },
  { id: 'atac', ad: 'Çelik ataç', resim: 'paperclip', ceker: true },
  { id: 'top', ad: 'Plastik top', resim: 'ball', ceker: false },
  { id: 'disli', ad: 'Demir dişli', resim: 'gear', ceker: true },
  { id: 'bardak', ad: 'Cam bardak', resim: 'glass', ceker: false },
  { id: 'makas', ad: 'Çelik makas', resim: 'scissors', ceker: true },
  { id: 'yaprak', ad: 'Yaprak', resim: 'leaf', ceker: false },
]
const YAPISAN = [[470, 126], [436, 268], [530, 190], [494, 262]]
const Cubuk = ({ ters }: { ters: boolean }) => (
  <g>
    <rect x="-110" y="-38" width="110" height="76" rx="12" fill={ters ? '#4a86e8' : '#ef4a45'} stroke="#2a3358" strokeWidth="5" />
    <rect x="0" y="-38" width="110" height="76" rx="12" fill={ters ? '#ef4a45' : '#4a86e8'} stroke="#2a3358" strokeWidth="5" />
    <text x="-55" y="18" textAnchor="middle" fontSize="50" fontWeight="800" fill="#fff" fontFamily="'Baloo 2'">{ters ? 'S' : 'N'}</text>
    <text x="55" y="18" textAnchor="middle" fontSize="50" fontWeight="800" fill="#fff" fontFamily="'Baloo 2'">{ters ? 'N' : 'S'}</text>
  </g>
)
export function Miknatis(p: DeneyProps) {
  const [denenen, setDenenen] = useState<string[]>([])
  // soldaki mıknatısın sağ ucu S; sağdakinin sol ucu: ters ? S (iter) : N (çeker)
  const [ters, setTers] = useState(true)
  const birak = (id: string) => {
    if (denenen.includes(id)) return
    const e = MIKNATIS_ESYA.find((x) => x.id === id)!
    const l = [...denenen, id]
    setDenenen(l)
    if (e.ceker) { labSes('cat'); p.patlat('ÇAT! TAK!', 480, 130, 'patlama'); p.soyle(`${e.ad} mıknatısa yapıştı!`) }
    else { labSes('pop'); p.patlat('PAT!', 620, 330); p.soyle(`${e.ad} çekilmedi, masaya düştü.`) }
    if (l.length === MIKNATIS_ESYA.length) p.bitir(0)
  }
  const cevir = () => {
    if (p.adim > 3) return
    const t = !ters
    setTers(t)
    labSes(t ? 'kay' : 'cat')
    p.patlat(t ? 'İTTİ!' : 'ÇEKTİ!', 400, 160, 'patlama')
    if (p.adim === 2 && !t) p.bitir(2)
    if (p.adim === 3 && t) p.bitir(3)
  }
  if (p.adim >= 2)
    return (
      <>
        <Sahne ad={ters ? 'Aynı kutuplar yan yana: mıknatıslar birbirini itiyor' : 'Zıt kutuplar yan yana: mıknatıslar birbirini çekiyor'}>
          <motion.g initial={false} animate={{ x: ters ? 210 : 288 }} transition={{ type: 'spring', stiffness: 300, damping: 14 }}><g transform="translate(0 250)"><Cubuk ters={false} /></g></motion.g>
          <Dokun ad="Sağdaki mıknatısı çevir" dokun={cevir}>
            <motion.g initial={false} animate={{ x: ters ? 590 : 512 }} transition={{ type: 'spring', stiffness: 300, damping: 14 }}><g transform="translate(0 250)"><Cubuk ters={ters} /></g></motion.g>
          </Dokun>
          {ters
            ? <path d="M366 250H334M334 250 350 234M334 250 350 266M434 250H466M466 250 450 234M466 250 450 266" stroke="#ff8a1f" strokeWidth="9" strokeLinecap="round" fill="none" />
            : <path d="M330 190Q400 120 470 190M330 310Q400 380 470 310M350 176Q400 140 450 176" stroke="#8a4fe0" strokeWidth="6" strokeDasharray="12 9" fill="none" />}
          <Yazi x={400} y={90} b={32}>{ters ? 'Aynı kutuplar: S – S' : 'Zıt kutuplar: S – N'}</Yazi>
        </Sahne>
        <div className="flex justify-center"><Dugme onClick={cevir}>Sağdaki mıknatısı çevir</Dugme></div>
      </>
    )
  return (
    <TasimaAlani birak={birak} tekHedef="miknatis">
      <Sahne ad="Büyük bir mıknatıs">
        <Hedef id="miknatis" ad="Mıknatıs">
          <circle cx="360" cy="196" r="160" fill="rgba(255,255,255,.35)" />
          <motion.g animate={{ rotate: [0, -2, 2, 0] }} transition={{ duration: 2.4, repeat: Infinity }}><Resim ad="lab/miknatis" x={340} y={196} g={250} /></motion.g>
        </Hedef>
        {denenen.map((id) => {
          const e = MIKNATIS_ESYA.find((x) => x.id === id)!
          const grup = denenen.filter((q) => MIKNATIS_ESYA.find((x) => x.id === q)!.ceker === e.ceker)
          const i = grup.indexOf(id)
          const [x, y] = e.ceker ? YAPISAN[i] : [560 + i * 64, 392]
          return (
            <motion.g key={id} initial={{ x: 640, y: 120, scale: 1.2 }} animate={{ x, y, scale: 1, rotate: e.ceker ? 0 : [0, 40, 0] }} transition={e.ceker ? { type: 'spring', stiffness: 420, damping: 16 } : { duration: 0.7, ease: 'easeIn' }}>
              <Resim ad={e.resim} x={0} y={0} g={e.ceker ? 86 : 62} />
            </motion.g>
          )
        })}
        <Yazi x={150} y={420} b={26}>Çekilen: {denenen.filter((q) => MIKNATIS_ESYA.find((x) => x.id === q)!.ceker).length}</Yazi>
      </Sahne>
      {p.adim === 0 ? (
        <Tepsi>{MIKNATIS_ESYA.filter((e) => !denenen.includes(e.id)).map((e) => <Tasi key={e.id} id={e.id} ad={e.ad} resim={e.resim} />)}</Tepsi>
      ) : (
        <Soru
          hata={p.hata}
          dogru={() => { labSes('ding'); p.patlat('DOĞRU!', 400, 200, 'patlama'); p.bitir(1) }}
          secenekler={[
            { metin: 'İçlerinde demir var', resim: 'gear' },
            { metin: 'Hepsi küçük', resim: 'ant', ipucu: 'Yaprak da küçüktü ama çekilmedi.' },
            { metin: 'Hepsi parlak', resim: 'sparkles', ipucu: 'Cam bardak da parlaktı ama çekilmedi.' },
          ]}
        />
      )}
    </TasimaAlani>
  )
}

/* ------------------------------------------------ 17. Sürtünme */
const YUZEY = {
  buz: { ad: 'Buz', yol: 440, renk: '#bfe9fb', kenar: '#7fc4e4', yazi: 'VIIIJJ!', ses: 'kay' },
  parke: { ad: 'Parke', yol: 270, renk: '#d99c5f', kenar: '#a86c35', yazi: 'TIKIR TIKIR!', ses: 'vroom' },
  hali: { ad: 'Halı', yol: 110, renk: '#c9685f', kenar: '#8f3d38', yazi: 'CIZZ! DURDU!', ses: 'cizz' },
} as const
type YuzeyId = keyof typeof YUZEY
export function Surtunme(p: DeneyProps) {
  const [yuzey, setYuzey] = useState<YuzeyId>('buz')
  const [olcum, setOlcum] = useState<Partial<Record<YuzeyId, number>>>({})
  const [kum, setKum] = useState(false)
  const [gidis, setGidis] = useState(0)
  const [suruyor, setSuruyor] = useState(false)
  const sonra = useSonra()
  const y = YUZEY[yuzey]
  const sec = (k: YuzeyId) => { if (!suruyor) { setYuzey(k); setGidis(0); labSes('pop') } }
  const birak = () => {
    if (suruyor) return
    const a = p.adim
    if (a === 2 && !kum) return p.hata('Araba yine kayar! Önce buzun üstüne kum dök.')
    const yol = a === 2 ? 170 : y.yol
    setGidis(0)
    setSuruyor(true)
    labSes(a === 2 ? 'cizz' : y.ses)
    sonra(60, () => setGidis(yol))
    sonra(1500, () => {
      setSuruyor(false)
      p.patlat(a === 2 ? 'GÜVENLE DURDU!' : y.yazi, 250 + yol, 200, 'patlama')
      if (a === 2) { labSes('alkis'); return p.bitir(2) }
      const l = { ...olcum, [yuzey]: yol }
      setOlcum(l)
      p.soyle(`${y.ad}: araba ${yol / 10} cm gitti.`)
      if (a === 0 && Object.keys(l).length === 3) p.bitir(0)
    })
  }
  const son = p.adim >= 2
  return (
    <TasimaAlani birak={() => { setKum(true); labSes('cizz'); p.patlat('HIŞIR HIŞIR!', 480, 260) }} tekHedef="yol">
      <Sahne ad={`Rampadan inen araba, yüzey: ${y.ad}`}>
        <Hedef id="yol" ad={`${y.ad} yüzey`}>
          <rect x="230" y="326" width="560" height="52" rx="8" fill={y.renk} stroke={y.kenar} strokeWidth="5" />
          {yuzey === 'buz' && <path d="M270 340 330 340M380 350 470 350M540 338 610 338M660 352 730 352" stroke="#fff" strokeWidth="7" strokeLinecap="round" />}
          {yuzey === 'parke' && <path d="M340 328V376M450 328V376M560 328V376M670 328V376M232 351H788" stroke={y.kenar} strokeWidth="4" />}
          {yuzey === 'hali' && Array.from({ length: 45 }, (_, i) => <path key={i} d={`M${238 + i * 12} 328 ${234 + i * 12} 312M${242 + i * 12} 328 ${248 + i * 12} 314`} stroke={i % 2 ? '#c9685f' : '#e08a80'} strokeWidth="5" strokeLinecap="round" />)}
          {kum && Array.from({ length: 90 }, (_, i) => <circle key={i} cx={300 + ((i * 53) % 470)} cy={320 + ((i * i * 7 + i * 13) % 27)} r={3 + (i % 3)} fill={i % 2 ? '#d9a441' : '#b9832a'} />)}
        </Hedef>
        <path d="M20 378V206H70L236 326V378Z" fill="#f0c98f" stroke="#a87537" strokeWidth="5" strokeLinejoin="round" />
        {(Object.keys(YUZEY) as YuzeyId[]).map((k, i) => olcum[k] !== undefined && (
          <g key={k}>
            <Yazi x={306} y={62 + i * 40} b={24}>{YUZEY[k].ad}</Yazi>
            <motion.rect x="350" y={44 + i * 40} height="22" rx="11" fill={YUZEY[k].renk} stroke={YUZEY[k].kenar} strokeWidth="3" initial={{ width: 0 }} animate={{ width: olcum[k]! * 0.62 }} />
            <Yazi x={390 + olcum[k]! * 0.62} y={63 + i * 40} b={22}>{olcum[k]! / 10} cm</Yazi>
          </g>
        ))}
        <motion.g initial={false} animate={gidis ? { x: [60, 210, 250 + gidis], y: [170, 270, 288], rotate: [36, 30, 0] } : { x: 60, y: 170, rotate: 36 }} transition={gidis ? { duration: 1.35, times: [0, 0.3, 1], ease: ['easeIn', 'easeOut'] } : { duration: 0 }}>
          <Resim ad="lab/araba" x={0} y={0} g={118} h={78} />
        </motion.g>
      </Sahne>
      {p.adim === 0 && (
        <div className="flex flex-wrap justify-center gap-2">
          {(Object.keys(YUZEY) as YuzeyId[]).map((k) => <Dugme key={k} renk="beyaz" basili={yuzey === k} onClick={() => sec(k)}>{YUZEY[k].ad}{olcum[k] !== undefined ? ' ✓' : ''}</Dugme>)}
        </div>
      )}
      {son && !kum && (
        <Tepsi><Tasi id="kum" ad="Kum"><svg viewBox="0 0 60 50" className="h-full"><path d="M4 46Q30-8 56 46Z" fill="#e2b04e" stroke="#a8761f" strokeWidth="3" /><path d="M20 34h.1M30 24h.1M40 36h.1M30 40h.1" stroke="#a8761f" strokeWidth="5" strokeLinecap="round" /></svg></Tasi></Tepsi>
      )}
      {p.adim !== 1 ? (
        <div className="flex justify-center"><Dugme renk="yesil" disabled={suruyor} onClick={birak}>Arabayı bırak!</Dugme></div>
      ) : (
        <Soru
          hata={p.hata}
          dogru={() => { labSes('ding'); p.patlat('DOĞRU!', 400, 200); setYuzey('buz'); setGidis(0); p.bitir(1) }}
          secenekler={[
            { metin: 'Halıda' },
            { metin: 'Buzda', ipucu: 'Buzda araba çok uzağa kaydı. Sürtünme azdı.' },
            { metin: 'Parkede', ipucu: 'Araba parkede halıdakinden uzağa gitti.' },
          ]}
        />
      )}
    </TasimaAlani>
  )
}

/* ------------------------------------------------ 18. Besin testi */
const PatatesDilim = () => (
  <g><ellipse rx="76" ry="50" fill="#b98346" stroke="#7d5426" strokeWidth="5" /><ellipse rx="66" ry="41" fill="#fbe9a8" /><ellipse rx="46" ry="26" fill="#fff4c9" /></g>
)
const IYOT = [
  { id: 'patates', ad: 'Patates', x: 170, nisasta: true },
  { id: 'ekmek', ad: 'Ekmek', x: 400, nisasta: true },
  { id: 'peynir', ad: 'Peynir', x: 630, nisasta: false },
]
const YAG = [
  { id: 'cikolata', ad: 'Çikolata', resim: 'chocolate', yag: true },
  { id: 'elma', ad: 'Elma', resim: 'apple', yag: false },
  { id: 'peynir', ad: 'Peynir', resim: 'cheese', yag: true },
  { id: 'havuc', ad: 'Havuç', resim: 'carrot', yag: false },
]
export function BesinTesti(p: DeneyProps) {
  const [damlayan, setDamlayan] = useState<string[]>([])
  const [surulen, setSurulen] = useState<string[]>([])
  const birak = (id: string, hedef: string) => {
    if (p.adim === 0) {
      if (damlayan.includes(hedef)) return p.soyle('Buna damlattık. Başka bir besine damlat.')
      const b = IYOT.find((x) => x.id === hedef)!
      const l = [...damlayan, hedef]
      setDamlayan(l)
      labSes(b.nisasta ? 'boom' : 'damla')
      p.patlat(b.nisasta ? 'LACİVERT!' : 'DEĞİŞMEDİ', b.x, 210, b.nisasta ? 'patlama' : 'su')
      p.soyle(b.nisasta ? `${b.ad} koyu maviye döndü: nişasta var!` : 'Peynirde iyodun rengi değişmedi: nişasta yok.')
      if (l.length === 3) p.bitir(0)
      return
    }
    if (surulen.includes(id)) return
    const b = YAG.find((x) => x.id === id)!
    const l = [...surulen, id]
    setSurulen(l)
    labSes(b.yag ? 'cizz' : 'damla')
    p.patlat(b.yag ? 'YAĞ İZİ!' : 'KURUDU!', 400, 150, b.yag ? 'yildiz' : 'su')
    p.soyle(b.yag ? `${b.ad} saydam bir iz bıraktı ve geçmedi.` : `${b.ad} kâğıdı ıslattı ama iz kurudu.`)
    if (l.length === 4) p.bitir(1)
  }
  return (
    <TasimaAlani birak={birak} tekHedef={p.adim >= 1 ? 'kagit' : undefined}>
      {p.adim === 0 ? (
        <Sahne ad="Tabaklarda patates, ekmek ve peynir">
          {IYOT.map((b) => {
            const d = damlayan.includes(b.id)
            return (
              <Hedef key={b.id} id={b.id} ad={b.ad}>
                <ellipse cx={b.x} cy="346" rx="106" ry="34" fill="#fff" stroke="#c4cfe2" strokeWidth="6" /><ellipse cx={b.x} cy="340" rx="78" ry="21" fill="#eef3fa" />
                <rect x={b.x - 100} y="200" width="200" height="140" fill="transparent" />
                {b.id === 'patates' ? <g transform={`translate(${b.x} 290)`}><PatatesDilim /></g> : <Resim ad={b.id === 'ekmek' ? 'bread' : 'cheese'} x={b.x} y={276} g={136} />}
                {d && (
                  <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 0.8 }}>
                    <path d={`M${b.x - 34} 288q-4-24 20-22 22-14 36 6 22 8 8 26-8 18-30 10-28 6-34-20Z`} fill={b.nisasta ? '#1d2a78' : '#c98a2e'} opacity={b.nisasta ? 0.92 : 0.7} />
                  </motion.g>
                )}
                <Yazi x={b.x} y={424} b={27}>{b.ad}{d ? (b.nisasta ? ': nişasta var' : ': nişasta yok') : ''}</Yazi>
              </Hedef>
            )
          })}
        </Sahne>
      ) : (
        <Sahne ad="Besinlerin sürüldüğü kâğıt">
          <Hedef id="kagit" ad="Test kâğıdı">
            <rect x="110" y="110" width="580" height="262" rx="14" fill="#fffef8" stroke="#d8ceb8" strokeWidth="5" />
            <path d="M400 112V370M112 240H688" stroke="#e8dfca" strokeWidth="4" />
            {YAG.map((b, i) => {
              const x = 255 + (i % 2) * 290
              const y = 176 + Math.floor(i / 2) * 130
              const s = surulen.includes(b.id)
              return (
                <g key={b.id}>
                  {s && (
                    <motion.g initial={{ opacity: 0.9 }} animate={{ opacity: b.yag ? 1 : 0.12 }} transition={{ duration: 1.6 }}>
                      <path d={`M${x - 20} ${y - 34}q60-22 84 10 22 34-22 50-64 18-86-14-8-34 24-46Z`} fill={b.yag ? '#f4d98a' : '#a9d8f2'} opacity="0.85" />
                    </motion.g>
                  )}
                  {s ? <Resim ad={b.resim} x={x - 84} y={y} g={56} /> : <Yazi x={x} y={y + 14} b={40} renk="#c9bda2">?</Yazi>}
                  {s && <Yazi x={x + 24} y={y + 10} b={23}>{b.yag ? 'yağ izi' : 'kurudu'}</Yazi>}
                </g>
              )
            })}
          </Hedef>
        </Sahne>
      )}
      {p.adim === 0 && <Tepsi><Tasi id="iyot" ad="İyot damlalığı" resim="lab/damlalik" /></Tepsi>}
      {p.adim === 1 && <Tepsi>{YAG.filter((b) => !surulen.includes(b.id)).map((b) => <Tasi key={b.id} id={b.id} ad={b.ad} resim={b.resim} />)}</Tepsi>}
      {p.adim >= 2 && (
        <Soru
          hata={p.hata}
          dogru={() => { labSes('ding'); p.patlat('BULDUN!', 400, 200, 'patlama'); p.bitir(2) }}
          secenekler={[
            { metin: 'Yağ', resim: 'cheese' },
            { metin: 'Su', resim: 'droplet', ipucu: 'Su kuruyunca kaybolur. Elmanın izini hatırla.' },
            { metin: 'Nişasta', resim: 'bread', ipucu: 'Nişastayı iyotla bulmuştuk, kâğıtla değil.' },
          ]}
        />
      )}
    </TasimaAlani>
  )
}

/* ------------------------------------------------ 19. Devre */
const PARCA = {
  pil: { ad: 'Pil', x: 200, y: 110 },
  ampul: { ad: 'Ampul', x: 600, y: 110 },
  anahtar: { ad: 'Anahtar', x: 400, y: 356 },
} as const
type ParcaId = keyof typeof PARCA
const Anahtar = ({ kapali }: { kapali: boolean }) => (
  <g>
    <rect x="-70" y="-4" width="140" height="40" rx="10" fill="#aeb8cf" stroke="#4f5a7a" strokeWidth="5" />
    <circle cx="-44" cy="-4" r="11" fill="#e7b04a" stroke="#4f5a7a" strokeWidth="4" /><circle cx="44" cy="-4" r="11" fill="#e7b04a" stroke="#4f5a7a" strokeWidth="4" />
    <path d={kapali ? 'M-44-6H46' : 'M-44-6 34-52'} stroke="#ef4a45" strokeWidth="13" strokeLinecap="round" />
  </g>
)
export function Devre(p: DeneyProps) {
  const [takili, setTakili] = useState<ParcaId[]>([])
  const [kapali, setKapali] = useState(false)
  const [kopuk, setKopuk] = useState(false)
  const yanar = takili.length === 3 && kapali && !kopuk
  const birak = (id: string, hedef: string) => {
    if (id === 'kalem') return p.hata('Tahta kalem elektriği iletmez, devre elemanı değildir.')
    if (id !== hedef) return p.hata(`Burası ${PARCA[hedef as ParcaId].ad.toLocaleLowerCase('tr')} yeri. İşaretlere bak.`)
    const l = [...takili, id as ParcaId]
    setTakili(l)
    labSes('cat')
    p.patlat('TIK!', PARCA[id as ParcaId].x, PARCA[id as ParcaId].y)
    if (l.length === 3) p.bitir(0)
  }
  const anahtar = () => {
    if (p.adim === 0) return
    if (p.adim > 1) return p.soyle('Anahtar kapalı kalsın. Şimdi soldaki kabloya dokun.')
    setKapali(true)
    labSes('buzz'); p.patlat('BZZZT! IŞIK!', 600, 120, 'isik'); p.bitir(1)
  }
  const kablo = () => {
    if (p.adim < 2) return p.soyle('Kabloya birazdan döneceğiz.')
    if (p.adim === 2) { setKopuk(true); labSes('boop'); p.patlat('SÖNDÜ!', 600, 120); p.bitir(2) }
    else if (p.adim === 3) { setKopuk(false); labSes('buzz'); p.patlat('IŞIK GELDİ!', 600, 120, 'isik'); p.bitir(3) }
  }
  return (
    <TasimaAlani birak={birak}>
      <Sahne ad={`Elektrik devresi. Ampul ${yanar ? 'yanıyor' : 'yanmıyor'}`} zemin="bos">
        <rect width="800" height="460" fill={yanar ? '#fff4cf' : '#e6effa'} />
        <rect x="24" y="24" width="752" height="412" rx="30" fill="none" stroke="#fff" strokeWidth="10" />
        {yanar && <motion.circle cx="600" cy="110" r="170" fill="url(#lab-isik)" animate={{ opacity: [0.75, 1, 0.75] }} transition={{ duration: 1.2, repeat: Infinity }} />}
        <path d="M250 110H560" stroke="#ef4a45" strokeWidth="11" fill="none" />
        <path d="M640 140V300Q640 356 584 356H450" stroke="#ef4a45" strokeWidth="11" fill="none" strokeLinejoin="round" />
        <path d="M350 356H200Q110 356 110 290V270M110 200V170Q110 110 156 110" stroke="#2f3d6b" strokeWidth="11" fill="none" />
        <Dokun ad={kopuk ? 'Kabloyu tak' : 'Kabloyu çıkar'} dokun={kablo}>
          <rect x="60" y="180" width="100" height="110" rx="24" fill={p.adim === 2 || p.adim === 3 ? 'rgba(255,154,46,.25)' : 'transparent'} stroke={p.adim === 2 || p.adim === 3 ? '#ff9a2e' : 'none'} strokeWidth="5" strokeDasharray="12 9" />
          <motion.path d="M110 196V274" stroke="#2f3d6b" strokeWidth="11" strokeLinecap="round" initial={false} animate={kopuk ? { x: 26, rotate: 32 } : { x: 0, rotate: 0 }} />
        </Dokun>
        {yanar && Array.from({ length: 10 }, (_, i) => <motion.circle key={i} r="7" pointerEvents="none" fill="#ffd21f" stroke="#fff" strokeWidth="2" animate={{ cx: [110, 110, 600, 640, 640, 110, 110], cy: [235, 110, 110, 110, 356, 356, 235] }} transition={{ duration: 4, repeat: Infinity, delay: i * 0.4, ease: 'linear', times: [0, 0.08, 0.4, 0.43, 0.6, 0.93, 1] }} />)}
        {(Object.keys(PARCA) as ParcaId[]).map((k) => {
          const { ad, x, y } = PARCA[k]
          const var_ = takili.includes(k)
          return (
            <g key={k}>
              {!var_ && <Hedef id={k} ad={`${ad} yeri`}><rect x={x - 88} y={y - 62} width="176" height="124" rx="26" fill="#fff" stroke="#9b7bf0" strokeWidth="5" strokeDasharray="14 10" /><Yazi x={x} y={y + 10} b={28} renk="#7a55ea">{ad}</Yazi></Hedef>}
              {var_ && k === 'pil' && <Resim ad="lab/pil" x={x + 4} y={y} g={164} h={78} />}
              {var_ && k === 'ampul' && <g><rect x={x - 34} y={y + 34} width="74" height="36" rx="9" fill="#8a94b2" stroke="#4f5a7a" strokeWidth="5" /><Resim ad="bulb" x={x} y={y - 22} g={132} stil={{ filter: yanar ? 'drop-shadow(0 0 16px #ffd21f)' : 'grayscale(.85) brightness(1.05)' }} /></g>}
              {var_ && k === 'anahtar' && <Dokun ad={kapali ? 'Anahtar kapalı' : 'Anahtarı kapat'} dokun={anahtar}><rect x={x - 90} y={y - 74} width="180" height="124" fill="transparent" /><g transform={`translate(${x} ${y})`}><Anahtar kapali={kapali} /></g></Dokun>}
            </g>
          )
        })}
        <Yazi x={400} y={234} b={30}>{takili.length < 3 ? 'Parçaları yerine tak' : yanar ? 'Devre kapalı: ampul yanıyor!' : kopuk ? 'Kablo kopuk: ampul söndü' : 'Anahtar açık: ampul sönük'}</Yazi>
      </Sahne>
      {p.adim === 0 && (
        <Tepsi>
          {!takili.includes('ampul') && <Tasi id="ampul" ad="Ampul" resim="bulb" />}
          <Tasi id="kalem" ad="Kalem" resim="pencil" />
          {!takili.includes('anahtar') && <Tasi id="anahtar" ad="Anahtar"><svg viewBox="-78 -62 156 104" className="h-full"><Anahtar kapali={false} /></svg></Tasi>}
          {!takili.includes('pil') && <Tasi id="pil" ad="Pil" resim="lab/pil" />}
        </Tepsi>
      )}
    </TasimaAlani>
  )
}

/* ------------------------------------------------ 20. Dünya */
/** Dünya kuzey kutbunun üstünden görülür: dönme de dolanma da saat yönünün tersinedir */
export function Dunya(p: DeneyProps) {
  const [saat, setSaat] = useState(0)
  const [gun, setGun] = useState(0)
  const dolanma = p.adim >= 2
  // Türkiye öğle vakti Güneş'e (sola) bakar; saat ilerledikçe saat yönünün tersine döner
  const a = ((180 + saat * 15) * Math.PI) / 180
  const R = 118
  const tr = { x: 500 + Math.cos(a) * R, y: 232 - Math.sin(a) * R }
  const gece = saat > 6 && saat < 18
  const dondur = (v: number) => {
    if (Math.floor(v / 3) !== Math.floor(saat / 3)) labSes('tiktak')
    setSaat(v)
    if (p.adim === 0 && v >= 10 && v <= 14) { labSes('buyu'); p.patlat('GECE OLDU!', 600, 130, 'yildiz'); p.bitir(0) }
    if (p.adim === 1 && v === 24) { labSes('isik'); p.patlat('GÜNAYDIN!', 300, 130, 'isik'); p.bitir(1) }
  }
  const dolandir = (v: number) => {
    if (Math.floor(v / 30) !== Math.floor(gun / 30)) labSes('pop')
    setGun(v)
    if (p.adim === 2 && v === 365) { labSes('boom'); p.patlat('1 YIL GEÇTİ!', 400, 100, 'patlama'); p.bitir(2) }
  }
  const b = (gun / 365) * Math.PI * 2
  const d = { x: 400 + Math.cos(b) * 290, y: 230 - Math.sin(b) * 160 }
  const gunes = (Math.atan2(230 - d.y, 400 - d.x) * 180) / Math.PI
  return (
    <>
      {!dolanma ? (
        <Sahne ad={`Dünya ve Güneş. Türkiye'de ${gece ? 'gece' : 'gündüz'}`} zemin="gece">
          <circle cx="0" cy="232" r="260" fill="url(#lab-isik)" /><circle cx="-20" cy="232" r="120" fill="#ffc42e" />
          <path d="M100 150 500 114V350L100 314Z" fill="#fff3a8" opacity="0.14" />
          <motion.g initial={false} animate={{ rotate: -saat * 15 }} transition={{ duration: 0.15 }}><Resim ad="earth" x={500} y={232} g={254} /></motion.g>
          <path d="M500 114A118 118 0 0 1 500 350Z" fill="#0a1038" opacity="0.62" />
          <path d="M610 96A174 174 0 0 0 500 58M500 58 524 46M500 58 520 78" stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.85" />
          <circle cx={tr.x} cy={tr.y} r="30" fill="#fff" stroke="#ff4545" strokeWidth="5" /><Resim ad="trflag" x={tr.x} y={tr.y} g={42} />
          <text x="500" y="428" textAnchor="middle" fontSize="30" fontWeight="800" fill="#fff" fontFamily="'Baloo 2'">Türkiye’de {gece ? 'gece' : 'gündüz'}</text>
          <Resim ad={gece ? 'moon' : 'sun'} x={700} y={416} g={56} />
        </Sahne>
      ) : (
        <Sahne ad={`Dünya Güneş'in çevresinde, ${gun}. gün`} zemin="gece">
          <ellipse cx="400" cy="230" rx="290" ry="160" fill="none" stroke="#8fa4e8" strokeWidth="4" strokeDasharray="10 12" />
          <circle cx="400" cy="230" r="150" fill="url(#lab-isik)" /><Resim ad="sun" x={400} y={230} g={136} />
          <Resim ad="earth" x={d.x} y={d.y} g={91} />
          <g transform={`translate(${d.x} ${d.y}) rotate(${gunes + 180})`}><path d="M0-42A42 42 0 0 1 0 42Z" fill="#0a1038" opacity="0.6" /></g>
          <text x="400" y="440" textAnchor="middle" fontSize="30" fontWeight="800" fill="#fff" fontFamily="'Baloo 2'">{gun}. gün</text>
        </Sahne>
      )}
      {p.adim < 2 && <Kaydirici ad="Dünya’yı döndür" okunus={`${saat} saat döndü`} deger={saat} min={0} max={24} degis={dondur} sol="Öğle" sag="24 saat" />}
      {p.adim === 2 && <Kaydirici ad="Güneş’in çevresinde dolandır" okunus={`${gun} gün`} deger={gun} min={0} max={365} adim={5} degis={dolandir} sol="Başla" sag="1 yıl" />}
      {p.adim >= 3 && (
        <Soru
          hata={p.hata}
          dogru={() => { labSes('ding'); p.patlat('DÖNÜYOR!', 400, 160, 'patlama'); p.bitir(3) }}
          secenekler={[
            { metin: 'Dünya’nın dönmesi', resim: 'earth' },
            { metin: 'Dünya’nın dolanması', resim: 'sun', ipucu: 'Dolanma bir yıl sürer. Gece ve gündüz her gün olur!' },
            { metin: 'Güneş’in sönmesi', resim: 'moon', ipucu: 'Güneş hiç sönmez. Gece, Dünya’nın öbür yüzünü aydınlatır.' },
          ]}
        />
      )}
    </>
  )
}
