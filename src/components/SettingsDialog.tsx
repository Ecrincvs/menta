import { motion } from 'framer-motion'
import { yerelOturumKapat } from '../bulut/yerelHesap'
import { MENTABOOKS_ACIK } from '../kitaplar/ayar'
import { useEffect, useMemo, useRef, useState } from 'react'
import { misafirdenCik, useGame } from '../state/store'
import { sfx } from '../audio/sfx'
import { hasTurkishVoice } from '../audio/speech'
import { bulutVar, cikisYap, hesabiSil } from '../bulut/hesap'
import { GizlilikMetni } from './Gizlilik'
import { yedekCoz, yedekIndir, yedekYukle, type Yedek } from '../state/yedek'

export function Modal({ children, onClose, label }: { children: React.ReactNode; onClose: () => void; label: string }) {
  return (
    <motion.div
      className="fixed inset-0 z-50 grid place-items-center bg-[rgba(47,33,128,0.32)] p-[clamp(12px,4vw,24px)] backdrop-blur-[3px]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={label}
    >
      <motion.div
        initial={{ scale: 0.7, y: 40 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.8, y: 20 }}
        transition={{ type: 'spring', stiffness: 320, damping: 22 }}
        className="relative max-h-[90dvh] w-[min(460px,100%)] overflow-y-auto rounded-[28px] border-2 border-[#dccff5] bg-[#fdf7f0] p-[clamp(14px,3.6vw,24px)] text-[#1b2559] shadow-[0_18px_44px_rgba(70,50,140,0.28)]"
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}

const IKON = {
  ses: 'M4 9.500h3.500L12 5.500v13L7.500 14.500H4zM15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11',
  anlatim: 'M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3ZM6 11a6 6 0 0 0 12 0M12 17v4M9 21h6',
  sakin: 'M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500Z',
  ebeveyn: 'M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7ZM2.500 20c0-4 3-6 6.500-6s6.500 2 6.500 6M17 12.500a2.500 2.500 0 1 0 0-5M18 15c2.200.5 3.500 2.200 3.500 5',
  yedekle: 'M12 4v11M7.500 11 12 15.500 16.500 11M4.500 19.500h15',
  yukle: 'M12 15.500V4.500M7.500 9 12 4.500 16.500 9M4.500 19.500h15',
  gizlilik: 'M12 3 4.500 6v5.500c0 4.500 3 7.800 7.500 9.500 4.500-1.700 7.500-5 7.500-9.500V6ZM9 12l2.200 2.200L15.200 10',
  kitap: 'M12 6.500C10 5 7 4.500 4 5v13c3-.5 6 0 8 1.500 2-1.500 5-2 8-1.500V5c-3-.5-6 0-8 1.500ZM12 6.500v13',
  cikis: 'M10 4.500H5.500v15H10M10 12h10M16 8l4 4-4 4',
}
const Cizim = ({ yol, b = 22 }: { yol: string; b?: number }) => <svg viewBox="0 0 24 24" width={b} height={b} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0" aria-hidden><path d={yol} /></svg>
const GRUP = 'overflow-hidden rounded-[20px] border-2 border-[#e6defb] bg-white divide-y-2 divide-[#f3eefe]'
const SATIR = 'flex min-h-[54px] w-full items-center gap-3 px-3 py-1.5 text-left text-[clamp(16px,4.2vw,18px)] font-bold transition-colors hover:bg-[#faf7ff]'
const Daire = ({ yol }: { yol: string }) => <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[12px] bg-[#e6defb] text-[#5b3fd6]"><Cizim yol={yol} /></span>

/** Ayar satırı: soldaki simge, ad ve sağda ok */
function Satir({ ikon, children, onClick }: { ikon: keyof typeof IKON; children: React.ReactNode; onClick: () => void }) {
  return (
    <button onClick={() => { sfx('tap'); onClick() }} className={SATIR}>
      <Daire yol={IKON[ikon]} />
      <span className="min-w-0 flex-1">{children}</span>
      <span className="text-[#9a86e0]"><Cizim yol="M9 5l7 7-7 7" b={18} /></span>
    </button>
  )
}

function Toggle({ label, ikon, on, onChange }: { label: string; ikon: keyof typeof IKON; on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button role="switch" aria-checked={on} onClick={() => { sfx('tap'); onChange(!on) }} className={SATIR}>
      <Daire yol={IKON[ikon]} />
      <span className="min-w-0 flex-1">{label}</span>
      <span className={`relative h-8 w-14 shrink-0 rounded-full transition-colors ${on ? 'bg-[#6a45e0]' : 'bg-[#a79fc0]'}`}>
        <motion.span layout className="absolute top-1 h-6 w-6 rounded-full bg-white shadow" style={{ left: on ? 28 : 4 }} />
      </span>
    </button>
  )
}

/** Panellerdeki düğme: mor ana düğme, beyaz ikinci düğme, kırmızı silme düğmesi */
export function PanelDugme({ tur = 'ikinci', onClick, children }: { tur?: 'ana' | 'ikinci' | 'sil'; onClick: () => void; children: React.ReactNode }) {
  const renk = tur === 'ana' ? 'border-transparent bg-[linear-gradient(180deg,#7446ea,#5a2fd0)] text-white shadow-[0_5px_14px_rgba(90,47,208,0.28)]' : tur === 'sil' ? 'border-transparent bg-[#c2352f] text-white' : 'border-[#cdbbf6] bg-white text-[#4a2fb0]'
  return <button onClick={() => { sfx('tap'); onClick() }} className={`mk-display min-h-[52px] w-full rounded-full border-2 px-4 text-[18px] leading-tight transition active:scale-[0.98] ${renk}`}>{children}</button>
}

export function SettingsDialog({ onClose }: { onClose: () => void }) {
  const { settings, setSetting, go, grade, rol, misafir } = useGame()
  const cikis = () => {
    void cikisYap()
    yerelOturumKapat()
    useGame.setState({ oturum: false, screen: { name: 'giris' }, history: [] })
  }
  const [gate, setGate] = useState(false)
  // hesap silme: ebeveyn kapısı → açık onay → silme; gizlilik metni ayrı sayfa
  const [adim, setAdim] = useState<null | 'silKapi' | 'silOnay' | 'gizlilik'>(null)
  const [silNot, setSilNot] = useState('')
  const [siliniyor, setSiliniyor] = useState(false)
  // MentaBooks yöneticisi (yetki sunucuda denetlenir; düğme yalnızca yönetici hesabında görünür)
  const [yonetici, setYonetici] = useState(false)
  useEffect(() => {
    if (bulutVar && MENTABOOKS_ACIK) void import('../kitaplar/veri').then((m) => m.yoneticiMi()).then(setYonetici)
  }, [])
  const sil = async () => {
    if (siliniyor) return
    setSiliniyor(true)
    setSilNot('')
    const r = await hesabiSil()
    setSiliniyor(false)
    if (r.ok) onClose()
    else setSilNot(r.hata ?? 'Hesap silinemedi.')
  }
  const yedekDosya = useRef<HTMLInputElement>(null)
  const [bekleyen, setBekleyen] = useState<Yedek | null>(null)
  const [yedekNot, setYedekNot] = useState('')
  const voiceOk = useMemo(() => hasTurkishVoice(), [])
  return (
    <Modal onClose={onClose} label="Ayarlar">
      {adim === 'gizlilik' ? (
        <div className="flex max-h-[70dvh] flex-col gap-3">
          <div className="overflow-y-auto pr-1">
            <GizlilikMetni />
          </div>
          <PanelDugme tur="ana" onClick={() => setAdim(null)}>Geri</PanelDugme>
        </div>
      ) : adim === 'silKapi' ? (
        <ParentGate onPass={() => setAdim('silOnay')} onCancel={() => setAdim(null)} />
      ) : adim === 'silOnay' ? (
        <div className="flex flex-col gap-3 text-center" role="alertdialog" aria-label="Hesabı sil">
          <h2 className="mk-title text-[clamp(22px,5.6vw,28px)] text-[#b8302c]">Hesap silinsin mi?</h2>
          <p className="text-[15px] font-bold leading-snug text-[#3b4468]">
            Hesap, e-posta kaydı ve <b>bütün ilerleme</b> (yıldızlar, çiçekler, rozetler, arkadaşlar) kalıcı olarak silinir. Bu işlem <b>geri alınamaz</b>.
          </p>
          {silNot && <p role="alert" className="rounded-[12px] bg-[#fde8e7] px-3 py-2 text-[14px] font-bold text-[#b8302c]">{silNot}</p>}
          <div className="grid gap-2.5 sm:grid-cols-2">
            <PanelDugme onClick={() => setAdim(null)}>Vazgeç</PanelDugme>
            <PanelDugme tur="sil" onClick={() => void sil()}>{siliniyor ? 'Siliniyor…' : 'Evet, kalıcı olarak sil'}</PanelDugme>
          </div>
        </div>
      ) : gate ? (
        <ParentGate
          onPass={() => {
            onClose()
            go({ name: 'parent' })
          }}
          onCancel={() => setGate(false)}
        />
      ) : (
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <h2 className="mk-display text-[clamp(23px,6vw,28px)] leading-none">Ayarlar</h2>
            <button onClick={() => { sfx('tap'); onClose() }} aria-label="Kapat" className="grid h-11 w-11 place-items-center rounded-full border-2 border-[#dccff5] bg-white text-[#5b3fd6]"><Cizim yol="M6 6l12 12M18 6 6 18" /></button>
          </div>
          <div className={GRUP}>
            {/* sesli anlatım yalnızca 1. sınıfta vardır */}
            {grade === 1 && <Toggle ikon="anlatim" label="Sesli anlatım" on={settings.voice} onChange={(v) => setSetting('voice', v)} />}
            <Toggle ikon="ses" label="Ses efektleri" on={settings.sfx} onChange={(v) => setSetting('sfx', v)} />
            <Toggle ikon="sakin" label="Sakin mod (az hareket)" on={settings.calm} onChange={(v) => setSetting('calm', v)} />
          </div>
          {grade === 1 && !voiceOk && settings.voice && (
            <p className="px-2 text-[14px] font-bold text-[#5b6486]">Seslendirme şu an kullanılamıyor: hazır ses dosyası yok ve yeni ses üretimi kapalı.</p>
          )}
          {/* yedek: ilerleme yalnızca bu cihazda durduğu için dosyaya alınıp başka cihaza taşınabilir */}
          <div className={GRUP}>
            {rol !== 'ogretmen' && <Satir ikon="ebeveyn" onClick={() => setGate(true)}>Ebeveyn Paneli</Satir>}
            {yonetici && <Satir ikon="kitap" onClick={() => { onClose(); go({ name: 'yonetici' }) }}>MentaBooks Yönetici Paneli</Satir>}
            {!bulutVar && !misafir && <Satir ikon="yedekle" onClick={() => { yedekIndir(); setYedekNot('Yedek dosyası indirildi. Başka cihazda “Yedekten yükle” ile açabilirsin.') }}>İlerlemeyi yedekle</Satir>}
            {!bulutVar && !misafir && <Satir ikon="yukle" onClick={() => yedekDosya.current?.click()}>Yedekten yükle</Satir>}
            <Satir ikon="gizlilik" onClick={() => setAdim('gizlilik')}>Gizlilik ve KVKK</Satir>
          </div>
          {!bulutVar && <div className={`flex-col items-center gap-1.5 ${bekleyen || yedekNot ? 'flex' : 'hidden'}`}>
              <input
                ref={yedekDosya}
                type="file"
                accept=".mentayedek,.json,application/json"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0]
                  e.target.value = ''
                  if (!f) return
                  void f.text().then((t) => {
                    const y = yedekCoz(t)
                    setBekleyen(y)
                    setYedekNot(y ? '' : 'Bu dosya bir MentaDers yedeği değil.')
                  })
                }}
              />
            {bekleyen && (
              <div className="flex flex-col items-center gap-1.5 text-center" role="alertdialog" aria-label="Yedeği yükle">
                <p className="text-[13.5px] font-bold leading-snug">
                  {bekleyen.ad ? `“${bekleyen.ad}” adlı` : 'Seçilen'} yedek{bekleyen.tarih ? ` (${new Date(bekleyen.tarih).toLocaleDateString('tr-TR')})` : ''} bu cihazdaki ilerlemenin <b>yerine geçecek</b>. Emin misin?
                </p>
                <div className="flex gap-2">
                  <button onClick={() => { yedekYukle(bekleyen); setBekleyen(null); setYedekNot('Yedek yüklendi.'); sfx('correct') }} className="mk-display min-h-[40px] rounded-full bg-[#5a2fd0] px-4 text-[15px] text-white">Evet, yükle</button>
                  <button onClick={() => setBekleyen(null)} className="min-h-[40px] rounded-full border-2 border-[#b9a8ee] bg-white px-4 text-[14px] font-extrabold">Vazgeç</button>
                </div>
              </div>
            )}
            {yedekNot && <p className="text-center text-[13px] font-bold text-[#5b6486]" role="status">{yedekNot}</p>}
          </div>}
          {/* hesaptan çık: giriş sayfasına döner; ilerleme bu cihazda saklı kalır */}
          {misafir ? (
            <div className="flex flex-col gap-2">
              <p className="px-2 text-center text-[14.5px] font-bold text-[#5b6486]">Misafirsin, yaptıkların kaydedilmez.</p>
              <PanelDugme tur="ana" onClick={() => { onClose(); misafirdenCik() }}>Hesap aç ya da giriş yap</PanelDugme>
            </div>
          ) : <div className="flex items-center justify-between gap-3">
            <button onClick={() => { sfx('tap'); onClose(); cikis() }} className="flex min-h-[46px] items-center gap-2 rounded-full border-2 border-[#dccff5] bg-white px-5 text-[16px] font-bold text-[#4a2fb0] transition active:scale-95">
              <Cizim yol={IKON.cikis} b={20} /> Hesaptan çık
            </button>
            <button onClick={() => { sfx('tap'); setSilNot(''); setAdim('silKapi') }} className="min-h-[46px] px-2 text-[15px] font-bold text-[#b8302c]">Hesabımı sil</button>
          </div>}
        </div>
      )}
    </Modal>
  )
}

