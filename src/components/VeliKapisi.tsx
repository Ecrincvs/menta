/**
 * EBEVEYN KAPISI — aile hesabında veli şifresi (4 rakam) sorulur; şifre henüz yoksa yazılı çarpma sorusu çıkar.
 * `belirle` verilirse (Ebeveyn Paneli → Ayarlar ilk kez açılırken) sorudan sonra veli şifresi belirlenir.
 */
import { useState, type FormEvent, type ReactNode } from 'react'
import { hesapSifresiDogru, pinDene, pinDenemeSil, pinOzeti, pinTam, pinTemizle } from '../bulut/veliPin'
import { sfx } from '../audio/sfx'
import { useGame } from '../state/store'
import { PanelDugme } from './SettingsDialog'

type Kapi = { onPass: () => void; onCancel: () => void }
const KUTU = 'mk-display h-16 rounded-[18px] border-2 border-[#cdbbf6] bg-white text-center text-[32px] outline-none focus:border-[#6a45e0]'

export function ParentGate({ onPass, onCancel, belirle = false }: Kapi & { belirle?: boolean }) {
  const { veliPin, rol, misafir } = useGame()
  const [adim, setAdim] = useState<'sor' | 'unuttum' | 'yeni'>('sor')
  if (adim === 'yeni') return <PinBelirle onTamam={onPass} onCancel={onCancel} />
  if (adim === 'unuttum') return <HesapSifresi onPass={() => setAdim('yeni')} onCancel={() => setAdim('sor')} />
  if (rol === 'ogrenci' && veliPin) return <PinSor kayit={veliPin} onPass={onPass} onCancel={onCancel} unuttum={misafir ? undefined : () => setAdim('unuttum')} />
  return <IslemKapisi onPass={() => (belirle && rol === 'ogrenci' && !misafir ? setAdim('yeni') : onPass())} onCancel={onCancel} />
}

function Cerceve({ baslik, yazi, hata, dugme, mesgul, gonder, onCancel, children }: { baslik: string; yazi: ReactNode; hata: string; dugme: string; mesgul?: boolean; gonder: () => void; onCancel: () => void; children: ReactNode }) {
  const yolla = (e: FormEvent) => { e.preventDefault(); if (!mesgul) gonder() }
  return (
    <form onSubmit={yolla} className="flex flex-col items-center gap-4 text-center">
      <h2 className="mk-display text-[26px] leading-tight">{baslik}</h2>
      <div className="text-[17px] font-bold leading-snug">{yazi}</div>
      {children}
      {hata && <p role="alert" className="font-black text-[var(--mk-red-dark)]">{hata}</p>}
      <div className="grid w-full grid-cols-2 gap-2.5">
        <PanelDugme onClick={onCancel}>Vazgeç</PanelDugme>
        <button type="submit" disabled={mesgul} className="mk-display min-h-[52px] w-full rounded-full bg-[linear-gradient(180deg,#7446ea,#5a2fd0)] px-4 text-[18px] leading-tight text-white shadow-[0_5px_14px_rgba(90,47,208,0.28)] transition active:scale-[0.98] disabled:opacity-60">{mesgul ? 'Bekle…' : dugme}</button>
      </div>
    </form>
  )
}

const PinKutusu = ({ ad, deger, degis, ilk }: { ad: string; deger: string; degis: (s: string) => void; ilk?: boolean }) => (
  <input type="password" inputMode="numeric" autoComplete="off" autoFocus={ilk} aria-label={ad} value={deger} onChange={(e) => degis(pinTemizle(e.target.value))} className={`${KUTU} w-44 tracking-[0.3em]`} />
)

function PinSor({ kayit, onPass, onCancel, unuttum }: Kapi & { kayit: string; unuttum?: () => void }) {
  const [pin, setPin] = useState('')
  const [hata, setHata] = useState('')
  const [mesgul, setMesgul] = useState(false)
  const dene = async (p = pin) => {
    if (!pinTam(p)) return setHata('Şifre 4 rakamdır.')
    setMesgul(true)
    const r = await pinDene(p, kayit)
    setMesgul(false)
    if (r.ok) return onPass()
    setPin('')
    setHata(r.hata)
  }
  return (
    <Cerceve baslik="Veli Şifresi" yazi="4 haneli veli şifrenizi yazın." hata={hata} dugme="Gir" mesgul={mesgul} gonder={() => void dene()} onCancel={onCancel}>
      <PinKutusu ad="Veli şifresi" deger={pin} degis={(p) => { setHata(''); setPin(p) }} ilk />
      {unuttum && <button type="button" onClick={() => { sfx('tap'); unuttum() }} className="min-h-[44px] px-2 text-[15px] font-bold text-[#5b3fd6] underline">Veli şifremi unuttum</button>}
    </Cerceve>
  )
}

