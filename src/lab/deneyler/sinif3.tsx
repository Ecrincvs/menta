/** 3. sınıf deneyleri: maddenin hâlleri, bardak telefon, gölge */
import { motion } from 'framer-motion'
import { useState } from 'react'
import { Dokun, Dugme, Hedef, Kaydirici, Resim, Sahne, Soru, Tasi, TasimaAlani, Tepsi, useSonra, Yazi, type DeneyProps } from '../parcalar'
import { labSes } from '../soundEffects'

/* ------------------------------------------------ 13. Maddenin hâlleri */
export function Haller(p: DeneyProps) {
  const [t, setT] = useState(-10)
  const hal = t < 0 ? 'Buz (katı)' : t < 100 ? (t < 20 ? 'Buz eriyor…' : 'Su (sıvı)') : 'Su buharı (gaz)'
  const degis = (v: number) => {
    setT(v)
    if (p.adim === 0 && v >= 20) { labSes('damla'); p.patlat('ŞIP ŞIP!', 400, 210, 'su'); p.soyle('Buz eridi, su oldu!'); p.bitir(0) }
    else if (p.adim === 1 && v >= 100) { labSes('buhar'); p.patlat('PUFF! BUHAR!', 400, 150, 'buhar'); p.bitir(1) }
    else if (p.adim === 2 && v <= 60) { labSes('damla'); p.patlat('DAMLA OLDU!', 400, 140, 'su'); p.bitir(2) }
    else if (p.adim === 3 && v < 0) { labSes('cat'); p.patlat('DONDU!', 400, 240, 'patlama'); p.bitir(3) }
  }
  const buz = t < 0 ? 1 : Math.max(0, 1 - t / 20)
  const su = 1 - buz
  const kapak = p.adim >= 2
  return (
    <>
      <Sahne ad={`Ocakta cam kap. ${t} derece, ${hal}`}>
        {/* ocak */}
        <rect x="250" y="366" width="300" height="66" rx="16" fill="#cfd5e2" stroke="#6b748f" strokeWidth="6" />
        <ellipse cx="400" cy="366" rx="112" ry="16" fill={t > 5 ? `rgb(255,${Math.max(60, 190 - t)},50)` : '#5b6480'} stroke="#3b435f" strokeWidth="5" />
        <circle cx="300" cy="404" r="13" fill="#3b435f" /><circle cx="500" cy="404" r="13" fill={t > 5 ? '#ff4a3a' : '#7d87a5'} />
        {t < 0 && <motion.g animate={{ rotate: 360 }} transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}><Resim ad="snowflake" x={610} y={270} g={80} /></motion.g>}
        {t > 5 && Array.from({ length: Math.ceil(t / 18) }, (_, i) => <motion.path key={i} d={`M${330 + i * 22} 362q-10-14 0-26q12 12 0 26Z`} fill="#ff8a2a" animate={{ scaleY: [1, 1.5, 1] }} transition={{ duration: 0.4 + (i % 3) * 0.1, repeat: Infinity }} />)}
        {/* cam kap */}
        <clipPath id="lab-cam"><path d="M302 160H498V330Q498 346 482 346H318Q302 346 302 330Z" /></clipPath>
        <g clipPath="url(#lab-cam)">
          <motion.rect x="300" width="200" height="130" fill="url(#lab-su)" initial={false} animate={{ y: 346 - su * (t >= 100 ? 76 : 100) }} transition={{ duration: 0.5 }} />
          {t >= 60 && Array.from({ length: t >= 100 ? 14 : 5 }, (_, i) => <motion.circle key={i} cx={318 + ((i * 47) % 168)} r={4 + (i % 4) * 2} fill="#fff" opacity="0.75" animate={{ cy: [342, 262] }} transition={{ duration: 0.7 + (i % 5) * 0.2, repeat: Infinity }} />)}
        </g>
        {buz > 0 && <g transform={`translate(400 ${346 - su * 60}) scale(${0.45 + buz * 0.55})`}><Resim ad="ice" x={0} y={-68} g={150} /></g>}
        <path d="M296 156V328Q296 352 320 352H480Q504 352 504 328V156" fill="rgba(255,255,255,.22)" stroke="#8fb9d6" strokeWidth="8" strokeLinecap="round" />
        {/* buhar */}
        {t >= 100 && Array.from({ length: 9 }, (_, i) => <motion.circle key={i} cx={320 + i * 20} r="16" fill="#fff" animate={{ cy: [250, kapak ? 140 : 40], opacity: [0, 0.85, 0], r: [10, 26] }} transition={{ duration: 1.7, repeat: Infinity, delay: i * 0.17 }} />)}
        {kapak && (
          <motion.g initial={{ y: -120 }} animate={{ y: 0 }}>
            <rect x="280" y="112" width="240" height="22" rx="11" fill="#9fb0d0" stroke="#5e6f94" strokeWidth="5" /><rect x="376" y="92" width="48" height="20" rx="9" fill="#5e6f94" />
            <Resim ad="ice" x={320} y={92} g={42} /><Resim ad="ice" x={482} y={92} g={42} />
            {p.adim >= 3 && t >= 0 && Array.from({ length: 6 }, (_, i) => <motion.path key={i} d={`M${310 + i * 36} 138q-9 14 0 18q9-4 0-18Z`} fill="#4aa9ec" animate={{ y: [0, 0, 110], opacity: [0, 1, 0] }} transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.25 }} />)}
          </motion.g>
        )}
        {/* termometre */}
        <g transform="translate(150 150)">
          <rect x="-17" y="0" width="34" height="196" rx="17" fill="#fff" stroke="#8b95b3" strokeWidth="5" /><circle cy="208" r="29" fill="#ff5148" stroke="#8b95b3" strokeWidth="5" />
          <rect x="-8" y={184 - ((t + 20) / 140) * 172} width="16" height={((t + 20) / 140) * 172 + 16} rx="8" fill="#ff5148" />
          <Yazi x={0} y={-18} b={34}>{t}°C</Yazi>
        </g>
        <Yazi x={650} y={170} b={29}>{hal}</Yazi>
      </Sahne>
      <Kaydirici ad="Sıcaklık" okunus={`${t} °C`} deger={t} min={-20} max={120} adim={5} degis={degis} sol="Soğut" sag="Isıt" />
    </>
  )
}

