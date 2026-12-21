/**
 * YENİ DENEY DÜZENİ — referans: docs/reference/lab-01-fasulye.jpg
 * Tam ekran deney sayfası: sade üst çubuk, başlık, iki aşama, büyük sahne ve alt düğme. Yan menü yoktur.
 * Referansı gelen deneyler (YENI_TASARIM) bu düzeni kullanır; diğerleri şimdilik eski düzende.
 */
import { motion } from 'framer-motion'
import { useEffect, useState, type ReactNode } from 'react'
import { sfx } from '../audio/sfx'
import { Logo } from '../components/Logo'
import { SettingsDialog } from '../components/SettingsDialog'
import { Obj } from '../components/ui/Obj'
import { deneyAc } from '../odeme/erisim'
import type { Badge } from '../rewards/badges'
import { useGame } from '../state/store'
import { DENEYLER, type Deney } from './experimentsData'
import { labSes, useSesDugmesi } from './soundEffects'

const EVRELER = ['Dene', 'Öğren & Ödül']
export interface Sonuc { yildiz: 1 | 2 | 3; cicek: number; rozetler: Badge[] }

const KUTU = 'rounded-[14px] border-2 border-[#f3cfae] bg-[#fffaf1] shadow-[0_3px_8px_rgba(160,100,50,0.13)]'
const SES = 'M4 9.500h3.500L12 5.500v13L7.500 14.500H4zM15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11'
const SESSIZ = 'M4 9.500h3.500L12 5.500v13L7.500 14.500H4zM16 9.500l5 5M21 9.500l-5 5'
const menta = () => useGame.getState().go({ name: 'panel', sekme: 'lab' })

