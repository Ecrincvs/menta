import { motion } from 'framer-motion'
import { yerelOturumKapat } from '../bulut/yerelHesap'
import { MENTABOOKS_ACIK } from '../kitaplar/ayar'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useGame } from '../state/store'
import { CandyButton } from './ui/Controls'
import { sfx } from '../audio/sfx'
import { hasTurkishVoice } from '../audio/speech'
import { bulutVar, cikisYap, hesabiSil } from '../bulut/hesap'
import { GizlilikMetni } from './Gizlilik'
import { yedekCoz, yedekIndir, yedekYukle, type Yedek } from '../state/yedek'

export function Modal({ children, onClose, label }: { children: React.ReactNode; onClose: () => void; label: string }) {
  return (
    <motion.div
      className="fixed inset-0 z-50 grid place-items-center bg-[rgba(30,20,60,0.45)] p-[clamp(12px,4vw,24px)] backdrop-blur-[3px]"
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
        className="mk-card relative max-h-[88dvh] w-[min(460px,100%)] overflow-y-auto p-[clamp(14px,3.6vw,24px)]"
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}

function Toggle({ label, on, onChange }: { label: string; on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      role="switch"
      aria-checked={on}
      onClick={() => {
        sfx('tap')
        onChange(!on)
      }}
      className="flex min-h-[54px] w-full items-center justify-between gap-3 rounded-2xl bg-white/70 px-4 text-left"
    >
      <span className="mk-display min-w-0 text-[clamp(16px,4.4vw,21px)]">{label}</span>
      <span className={`relative h-9 w-16 shrink-0 rounded-full transition ${on ? 'bg-[var(--mk-green)]' : 'bg-[#d9c7a6]'}`}>
        <motion.span layout className="absolute top-1 h-7 w-7 rounded-full bg-white shadow" style={{ left: on ? 32 : 4 }} />
      </span>
    </button>
  )
}

export function SettingsDialog({ onClose }: { onClose: () => void }) {
  const { settings, setSetting, go, grade, rol } = useGame()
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
          <CandyButton color="green" onClick={() => setAdim(null)}>
            Geri
          </CandyButton>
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
            <CandyButton color="green" onClick={() => setAdim(null)}>
              Vazgeç
            </CandyButton>
            <CandyButton color="red" onClick={() => void sil()}>
              {siliniyor ? 'Siliniyor…' : 'Evet, kalıcı olarak sil'}
            </CandyButton>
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
          <h2 className="mk-title mb-1 text-center text-[clamp(24px,6vw,32px)]">Ayarlar</h2>
          {/* sesli anlatım yalnızca 1. sınıfta vardır */}
          {grade === 1 && <Toggle label="Sesli anlatım" on={settings.voice} onChange={(v) => setSetting('voice', v)} />}
          {grade === 1 && !voiceOk && settings.voice && (
            <p className="px-2 text-[14px] font-bold text-[var(--mk-ink-soft)]">Seslendirme şu an kullanılamıyor: hazır ses dosyası yok ve yeni ses üretimi kapalı.</p>
          )}
          <Toggle label="Ses efektleri" on={settings.sfx} onChange={(v) => setSetting('sfx', v)} />
          <Toggle label="Sakin mod (az hareket)" on={settings.calm} onChange={(v) => setSetting('calm', v)} />
          <div className={`mt-2 grid gap-2.5 ${rol === 'ogretmen' ? '' : 'sm:grid-cols-2'}`}>
            {rol !== 'ogretmen' && (
              <CandyButton color="purple" onClick={() => setGate(true)}>
                Ebeveyn Paneli
              </CandyButton>
            )}
            <CandyButton color="green" onClick={onClose}>
              Tamam
            </CandyButton>
          </div>
          {/* yedek: ilerleme yalnızca bu cihazda durduğu için dosyaya alınıp başka cihaza taşınabilir */}
          {!bulutVar && <div className="flex flex-col items-center gap-1.5 rounded-[18px] bg-[#f3effd] px-3 py-2.5 text-[#1b2559]">
            <div className="flex flex-wrap justify-center gap-2">
              <button onClick={() => { sfx('tap'); yedekIndir(); setYedekNot('Yedek dosyası indirildi. Başka cihazda “Yedekten yükle” ile açabilirsin.') }} className="min-h-[42px] rounded-full border-2 border-[#b9a8ee] bg-white px-4 text-[14px] font-extrabold transition active:scale-95">İlerlemeyi yedekle</button>
              <button onClick={() => yedekDosya.current?.click()} className="min-h-[42px] rounded-full border-2 border-[#b9a8ee] bg-white px-4 text-[14px] font-extrabold transition active:scale-95">Yedekten yükle</button>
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
            </div>
            {bekleyen && (
              <div className="flex flex-col items-center gap-1.5 text-center" role="alertdialog" aria-label="Yedeği yükle">
                <p className="text-[13.5px] font-bold leading-snug">
                  {bekleyen.ad ? `“${bekleyen.ad}” adlı` : 'Seçilen'} yedek{bekleyen.tarih ? ` (${new Date(bekleyen.tarih).toLocaleDateString('tr-TR')})` : ''} bu cihazdaki ilerlemenin <b>yerine geçecek</b>. Emin misin?
                </p>
                <div className="flex gap-2">
                  <button onClick={() => { yedekYukle(bekleyen); setBekleyen(null); setYedekNot('Yedek yüklendi.'); sfx('correct') }} className="mk-display min-h-[40px] rounded-full bg-[#22a845] px-4 text-[15px] text-white">Evet, yükle</button>
                  <button onClick={() => setBekleyen(null)} className="min-h-[40px] rounded-full border-2 border-[#b9a8ee] bg-white px-4 text-[14px] font-extrabold">Vazgeç</button>
                </div>
              </div>
            )}
            {yedekNot && <p className="text-center text-[13px] font-bold text-[#5b6486]" role="status">{yedekNot}</p>}
          </div>}
          {yonetici && (
            <CandyButton color="purple" onClick={() => { onClose(); go({ name: 'yonetici' }) }}>
              MentaBooks Yönetici Paneli
            </CandyButton>
          )}
          {/* hesaptan çık: giriş sayfasına döner; ilerleme bu cihazda saklı kalır */}
          <button
            onClick={() => {
              sfx('tap')
              onClose()
              cikis()
            }}
            className="mk-display mx-auto mt-1 min-h-[46px] rounded-full border-2 border-[#f1b7b4] bg-white px-6 text-[17px] text-[#b8302c] transition active:scale-95"
          >
            Hesaptan çık
          </button>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[13.5px] font-extrabold">
            <button onClick={() => { sfx('tap'); setAdim('gizlilik') }} className="min-h-[36px] px-1 text-[#5b3fd6] underline">
              Gizlilik ve KVKK
            </button>
            <button onClick={() => { sfx('tap'); setSilNot(''); setAdim('silKapi') }} className="min-h-[36px] px-1 text-[#b8302c] underline">
              Hesabımı sil
            </button>
          </div>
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
      <h2 className="mk-title text-[30px]">Ebeveyn Kontrolü</h2>
      <p className="text-[18px] font-extrabold">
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
        className="mk-display h-16 w-40 rounded-2xl border-4 border-[var(--mk-cream-edge)] bg-white text-center text-[32px] outline-none focus:border-[var(--mk-sky)]"
      />
      {err && <p className="font-black text-[var(--mk-red-dark)]">Cevap hatalı, tekrar deneyin.</p>}
      <div className="flex gap-3">
        <CandyButton color="orange" onClick={onCancel}>
          Vazgeç
        </CandyButton>
        <CandyButton
          color="green"
          onClick={() => {
            if (Number(val) === q.a * q.b) onPass()
            else setErr(true)
          }}
        >
          Gir
        </CandyButton>
      </div>
    </div>
  )
}
