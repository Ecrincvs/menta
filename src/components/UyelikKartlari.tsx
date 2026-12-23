/** Aile hesabındaki sınıf bağı (Ebeveyn Paneli → Ayarlar). Sunucu: src/bulut/uyelik.ts */
import { useEffect, useState } from 'react'
import { bagKodu, katildigimSiniflar, sinifaKatil, siniftanAyril } from '../bulut/uyelik'
import { sfx } from '../audio/sfx'

const DUGME = 'min-h-[48px] rounded-full bg-[linear-gradient(180deg,#8348de,#6a33d0)] px-6 text-[16px] font-extrabold text-white transition active:scale-95 disabled:opacity-50'
const ACIK = 'min-h-[48px] rounded-full border-2 border-[#d9c6f6] bg-white px-5 text-[16px] font-extrabold transition active:scale-95'
const SOFT = { color: '#5f5386' }

/** kod yazma satırı (sınıfa katıl) */
export function KodSatiri({ ad, boy, dugme, gonder }: { ad: string; boy: number; dugme: string; gonder: (kod: string) => Promise<string | null> }) {
  const [kod, setKod] = useState('')
  const [not, setNot] = useState('')
  const [mesgul, setMesgul] = useState(false)
  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault()
        if (mesgul) return
        if (kod.length < boy) return setNot(`Kod ${boy} haneli olmalı.`)
        setMesgul(true); setNot('')
        const hata = await gonder(kod)
        setMesgul(false)
        if (hata) return setNot(hata)
        sfx('correct'); setKod('')
      }}
    >
      <div className="flex flex-wrap gap-2">
        <input value={kod} onChange={(e) => setKod(bagKodu(e.target.value, boy))} aria-label={ad} placeholder={ad} autoComplete="off" autoCapitalize="characters" spellCheck={false} className={`min-h-[48px] min-w-[150px] flex-1 rounded-[16px] border-2 border-[#d9c6f6] bg-white px-4 text-[17px] font-bold outline-none focus:border-[#8a4df0] ${kod ? 'tracking-[0.16em]' : ''}`} />
        <button type="submit" disabled={mesgul} className={DUGME}>{mesgul ? 'Bekle…' : dugme}</button>
      </div>
      <p role="status" className="pt-1.5 text-[15px] font-bold text-[#b3261e] empty:hidden">{not}</p>
    </form>
  )
}

export function SinifKarti() {
  const [liste, setListe] = useState<{ id: string; ad: string; seviye: number }[]>([])
  const [hata, setHata] = useState('')
  const al = async () => { const r = await katildigimSiniflar(); if (r.ok) setListe(r.veri); else setHata(r.hata) }
  useEffect(() => void al(), [])
  return (
    <>
      <p className="mb-3 font-semibold" style={SOFT}>Öğretmenin verdiği sınıf kodunu yazınca öğretmen; takma adı, yıldızları ve etkinlik özetini görür.</p>
      {liste.map((s) => (
        <p key={s.id} className="mb-2 flex items-center gap-3 rounded-[14px] bg-[#f6eefe] py-1.5 pl-4 pr-1.5 font-bold"><span className="min-w-0 flex-1 truncate">{s.ad} · {s.seviye}. sınıf</span><button onClick={async () => { sfx('tap'); const r = await siniftanAyril(s.id); if (r.ok) void al(); else setHata(r.hata) }} className={ACIK}>Ayrıl</button></p>
      ))}
      <KodSatiri ad="Sınıf kodu" boy={6} dugme="Katıl" gonder={async (k) => { const r = await sinifaKatil(k); if (!r.ok) return r.hata; await al(); return null }} />
      {hata && <p role="status" className="mt-2 font-bold text-[#b3261e]">{hata}</p>}
    </>
  )
}
