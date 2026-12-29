/** Öğrencinin sınıf bağı (ana sayfa → Ödevlerim). Sunucu: src/bulut/uyelik.ts */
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

/** ÖĞRENCİ → Ödevlerim → Sınıfa katıl: kod yazılır; katıldığı sınıf görünür, ayrılmak iki dokunuştur */
export function SinifKarti({ degisti, kapat }: { degisti: (adlar: string[]) => void; kapat: () => void }) {
  const [liste, setListe] = useState<{ id: string; ad: string; seviye: number }[] | null>(null)
  const [hata, setHata] = useState('')
  const [emin, setEmin] = useState<string | null>(null)
  const al = async (yeni = false) => { const r = await katildigimSiniflar(); if (!r.ok) return setHata(r.hata); setListe(r.veri); if (yeni) degisti(r.veri.map((x) => x.ad)) }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => void al(), [])
  const ayril = async (id: string) => { const r = await siniftanAyril(id); setEmin(null); if (r.ok) void al(true); else setHata(r.hata) }
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3"><h2 className="mk-display flex-1 text-[24px]">{liste?.length ? 'Sınıfım' : 'Sınıfa katıl'}</h2><button onClick={kapat} aria-label="Kapat" className="grid h-11 w-11 place-items-center rounded-full bg-[#ece6fb] text-[20px] font-bold">×</button></div>
      {liste?.map((s) => (
        <div key={s.id} className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-[18px] bg-[#e9f7df] py-2 pl-4 pr-2">
          <span className="min-w-[120px] flex-1 leading-tight"><b className="block text-[18px]">{s.ad}</b><span className="text-[14.5px] font-medium" style={SOFT}>{s.seviye}. sınıf · Ödevlerin kendiliğinden gelir</span></span>
          {emin === s.id
            ? <span className="flex gap-2"><button onClick={() => void ayril(s.id)} className={`${ACIK} text-[#b3261e]`}>Evet, ayrıl</button><button onClick={() => setEmin(null)} className={ACIK}>Vazgeç</button></span>
            : <button onClick={() => { sfx('tap'); setEmin(s.id) }} aria-label={`${s.ad} sınıfından ayrıl`} className="min-h-[44px] px-3 text-[14.5px] font-semibold underline" style={SOFT}>Ayrıl</button>}
        </div>
      ))}
      <p className="text-[16px] font-medium leading-snug">{liste?.length ? 'Başka bir sınıfın kodu varsa yaz.' : 'Öğretmeninin verdiği 6 haneli kodu yaz.'}</p>
      <KodSatiri ad="Sınıf kodu" boy={6} dugme="Katıl" gonder={async (k) => { const r = await sinifaKatil(k); setHata(''); if (!r.ok) return r.hata; await al(true); return null }} />
      <p className="text-[14px] font-medium leading-snug" style={SOFT}>Öğretmenin takma adını, yıldızlarını ve etkinlik sonuçlarını görür.</p>
      {hata && <p role="status" className="font-bold text-[#b3261e]">{hata}</p>}
    </div>
  )
}
