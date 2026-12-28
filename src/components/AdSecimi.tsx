/** TAKMA AD SEÇİMİ — alınmış ad için boştaki öneriler ve ad başka hesabın çıkınca açılan pencere. */
import { useState } from 'react'
import { adDegistir } from '../bulut/takmaAd'
import { sfx } from '../audio/sfx'
import { useGame } from '../state/store'
import { Modal, PanelDugme } from './SettingsDialog'

export function AdOnerileri({ oneri, sec }: { oneri: string[]; sec: (ad: string) => void }) {
  if (!oneri.length) return null
  return (
    <div className="flex flex-wrap items-center justify-center gap-2" role="group" aria-label="Boştaki takma adlar">
      {oneri.map((o) => (
        <button key={o} type="button" onClick={() => { sfx('tap'); sec(o) }} className="min-h-[44px] rounded-full border-2 border-[#b9d3f6] bg-white px-4 text-[16px] font-semibold text-[#175cc4]">{o}</button>
      ))}
    </div>
  )
}

export function AdSecimi() {
  const adSor = useGame((s) => s.adSor)
  const ekran = useGame((s) => s.screen.name)
  // oyunun ortasında açılmaz
  if (!adSor || (ekran !== 'panel' && ekran !== 'kim')) return null
  return <Pencere key={adSor.ad} {...adSor} />
}

function Pencere({ ad, oneri }: { ad: string; oneri: string[] }) {
  const [yeni, setYeni] = useState('')
  const [oneriler, setOneriler] = useState(oneri)
  const [hata, setHata] = useState('')
  const [mesgul, setMesgul] = useState(false)
  const kapat = () => useGame.setState({ adSor: null })
  const kaydet = async (a: string) => {
    if (mesgul) return
    if (!a.trim()) return setHata('Yeni takma adını yaz.')
    setMesgul(true)
    const r = await adDegistir(a)
    setMesgul(false)
    if (r.ok) { sfx('correct'); return kapat() }
    setHata(r.hata)
    if (r.oneri.length) setOneriler(r.oneri)
  }
  return (
    <Modal onClose={kapat} label="Yeni takma ad seç">
      <form onSubmit={(e) => { e.preventDefault(); void kaydet(yeni) }} className="flex flex-col items-center gap-4 text-center">
        <h2 className="mk-display text-[26px] font-semibold leading-tight">Yeni bir takma ad seç</h2>
        <p className="text-[17px] font-medium leading-snug">“{ad}” adını başka bir öğrenci kullanıyor. Herkesin takma adı farklı olmalı. Yıldızların ve ilerlemen aynen kalır.</p>
        <input autoFocus aria-label="Yeni takma ad" value={yeni} onChange={(e) => { setHata(''); setYeni(e.target.value.slice(0, 16)) }} className="mk-display h-14 w-full rounded-[18px] border-2 border-[#b9d3f6] bg-white px-4 text-center text-[21px] font-semibold outline-none focus:border-[#1f6fe0]" />
        <AdOnerileri oneri={oneriler} sec={(o) => { setHata(''); setYeni(o) }} />
        {hata && <p role="alert" className="font-semibold text-[#b8302c]">{hata}</p>}
        <div className="grid w-full grid-cols-2 gap-2.5">
          <PanelDugme onClick={kapat}>Sonra</PanelDugme>
          <button type="submit" disabled={mesgul} className="mk-display min-h-[52px] w-full rounded-full bg-[#1f6fe0] px-4 text-[18px] font-semibold text-white transition active:scale-[0.98] disabled:opacity-60">{mesgul ? 'Bekle…' : 'Kaydet'}</button>
        </div>
      </form>
    </Modal>
  )
}