/** unutulan veli şifresi: hesabın kendi şifresini bilen yenisini belirler */
function HesapSifresi({ onPass, onCancel }: Kapi) {
  const [sifre, setSifre] = useState('')
  const [hata, setHata] = useState('')
  const [mesgul, setMesgul] = useState(false)
  const dene = async () => {
    if (!sifre) return setHata('Hesap şifresini yazın.')
    setMesgul(true)
    const r = await hesapSifresiDogru(sifre)
    setMesgul(false)
    if (r.ok) onPass()
    else setHata(r.hata)
  }
  return (
    <Cerceve baslik="Veli Şifremi Unuttum" yazi="E-postanızla giriş yaparken kullandığınız hesap şifresini yazın, sonra yeni veli şifrenizi belirleyin." hata={hata} dugme="Devam" mesgul={mesgul} gonder={() => void dene()} onCancel={onCancel}>
      <input type="password" autoComplete="current-password" autoFocus aria-label="Hesap şifresi" value={sifre} onChange={(e) => { setHata(''); setSifre(e.target.value) }} className={`${KUTU} w-full px-4 !text-[20px]`} />
    </Cerceve>
  )
}

export function PinBelirle({ onTamam, onCancel }: { onTamam: () => void; onCancel: () => void }) {
  const [pin, setPin] = useState('')
  const [tekrar, setTekrar] = useState('')
  const [hata, setHata] = useState('')
  const [mesgul, setMesgul] = useState(false)
  const kaydet = async () => {
    if (!pinTam(pin)) return setHata('Şifre 4 rakam olmalı.')
    if (pin !== tekrar) return setHata('İki şifre aynı değil.')
    setMesgul(true)
    useGame.setState({ veliPin: await pinOzeti(pin) })
    pinDenemeSil()
    setMesgul(false)
    onTamam()
  }
  return (
    <Cerceve baslik="Veli Şifresi Belirleyin" yazi="Süre sınırı gibi ayarlar ve satın alma bu 4 rakamla açılır. Çocuğunuzla paylaşmayın." hata={hata} dugme="Kaydet" mesgul={mesgul} gonder={() => void kaydet()} onCancel={onCancel}>
      <div className="grid grid-cols-2 gap-3 text-[15px] font-bold">
        <label className="flex flex-col items-center gap-1">Yeni şifre<input type="password" inputMode="numeric" autoComplete="off" autoFocus aria-label="Yeni veli şifresi" value={pin} onChange={(e) => { setHata(''); setPin(pinTemizle(e.target.value)) }} className={`${KUTU} w-full tracking-[0.2em]`} /></label>
        <label className="flex flex-col items-center gap-1">Tekrar<input type="password" inputMode="numeric" autoComplete="off" aria-label="Veli şifresi tekrar" value={tekrar} onChange={(e) => { setHata(''); setTekrar(pinTemizle(e.target.value)) }} className={`${KUTU} w-full tracking-[0.2em]`} /></label>
      </div>
    </Cerceve>
  )
}

/** okuma bilen bir yetişkinin çözebileceği yazılı çarpma sorusu (sınıfta yarışma kurma gibi, veliye özel olmayan yerler) */
export function IslemKapisi({ onPass, onCancel }: Kapi) {
  const [q] = useState(() => ({ a: 6 + Math.floor(Math.random() * 4), b: 6 + Math.floor(Math.random() * 4) }))
  const [val, setVal] = useState('')
  const [hata, setHata] = useState('')
  const words = ['sıfır', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz']
  return (
    <Cerceve baslik="Ebeveyn Kontrolü" yazi={<>Devam etmek için yazıyla verilen işlemi çözün:<br /><span className="mk-display text-[24px]">{words[q.a]} çarpı {words[q.b]} kaç eder?</span></>} hata={hata} dugme="Gir" gonder={() => (Number(val) === q.a * q.b ? onPass() : setHata('Cevap hatalı, tekrar deneyin.'))} onCancel={onCancel}>
      <input inputMode="numeric" aria-label="Cevap" value={val} onChange={(e) => { setHata(''); setVal(e.target.value.replace(/\D/g, '').slice(0, 3)) }} className={`${KUTU} w-40`} />
    </Cerceve>
  )
}
