/** ÖDEV HAZIRLAMA → KİME: sınıf seçilir; bütün sınıfa, seçilen öğrencilere ya da gruplara (ortak çalışma) verilir. Sınıf seçilmezse dosya/bağlantıyla gönderilir. */
import { useEffect, useState } from 'react'
import { siniflarim, type Sinif } from '../bulut/uyelik'
import { bulutVar } from '../bulut/ayar'
import { gruplaraAyir, type OdevGrubu } from '../odev/sinifOdevi'
import { sfx } from '../audio/sfx'

const SOFT = '#5b6486'
const cip = (s: boolean) => `min-h-[44px] rounded-full border-2 px-4 text-[14.5px] font-extrabold transition active:scale-95 ${s ? 'border-[#5b3fd6] bg-[#5b3fd6] text-white' : 'border-[#b9a8ee] bg-white'}`
export interface Hedef { sinif: string; ad: string; tur: 'hepsi' | 'secili' | 'ortak'; secili: string[]; gruplar: OdevGrubu[] }
export const hedefHatasi = (h: Hedef, soru: number): string | null =>
  h.tur === 'secili' && !h.secili.length ? 'Ödevin verileceği öğrencileri seç.'
    : h.tur !== 'ortak' ? null
      : !h.gruplar.length ? 'Ortak çalışma için sınıfta en az 2 öğrenci olmalı.'
        : h.gruplar.some((g) => g.uyeler.length < 2) ? 'Her grupta en az 2 öğrenci olmalı.'
          : h.gruplar.some((g) => g.uyeler.length > soru) ? 'Bir grupta soru sayısından fazla öğrenci var. Soru ekle ya da grupları küçült.' : null

const karistir = (l: string[]) => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a }