export function DeneyDuzeni({ d, evre, ikon, tam = false, children }: { d: Deney; evre: number; /** sahne üst çubuğun altındaki bütün sayfayı kaplar; başlık çubukta durur (geniş ekran) */ tam?: boolean; /** başlığın yanındaki küçük resimler */ ikon: string[]; children: ReactNode }) {
  const [ayar, setAyar] = useState(false)
  const ses = useSesDugmesi()
  const simgeler = ikon.map((k) => <span key={k} className="ml-[0.2em] hidden align-[-0.12em] sm:inline-block">{k === 'yelkenli' ? <Yelkenli /> : <Obj name={k} size="1.05em" shadow={false} />}</span>)
  const ders = d.meb[0]?.startsWith('FB') ? 'FEN BİLİMLERİ' : 'HAYAT BİLGİSİ'
  return (
    <div className="absolute inset-0 overflow-y-auto overflow-x-hidden text-[#2a2118]" style={{ background: 'linear-gradient(160deg,#fffdf6 0%,#fff7e8 45%,#ffecd6 100%)' }}>
      <div className="flex min-h-full flex-col">
        <header className="flex items-center gap-[clamp(8px,1.6vw,28px)] border-b-2 border-[#f6dcc2] bg-[#fffcf5]/80 px-[clamp(10px,2vw,36px)] py-[clamp(7px,0.9vw,16px)] ks:py-1">
          <button onClick={() => { sfx('tap'); menta() }} aria-label="Deneyden çık" className={`${KUTU} flex min-h-[44px] items-center gap-2 px-[clamp(11px,1.1vw,18px)] text-[clamp(15px,1.15vw,20px)] font-bold`}>
            <Cizgi yol="M19 12H5M11 6l-6 6 6 6" />
            <span className="hidden whitespace-nowrap sm:inline ks:hidden">Deneylerden Çık</span>
          </button>
          <span className={`ks:hidden ${tam ? 'pc:max-[1199px]:hidden' : ''}`}><Logo size="panel" /></span>
          {tam && (
            <div className="hidden min-w-0 border-l-2 border-[#f3d8bd] pl-[clamp(10px,1.2vw,26px)] pc:block">
              <span className="inline-block whitespace-nowrap rounded-full bg-[#fde2c8] px-3 text-[clamp(12px,0.95vw,19px)] font-extrabold tracking-wide text-[#9a4d10]">{d.sinif}. SINIF • {ders}</span>
              <h1 className="text-[clamp(17px,1.500vw,32px)] font-extrabold leading-[1.15] text-[#5a2f0e]">{d.ad} Deneyi{simgeler}</h1>
            </div>
          )}
          <span className="hidden min-w-0 truncate text-[18px] font-extrabold ks:block" aria-hidden>{d.ad} Deneyi</span>
          <div className="ml-auto flex items-center gap-[clamp(9px,1.8vw,34px)]">
            <button onClick={ses.degistir} aria-label={ses.acik ? 'Sesi kapat' : 'Sesi aç'} className={`hidden h-11 min-w-11 grid-flow-col place-items-center gap-2 text-[clamp(15px,1.05vw,20px)] font-bold ks:grid ${tam ? 'pc:grid' : ''}`}><Cizgi yol={ses.acik ? SES : SESSIZ} />{tam && <span className="hidden whitespace-nowrap min-[1400px]:inline">{ses.acik ? 'Ses Açık' : 'Ses Kapalı'}</span>}</button>
            <button onClick={() => { sfx('tap'); setAyar(true) }} aria-label="Ayarlar" className="hidden h-11 w-11 place-items-center border-l-2 border-[#f3d8bd] pl-2 text-[#4b4a55] pc:grid">
              <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden><circle cx="12" cy="12" r="3.2" /><path d="M10.300 3h3.400l.6 2.600 2 .9 2.300-1.400 2.400 2.400-1.400 2.300.8 2 2.600.6v0l-2.600 1.800-.8 2 1.400 2.300-2.400 2.400-2.300-1.400-2 .8-.6 2.700h-3.400l-.6-2.700-2-.8-2.300 1.400L3 18.500l1.400-2.300-.8-2L1 13.600v-3.200l2.600-.6.8-2L3 5.500l2.400-2.400 2.300 1.400 2-.9z" transform="translate(1.2 1) scale(.9)" /></svg>
            </button>
          </div>
        </header>

        <div className={`relative px-[clamp(10px,2vw,36px)] pt-[clamp(8px,1vw,18px)] text-center ks:hidden ${tam ? 'pc:z-20 pc:h-0 pc:!pt-0' : 'kp:flex kp:items-center kp:justify-center kp:gap-6'}`}>
          <button onClick={ses.degistir} aria-pressed={!ses.acik} aria-label={ses.acik ? 'Sesi kapat' : 'Sesi aç'} className={`${KUTU} ${tam ? 'pc:hidden' : ''} absolute right-[clamp(10px,2vw,36px)] top-[clamp(8px,1vw,18px)] flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 px-[clamp(9px,1.1vw,18px)] text-[clamp(15px,1.15vw,20px)] font-bold`}>
            <Cizgi yol={ses.acik ? SES : SESSIZ} />
            <span className="hidden pc:inline">{ses.acik ? 'Ses Açık' : 'Ses Kapalı'}</span>
          </button>
          <span className={`${tam ? 'pc:hidden' : 'kp:hidden'} inline-block rounded-full bg-[#fde2c8] px-4 py-0.5 text-[clamp(13px,1.05vw,18px)] font-extrabold tracking-wide text-[#9a4d10]`}>{d.sinif}. SINIF • {ders}</span>
          <h1 className={`${tam ? 'pc:hidden' : 'kp:!mx-0 kp:!text-[25px]'} mx-auto max-w-[calc(100%-104px)] text-[clamp(19px,3.6vw,34px)] pc:text-[clamp(21px,2.35vw,42px)] font-extrabold leading-[1.15] text-[#17120d]`}>{d.ad} Deneyi{simgeler}</h1>
          <ol className={`mt-[clamp(5px,0.6vw,10px)] flex items-center justify-center gap-[clamp(4px,0.7vw,12px)] ${tam ? 'pc:relative pc:top-[clamp(8px,1vw,22px)] pc:mx-auto pc:!mt-0 pc:w-fit pc:rounded-full pc:bg-[#fffaf1] pc:p-[clamp(5px,0.5vw,12px)] pc:shadow-[0_4px_12px_rgba(120,70,30,0.2)]' : 'kp:!mt-0'}`} aria-label="Deneyin aşamaları">
            {EVRELER.map((e, i) => (
              <li key={e} aria-current={i === evre ? 'step' : undefined} className="flex items-center gap-[clamp(4px,0.7vw,12px)]">
                {i > 0 && <span className="text-[#a9a29b] max-[359px]:hidden"><Cizgi yol="M4 12h15M14 7l5 5-5 5" b={18} /></span>}
                <span className={`flex items-center gap-1 whitespace-nowrap rounded-full border-2 px-[clamp(8px,1.2vw,20px)] py-[3px] text-[clamp(12px,2vw,17px)] font-bold pc:text-[clamp(13px,1.15vw,20px)] ${i === evre ? 'border-[#b9a0f5] bg-white text-[#4a22c9] shadow-[0_0_12px_rgba(140,100,240,0.4)]' : i < evre ? 'border-transparent bg-[#d3f0de] text-[#17663a]' : 'border-transparent bg-[#fde6d0] text-[#7d5636]'}`}>
                  {i < evre && <Cizgi yol="M5 12.500l4.500 4.500L19 7.500" b={16} />}
                  {i + 1}. {e}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <main className={`relative flex min-h-0 flex-1 flex-col ${tam && evre === 0 ? 'px-[clamp(10px,2vw,36px)] pb-3 pt-2 gen:p-0' : `px-[clamp(10px,2vw,36px)] pb-[clamp(10px,1.2vw,20px)] pt-[clamp(8px,1vw,18px)] ${tam ? 'pc:pt-[clamp(58px,5.500vw,96px)]' : ''}`}`}>{children}</main>
      </div>
      {ayar && <SettingsDialog onClose={() => setAyar(false)} />}
    </div>
  )
}

export function Cizgi({ yol, b = 24 }: { yol: string; b?: number }) {
  return <svg viewBox="0 0 24 24" width={b} height={b} fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" className="shrink-0" aria-hidden><path d={yol} /></svg>
}

/** Büyük turuncu ana düğme */
export function AnaDugme({ children, onClick, hazir = true, nabiz = false }: { children: ReactNode; onClick: () => void; hazir?: boolean; nabiz?: boolean }) {
  return (
    <motion.button
      onClick={onClick}
      animate={nabiz ? { scale: [1, 1.05, 1] } : { scale: 1 }}
      transition={nabiz ? { duration: 1.1, repeat: Infinity } : undefined}
      whileTap={{ scale: 0.96 }}
      className="flex min-h-[54px] items-center justify-center gap-2.5 rounded-full border-[3px] px-[clamp(24px,2.8vw,50px)] text-[clamp(19px,1.7vw,29px)] font-extrabold text-white"
      style={hazir ? { background: 'linear-gradient(180deg,#f79a1c,#dd6a00)', borderColor: '#ffc266', boxShadow: '0 6px 18px rgba(240,140,20,.45), inset 0 2px 0 rgba(255,255,255,.55)', textShadow: '0 1px 3px rgba(120,50,0,.65)' } : { background: '#efdcc6', borderColor: '#e6cdb0', color: '#76593c' }}
    >
      {children}
    </motion.button>
  )
}

/** Sahne resmi bulanık zemin olur, üstünde kart durur (Öğren aşaması) */
function Cerceve({ zemin, children }: { zemin: string; children: ReactNode }) {
  return (
    <section className="relative grid flex-1 place-items-center overflow-hidden rounded-[24px] border-[3px] border-[#f0c39b] p-[clamp(10px,1.8vw,30px)]">
      <img src={zemin} alt="" draggable={false} className="absolute inset-0 h-full w-full scale-[1.6] object-cover" />
      <span className="absolute inset-0 bg-[#fff6e8]/45" />
      {children}
    </section>
  )
}

export function SonucYeni({ d, zemin, tilki, sonuc, yeniden }: { d: Deney; zemin: string; tilki: string; sonuc: Sonuc; yeniden: () => void }) {
  useEffect(() => {
    labSes('alkis')
    sfx('zafer')
    const t = [1, 2, 3].map((k) => setTimeout(() => k <= sonuc.yildiz && sfx('star'), 500 + k * 320))
    return () => t.forEach(clearTimeout)
  }, [sonuc.yildiz])
  const ayni = DENEYLER.filter((x) => x.sinif === d.sinif)
  const siradaki = ayni[(ayni.indexOf(d) + 1) % ayni.length]
  const yan = `${KUTU} min-h-[54px] px-[clamp(16px,2vw,34px)] text-[clamp(16px,1.35vw,22px)] font-extrabold`
  return (
    <>
      <Cerceve zemin={zemin}>
        <motion.section initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 220, damping: 22 }} aria-label="Deney tamamlandı" className="relative grid w-full max-w-[1120px] overflow-hidden rounded-[24px] border-[3px] border-[#f3cfae] bg-[#fffaf1] shadow-[0_12px_30px_rgba(140,80,30,0.2)] gen:grid-cols-[0.8fr_1.2fr]">
          <div className="flex flex-col items-center justify-center gap-[clamp(8px,1vw,16px)] bg-[#fff0d9] p-[clamp(14px,1.8vw,28px)] text-center">
            <img src={tilki} alt="" draggable={false} className="h-[clamp(76px,9vw,150px)] w-auto ks:hidden" />
            <h2 className="text-[clamp(21px,2vw,32px)] font-extrabold leading-tight">Deney tamam!</h2>
            <div className="flex gap-1" role="img" aria-label={`${sonuc.yildiz} yıldız`}>
              {[1, 2, 3].map((k) => <motion.span key={k} initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 0.4 + k * 0.3, type: 'spring', stiffness: 260, damping: 13 }}><Obj name="star" size="clamp(44px,4.4vw,72px)" gri={k > sonuc.yildiz} /></motion.span>)}
            </div>
            <p className="flex flex-wrap justify-center gap-2 text-[clamp(15px,1.3vw,21px)] font-extrabold">
              <span className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1"><Obj name="star" size={24} shadow={false} /> +{sonuc.yildiz} Başarı Puanı</span>
              <span className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1"><Obj name="flower" size={24} shadow={false} /> +{sonuc.cicek} Çiçek</span>
            </p>
            {sonuc.rozetler.map((b) => <p key={b.id} className="flex items-center gap-1.5 text-[clamp(14px,1.15vw,18px)] font-bold"><Obj name="medal" size={24} shadow={false} /> Yeni rozet: {b.title}</p>)}
          </div>
          <div className="p-[clamp(14px,2vw,32px)]">
            <h3 className="text-[clamp(20px,2vw,32px)] font-extrabold leading-tight text-[#9a4d10]">{d.neden.baslik}</h3>
            <p className="mt-1 text-[clamp(16px,1.4vw,22px)] font-semibold leading-snug">{d.neden.metin}</p>
            <ul className="mt-[clamp(8px,1vw,16px)] flex flex-col gap-[clamp(6px,0.7vw,12px)]">
              {d.neden.maddeler.map((m) => <li key={m} className="flex items-start gap-2.5 text-[clamp(15px,1.3vw,21px)] font-semibold leading-snug"><Onay tamam /> {m}</li>)}
            </ul>
            <p className="mt-[clamp(8px,1vw,16px)] border-t-2 border-[#f6dcc2] pt-[clamp(8px,0.9vw,14px)] text-[clamp(14px,1.15vw,18px)] font-semibold text-[#6b4a2c]"><b>Evde dene:</b> {d.evde}</p>
          </div>
        </motion.section>
      </Cerceve>
      <div className="mt-[clamp(8px,1vw,18px)] flex flex-wrap items-center justify-center gap-3">
        <button className={yan} onClick={yeniden}>Yeniden dene</button>
        <AnaDugme onClick={() => void deneyAc(siradaki.id)}>Sıradaki deney</AnaDugme>
        <button className={yan} onClick={menta}>Bütün deneyler</button>
      </div>
    </>
  )
}

/** Yapılacaklar listesindeki kutucuk */
export function Onay({ tamam }: { tamam: boolean }) {
  return (
    <span className="mt-[1px] grid h-[1.35em] w-[1.35em] shrink-0 place-items-center rounded-[6px] border-[2.500px]" style={{ borderColor: tamam ? '#249a57' : '#d9c3ab', color: '#249a57' }}>
      {tamam && <motion.svg initial={{ scale: 0 }} animate={{ scale: 1 }} viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" strokeWidth="3.500" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12.500l4.500 4.500L19 7.500" /></motion.svg>}
    </span>
  )
}

/** küçük yelkenli resmi (başlıkta ve listelerde) */
export const Yelkenli = () => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden><path d="M11 2v14" stroke="#7a4a22" strokeWidth="1.500" /><path d="M10 3 3 15h7Z" fill="#ffb02e" /><path d="M12.500 5 20 15h-7.500Z" fill="#ef4a3c" /><path d="M2 17h20l-3 5H5Z" fill="#a8642f" /></svg>
)