/* ------------------------------------------------ 14. Bardak telefon */
export function BardakTelefon(p: DeneyProps) {
  const [gergin, setGergin] = useState(10)
  const [tut, setTut] = useState(false)
  const [dalga, setDalga] = useState(0)
  const [konusuyor, setKonusuyor] = useState(false)
  const sonra = useSonra()
  const sark = (100 - gergin) * 1.7
  const konus = () => {
    if (konusuyor) return
    const a = p.adim
    if (a === 0 && gergin >= 60) return p.soyle('Önce ip gevşekken deneyelim. Kaydırıcıyı sola çek.')
    if (a === 2 && !tut) return p.soyle('Önce ipin ortasındaki ele dokun ve ipi tut.')
    setKonusuyor(true)
    setDalga((d) => d + 1)
    labSes('alo')
    p.patlat('ALO!', 170, 120)
    sonra(1100, () => {
      setKonusuyor(false)
      if (gergin < 90) {
        labSes('boop'); p.patlat('?', 640, 130)
        p.soyle('Ses öbür uca ulaşmadı. Gevşek ip titreşimi taşıyamadı.')
        if (a === 0) p.bitir(0)
      } else if (tut) {
        labSes('boop'); p.patlat('KESİLDİ!', 400, 190)
        if (a === 2) p.bitir(2)
      } else {
        labSes('ding'); p.patlat('DUYDUM!', 640, 120, 'patlama')
        if (a === 1) p.bitir(1)
      }
    })
  }
  const orta = tut ? 0.5 : 1
  const yol = (o: number) => ({ x: 262 + 276 * o, y: 256 + sark * 4 * o * (1 - o) * 0.5 })
  return (
    <>
      <Sahne ad="İple bağlı iki bardak" zemin="doga" pay={456}>
        <path d={`M262 256Q400 ${256 + sark} 538 256`} fill="none" stroke="#a8763d" strokeWidth="6" />
        {konusuyor && gergin >= 90 && Array.from({ length: 4 }, (_, i) => (
          <motion.path key={`${dalga}-${i}`} d="M0-34Q18 0 0 34" stroke="#8a4fe0" strokeWidth="8" fill="none" strokeLinecap="round" initial={{ x: 262, y: 256, opacity: 0 }} animate={{ x: yol(orta).x, y: 256, opacity: [0, 1, 1, 0] }} transition={{ duration: 0.8, delay: i * 0.12 }} />
        ))}
        {konusuyor && gergin < 90 && <motion.path key={dalga} d="M0-30Q16 0 0 30" stroke="#8a4fe0" strokeWidth="8" fill="none" strokeLinecap="round" initial={{ x: 262, y: 256, opacity: 1 }} animate={{ x: yol(0.35).x, y: yol(0.35).y, opacity: 0 }} transition={{ duration: 0.9 }} />}
        <motion.g animate={konusuyor ? { x: [-3, 3, -3, 3, 0] } : { x: 0 }} transition={{ duration: 0.5 }}><Resim ad="lab/bardak-sol" x={206} y={256} g={130} h={110} /></motion.g>
        <motion.g animate={konusuyor && gergin >= 90 && !tut ? { x: [0, 0, -4, 4, -4, 4, 0] } : { x: 0 }} transition={{ duration: 1.1 }}><Resim ad="lab/bardak-sag" x={594} y={256} g={130} h={110} /></motion.g>
        <Resim ad="girl" x={92} y={250} g={136} /><Resim ad="boy" x={708} y={250} g={136} />
        {p.adim === 2 && (
          <Dokun ad={tut ? 'İpi bırak' : 'İpi tut'} dokun={() => { setTut(!tut); labSes('pop') }}>
            <circle cx="400" cy={262 + sark / 2} r="58" fill={tut ? 'rgba(255,154,46,.35)' : 'rgba(255,255,255,.6)'} stroke="#ff9a2e" strokeWidth="5" strokeDasharray={tut ? undefined : '10 8'} />
            <Resim ad="hand" x={400} y={(tut ? 256 : 246) + sark / 2} g={74} />
          </Dokun>
        )}
        <Yazi x={400} y={430} b={27}>{gergin >= 90 ? 'İp gergin' : gergin >= 60 ? 'Biraz daha ger!' : 'İp gevşek'}</Yazi>
      </Sahne>
      {p.adim < 3 ? (
        <>
          <Kaydirici ad="İpi ger" okunus={gergin >= 90 ? 'Gergin' : 'İpi ger'} deger={gergin} min={0} max={100} adim={5} degis={setGergin} sol="Gevşek" sag="Gergin" />
          <div className="flex justify-center"><Dugme disabled={konusuyor} onClick={konus}>Konuş: “Alo!”</Dugme></div>
        </>
      ) : (
        <Soru
          hata={p.hata}
          dogru={() => { labSes('ding'); p.patlat('BZZZ!', 400, 200, 'patlama'); p.bitir(3) }}
          secenekler={[
            { metin: 'Titreşimle', resim: 'drum' },
            { metin: 'Işıkla', resim: 'bulb', ipucu: 'Işık görmemizi sağlar. Konuşunca bardağın titrediğini hatırla.' },
            { metin: 'Rüzgârla', resim: 'leaf', ipucu: 'Rüzgâr yoktu. Bardaklara ne oldu, düşün!' },
          ]}
        />
      )}
    </>
  )
}