/** Ebeveyn kapısı: okuma bilen bir yetişkinin çözebileceği yazılı çarpma sorusu */
export function ParentGate({ onPass, onCancel }: { onPass: () => void; onCancel: () => void }) {
  const [q] = useState(() => {
    const a = 6 + Math.floor(Math.random() * 4)
    const b = 6 + Math.floor(Math.random() * 4)
    return { a, b }
  })
  const [val, setVal] = useState('')
  const [err, setErr] = useState(false)
  const words = ['sıfır', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz']
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <h2 className="mk-display text-[26px] leading-tight">Ebeveyn Kontrolü</h2>
      <p className="text-[17px] font-bold">
        Devam etmek için yazıyla verilen işlemi çözün:
        <br />
        <span className="mk-display text-[24px]">
          {words[q.a]} çarpı {words[q.b]} kaç eder?
        </span>
      </p>
      <input
        inputMode="numeric"
        aria-label="Cevap"
        value={val}
        onChange={(e) => {
          setErr(false)
          setVal(e.target.value.replace(/\D/g, '').slice(0, 3))
        }}
        className="mk-display h-16 w-40 rounded-[18px] border-2 border-[#cdbbf6] bg-white text-center text-[32px] outline-none focus:border-[#6a45e0]"
      />
      {err && <p className="font-black text-[var(--mk-red-dark)]">Cevap hatalı, tekrar deneyin.</p>}
      <div className="grid w-full grid-cols-2 gap-2.5">
        <PanelDugme onClick={onCancel}>Vazgeç</PanelDugme>
        <PanelDugme tur="ana" onClick={() => (Number(val) === q.a * q.b ? onPass() : setErr(true))}>Gir</PanelDugme>
      </div>
    </div>
  )
}