export function OdevHedefi({ ilk, sabit, hedef, degis }: { /** ödev sınıfın içinden veriliyor: sınıf yeniden sorulmaz */ sabit?: boolean; /** açılışta seçilecek sınıf; 'yok': dosya/bağlantı */ ilk?: string; hedef: Hedef | null; degis: (h: Hedef | null) => void }) {
  const [liste, setListe] = useState<Sinif[]>([])
  const [boy, setBoy] = useState(2)
  const sec = (s: Sinif) => degis({ sinif: s.id, ad: s.ad, tur: 'hepsi', secili: [], gruplar: [] })
  useEffect(() => {
    if (!bulutVar) return
    let durdu = false
    void siniflarim().then((r) => {
      if (durdu || !r.ok) return
      setListe(r.veri)
      const s = r.veri.find((x) => x.id === ilk) ?? (ilk ? undefined : r.veri[0])
      if (s) sec(s)
    })
    return () => { durdu = true }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  if (!liste.length) return null
  const s = liste.find((x) => x.id === hedef?.sinif)
  const ad = (id: string) => s?.ogrenciler.find((o) => o.id === id)?.veri.nickname || 'Öğrenci'
  const kur = (n: number) => { setBoy(n); if (hedef && s) degis({ ...hedef, tur: 'ortak', gruplar: gruplaraAyir(karistir(s.ogrenciler.map((o) => o.id)), n) }) }
  /** öğrenciyi sonraki gruba geçirir */
  const tasi = (id: string, i: number) => hedef && degis({ ...hedef, gruplar: hedef.gruplar.map((g, k) => ({ ...g, uyeler: k === (i + 1) % hedef.gruplar.length ? [...g.uyeler, id] : g.uyeler.filter((u) => u !== id) })) })
  return (
    <div className="flex flex-col gap-2">
      <span className="text-[14px] font-extrabold">{sabit ? '3. Kimlere?' : '3. Hangi sınıfa?'}</span>
      {!sabit && <div role="radiogroup" aria-label="Hangi sınıfa?" className="flex flex-wrap gap-1.5">
        {liste.map((x) => <button key={x.id} type="button" role="radio" aria-checked={hedef?.sinif === x.id} onClick={() => { sfx('tap'); sec(x) }} className={cip(hedef?.sinif === x.id)}>{x.ad} ({x.ogrenciler.length})</button>)}
        <button type="button" role="radio" aria-checked={!hedef} onClick={() => { sfx('tap'); degis(null) }} className={cip(!hedef)}>Dosya ya da bağlantıyla</button>
      </div>}
      {hedef && s && (
        <>
          <div role="radiogroup" aria-label="Kimlere?" className="flex flex-wrap gap-1.5">
            {([['hepsi', 'Bütün sınıf'], ['secili', 'Seçtiklerim'], ['ortak', 'Ortak çalışma']] as const).map(([id, y]) => <button key={id} type="button" role="radio" aria-checked={hedef.tur === id} onClick={() => { sfx('tap'); if (id === 'ortak') kur(boy); else degis({ ...hedef, tur: id }) }} className={cip(hedef.tur === id)}>{y}</button>)}
          </div>
          {hedef.tur === 'hepsi' && <p className="text-[14px] font-semibold" style={{ color: SOFT }}>Ödev, sınıftaki herkesin ana sayfasına düşer. Sonradan katılan öğrenci de görür.</p>}
          {hedef.tur === 'secili' && (
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Sınıftan öğrenci seç">
              {s.ogrenciler.map((o) => { const v = hedef.secili.includes(o.id); return <button key={o.id} type="button" aria-pressed={v} onClick={() => degis({ ...hedef, secili: v ? hedef.secili.filter((x) => x !== o.id) : [...hedef.secili, o.id] })} className={`min-h-[44px] rounded-full border-2 px-4 text-[14.5px] font-extrabold ${v ? 'border-[#22a845] bg-[#e3f5d6]' : 'border-[#d8cff3] bg-white'}`}>{v ? '✓ ' : ''}{ad(o.id)}</button> })}
            </div>
          )}
          {hedef.tur === 'ortak' && (
            <>
              <p className="text-[14px] font-semibold" style={{ color: SOFT }}>Sorular gruptaki öğrencilere sırayla paylaştırılır; herkes kendi bölümünü yapar. Öğrenciler birbirine yazamaz.</p>
              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Grup büyüklüğü">
                {[2, 3, 4].map((n) => <button key={n} type="button" aria-pressed={boy === n} onClick={() => { sfx('tap'); kur(n) }} className={cip(boy === n)}>{n} kişilik</button>)}
                <button type="button" onClick={() => { sfx('tap'); kur(boy) }} className={cip(false)}>Karıştır</button>
              </div>
              {hedef.gruplar.length === 0 && <p className="text-[14px] font-bold text-[#b8302c]">Ortak çalışma için sınıfta en az 2 öğrenci olmalı.</p>}
              <ul className="grid gap-2 sm:grid-cols-2">
                {hedef.gruplar.map((g, i) => (
                  <li key={g.ad} className="rounded-[16px] border-2 border-[#e0d7f7] bg-[#f8f5fe] p-2.5"><b className="text-[14.5px]">{g.ad}</b>
                    <span className="mt-1.5 flex flex-wrap gap-1.5">{g.uyeler.map((u) => <button key={u} type="button" disabled={hedef.gruplar.length < 2} onClick={() => { sfx('tap'); tasi(u, i) }} aria-label={`${ad(u)}: sonraki gruba geçir`} className="min-h-[44px] rounded-full border-2 border-[#d8cff3] bg-white px-3.5 text-[14.5px] font-extrabold">{ad(u)}</button>)}</span>
                  </li>
                ))}
              </ul>
              {hedef.gruplar.length > 1 && <p className="text-[13.5px] font-semibold" style={{ color: SOFT }}>Öğrencinin adına dokunursan sonraki gruba geçer.</p>}
            </>
          )}
        </>
      )}
    </div>
  )
}