/* ------------------------------------------------ 15. Gölge */
export function Golge(p: DeneyProps) {
  const [x, setX] = useState(430)
  const isik = p.adim >= 1
  const olcek = 560 / (x - 130)
  const boy = Math.min(300, 66 * olcek)
  const birak = (id: string) => {
    if (id === 'ay') return p.hata('Ay kendi ışığını üretmez, Güneş’in ışığını yansıtır.')
    if (id === 'kitap') return p.hata('Kitap ışık yaymaz. Karanlıkta onu göremeyiz bile!')
    if (id === 'top') return p.hata('Top ışık yaymaz. Işık kaynağı bulmalıyız.')
    labSes('isik'); p.patlat('IŞIK!', 160, 200, 'isik'); p.bitir(0)
  }
  const kaydir = (v: number) => {
    setX(v)
    if (p.adim === 1 && v <= 290) { labSes('boom'); p.patlat('ZOOM! KOCAMAN!', 560, 150, 'patlama'); p.bitir(1) }
    if (p.adim === 2 && v >= 590) { labSes('pop'); p.patlat('MİNİCİK!', 560, 130, 'patlama'); p.bitir(2) }
  }
  return (
    <TasimaAlani birak={birak} tekHedef="masa">
      <Sahne ad={isik ? 'Fener, elma ve duvardaki gölge' : 'Karanlık oda'} zemin="bos">
        <rect width="800" height="460" fill={isik ? '#5b5478' : '#2b2747'} />
        <path d="M606 34 800 0V444L606 392Z" fill={isik ? '#fff3c4' : '#3a3560'} />
        <rect y="376" width="800" height="84" fill={isik ? '#a8754a' : '#4a3a4a'} />
        {isik && (
          <>
            <path d="M150 226 700 17V417L150 246Z" fill="#fff0a0" opacity="0.5" />
            {/* elmanın arkasında ışığın ulaşamadığı bölge */}
            <path d={`M${x} ${236 - 33}L700 ${236 - boy / 2}V${236 + boy / 2}L${x} ${236 + 33}Z`} fill="#5b5478" opacity="0.38" />
            <Resim ad="apple" x={703} y={236} g={boy * 0.58} h={boy} stil={{ filter: 'brightness(0)', opacity: 0.72 }} />
          </>
        )}
        <Hedef id="masa" ad="Masanın üstü">
          <rect x="30" y="120" width="190" height="260" rx="26" fill={isik ? 'transparent' : 'rgba(255,255,255,.1)'} stroke={isik ? 'none' : '#fff'} strokeWidth="4" strokeDasharray="14 10" />
          {isik ? <g transform="rotate(19 100 240)"><Resim ad="lab/fener" x={94} y={244} g={170} h={100} /></g> : <Yazi x={125} y={262} b={60} renk="#8a7fc0">?</Yazi>}
        </Hedef>
        <rect x={x - 5} y="266" width="10" height="112" fill="#7a5230" /><ellipse cx={x} cy="380" rx="32" ry="8" fill="#5f3f24" />
        <Resim ad="apple" x={x} y={236} g={72} stil={{ filter: isik ? undefined : 'brightness(.35)' }} />
        {isik && <Yazi x={440} y={442} b={27}>Gölgenin boyu: {Math.round(boy / 4)} cm</Yazi>}
      </Sahne>
      {p.adim === 0 && (
        <Tepsi>
          <Tasi id="ay" ad="Ay" resim="moon" /><Tasi id="fener" ad="Fener" resim="lab/fener" /><Tasi id="kitap" ad="Kitap" resim="book" /><Tasi id="top" ad="Top" resim="ball" />
        </Tepsi>
      )}
      {(p.adim === 1 || p.adim === 2) && <Kaydirici ad="Elmanın yeri" okunus="Elmayı kaydır" deger={x} min={270} max={610} adim={10} degis={kaydir} sol="Fenere yakın" sag="Duvara yakın" />}
      {p.adim >= 3 && (
        <Soru
          hata={p.hata}
          dogru={() => { labSes('ding'); p.patlat('AYNEN ÖYLE!', 400, 180, 'isik'); p.bitir(3) }}
          secenekler={[
            { metin: 'Elma ışığı geçirmedi', resim: 'apple' },
            { metin: 'Duvar boyandı', resim: 'paint', ipucu: 'Işığı kapatsak gölge kaybolurdu. Demek ki boya değil.' },
            { metin: 'Elma ışık yaydı', resim: 'bulb', ipucu: 'Işık elmadan değil, fenerden geldi.' },
          ]}
        />
      )}
    </TasimaAlani>
  )
}
