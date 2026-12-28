/**
 * VELİ ONAYI — hesap açıkken öğrenci hesabının kendi şifresi sorulur (ayrı veli şifresi yoktur; proje sahibi 2026-12-28).
 * Misafirde ve hesapsız kullanımda yazılı çarpma sorusu çıkar.
 */
import { useState, type FormEvent, type ReactNode } from 'react'
import { hesapAcik, hesapSifresiDogru } from '../bulut/veliOnay'
import { PanelDugme } from './SettingsDialog'

type Kapi = { onPass: () => void; onCancel: () => void }
const KUTU = 'mk-display h-16 rounded-[18px] border-2 border-[#cdbbf6] bg-white text-center text-[32px] outline-none focus:border-[#6a45e0]'

export function ParentGate(p: Kapi) {
  const [acik] = useState(hesapAcik)
  return acik ? <HesapSifresi {...p} /> : <IslemKapisi {...p} />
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

/** hesabın kendi şifresi: öğrenci hesabına girerken kullanılan şifrenin aynısı */
function HesapSifresi({ onPass, onCancel }: Kapi) {
  const [sifre, setSifre] = useState('')
  const [hata, setHata] = useState('')
  const [mesgul, setMesgul] = useState(false)
  const dene = async () => {
    if (!sifre) return setHata('Şifreyi yazın.')
    setMesgul(true)
    const r = await hesapSifresiDogru(sifre)
    setMesgul(false)
    if (r.ok) onPass()
    else setHata(r.hata)
  }
  return (
    <Cerceve baslik="Veli Onayı" yazi="Öğrenci hesabına girerken kullandığınız şifreyi yazın." hata={hata} dugme="Devam" mesgul={mesgul} gonder={() => void dene()} onCancel={onCancel}>
      <input type="password" autoComplete="current-password" autoFocus aria-label="Hesap şifresi" value={sifre} onChange={(e) => { setHata(''); setSifre(e.target.value) }} className={`${KUTU} w-full px-4 !text-[20px]`} />
      <p className="text-[14px] font-medium leading-snug">Şifrenizi unuttuysanız hesaptan çıkıp giriş penceresindeki “Şifremi unuttum”a dokunun.</p>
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
