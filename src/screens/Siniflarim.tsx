/** ÖĞRETMEN → SINIFLARIM: sınıf açılır, kodu öğrencilere verilir; katılan öğrencinin özeti sunucudan kendiliğinden gelir (src/bulut/uyelik.ts) */
import { createPortal } from 'react-dom'
import { useEffect, useState } from 'react'
import { siniflarim, sinifAc, sinifSil, siniftanCikar, type Sinif } from '../bulut/uyelik'
import { bulutVar } from '../bulut/ayar'
import { useGame } from '../state/store'
import { ilerlemeOzeti } from '../odev/raporGonder'
import { sfx } from '../audio/sfx'
import { SINIF_ODEV_OLAYI, sinifOdevListesi } from '../bulut/sinifOdev'
import { katilim, type SinifOdevi } from '../odev/sinifOdevi'
import { SinifOdevleri } from './SinifOdevleri'
import { OdevHazirla } from './OdevPaneli'
import { AnimatePresence } from 'framer-motion'

const INK = '#1b2559'
const MOR = '#5b3fd6'
const SOFT = '#5b6486'
const acik = 'min-h-[44px] rounded-full border-2 border-[#b9a8ee] bg-white px-4 text-[14.5px] font-extrabold transition active:scale-95 disabled:opacity-40'

/** sayac: sınıflardaki öğrenci sayısı ve yıldızları (panelin üst sayaçları için) */
export function Siniflarim({ sayac }: { sayac: (s: { ogrenci: number; yildiz: number; odev: number }) => void }) {
  const [liste, setListe] = useState<Sinif[] | null>(null)
  const [not, setNot] = useState('')
  const [ad, setAd] = useState('')
  const [seviye, setSeviye] = useState(0)
  /** adı “2-A” gibi rakamla başlıyorsa düzey kendiliğinden seçilir */
  const duzey = seviye || Number(/^\s*([1-4])(?!\d)/.exec(ad)?.[1] ?? 0)
  const [mesgul, setMesgul] = useState(false)
  /** onay bekleyen silme: sınıf ya da sınıf:öğrenci */
  const [emin, setEmin] = useState<string | null>(null)
  const [odevler, setOdevler] = useState<Record<string, SinifOdevi[]>>({})
  const [bolum, setBolum] = useState<Record<string, 'odev' | 'ogrenci'>>({})
  /** ekranda duran sınıf */
  const [secili, setSecili] = useState<string | null>(null)
  const [yeniAcik, setYeniAcik] = useState(false)
  /** açıkken öğrenci çıkarma ve sınıf silme görünür */
  const [duzenle, setDuzenle] = useState(false)
  /** ödev hazırlanan sınıf */
  const [hazirla, setHazirla] = useState<string | null>(null)
  const al = async () => {
    const r = await siniflarim()
    if (r.ok) {
      setListe(r.veri)
      // iki sınıfta birden olan öğrenci bir kez sayılır
      const tek = [...new Map(r.veri.flatMap((s) => s.ogrenciler).map((o) => [o.id, o])).values()]
      const say = (odev: number) => sayac({ ogrenci: tek.length, yildiz: tek.reduce((a, o) => a + (o.veri.stars ?? 0), 0), odev })
      const l = await Promise.all(r.veri.map(async (s) => [s.id, await sinifOdevListesi(s.id)] as const))
      const yeni = Object.fromEntries(l.flatMap(([id, x]) => (x.ok ? [[id, x.veri]] : [])))
      const hatali = l.find(([, x]) => !x.ok)?.[1]
      if (hatali && !hatali.ok) setNot(hatali.hata)
      setOdevler((e) => ({ ...e, ...yeni }))
      say(Object.values(yeni).reduce((a, x) => a + x.length, 0))
    }
    else { setListe((l) => l ?? []); setNot(r.hata) }
  }
  useEffect(() => {
    if (!bulutVar) return
    const bak = () => { if (document.visibilityState === 'visible') void al() }
    bak()
    const t = setInterval(bak, 60_000)
    document.addEventListener('visibilitychange', bak); window.addEventListener(SINIF_ODEV_OLAYI, bak)
    return () => { clearInterval(t); document.removeEventListener('visibilitychange', bak); window.removeEventListener(SINIF_ODEV_OLAYI, bak) }
  }, [])
  if (!bulutVar) return null
  const ac = async () => {
    if (mesgul) return
    if (!ad.trim()) return setNot('Önce sınıfın adını yaz (örnek: 2-A).')
    if (!duzey) return setNot('Kaçıncı sınıf olduğunu seç: 1, 2, 3 ya da 4.')
    setMesgul(true)
    const r = await sinifAc(ad, duzey)
    setMesgul(false)
    if (!r.ok) return setNot(r.hata)
    sfx('correct'); setNot(`“${ad.trim()}” açıldı.`); setAd(''); setSeviye(0); setYeniAcik(false); setSecili(r.id)
    void al()
  }
  const sil = async (is: Promise<{ ok: true } | { ok: false; hata: string }>) => { const r = await is; setEmin(null); setDuzenle(false); setNot(r.ok ? '' : r.hata); void al() }
  const kopyala = async (kod: string) => {
    try { await navigator.clipboard.writeText(kod); setNot(`Sınıf kodu kopyalandı: ${kod}`) } catch { setNot(`Sınıf kodu: ${kod}`) }
  }
  const s = liste?.find((x) => x.id === secili) ?? liste?.[0]
  const formAcik = liste?.length === 0 || yeniAcik
  const sinifSec = (id: string | null) => { sfx('tap'); setNot(''); setEmin(null); setDuzenle(false); setYeniAcik(id === null); if (id) setSecili(id) }
  const sekme = s ? (bolum[s.id] ?? 'odev') : 'odev'
  return (
    <section aria-label="Sınıflarım" className="flex flex-col gap-4 rounded-[28px] bg-white p-[clamp(16px,2vw,28px)] shadow-[0_10px_30px_rgba(70,50,140,0.12)]" style={{ color: INK }}>
      {liste === null && <p className="font-semibold" style={{ color: SOFT }}>Sınıfların yükleniyor…</p>}

      {/* sınıf seçimi: ekranda hep tek sınıf durur */}
      {!!liste?.length && (liste.length > 1 || formAcik) && (
        <nav aria-label="Sınıf seç" className="flex flex-wrap items-center gap-2">
          {liste.map((x) => { const v = !formAcik && x.id === s?.id; return <button key={x.id} aria-pressed={v} onClick={() => sinifSec(x.id)} className="mk-display min-h-[44px] rounded-full px-5 text-[17px] transition active:scale-95" style={v ? { background: INK, color: '#fff' } : { background: '#f1edfb' }}>{x.ad}</button> })}
          <button aria-pressed={formAcik} onClick={() => sinifSec(formAcik ? (s?.id ?? null) : null)} className="min-h-[44px] rounded-full px-4 text-[15px] font-bold" style={{ color: MOR }}>{formAcik ? 'Vazgeç' : '+ Yeni sınıf'}</button>
        </nav>
      )}

      {liste && formAcik && (
        <form onSubmit={(e) => { e.preventDefault(); void ac() }} aria-label="Yeni sınıf aç" className="mx-auto flex w-full max-w-[520px] flex-col gap-3 py-2">
          <h2 className="mk-display text-[clamp(22px,2.2vw,28px)] leading-tight">Sınıfını aç</h2>
          <p className="-mt-2 text-[15.5px] font-medium" style={{ color: SOFT }}>Bir kod çıkacak. Öğrencilerin bu kodla sınıfına katılır.</p>
          <label className="flex flex-col gap-1.5 text-[15px] font-bold">Sınıfın adı
            <input value={ad} onChange={(e) => { setAd(e.target.value.slice(0, 24)); setNot('') }} placeholder="Örnek: 2-A" aria-label="Yeni sınıfın adı" className="min-h-[50px] w-full rounded-[16px] border-2 border-[#d8cff3] px-4 text-[17px] font-semibold outline-none focus:border-[#7b5fe0]" />
          </label>
          <div className="flex flex-col gap-1.5 text-[15px] font-bold">Kaçıncı sınıf?
            <div role="radiogroup" aria-label="Kaçıncı sınıf?" className="grid grid-cols-4 gap-2">
              {[1, 2, 3, 4].map((n) => <button key={n} type="button" role="radio" aria-checked={duzey === n} aria-label={`${n}. sınıf`} onClick={() => { sfx('tap'); setSeviye(n); setNot('') }} className="mk-display min-h-[50px] rounded-[16px] text-[19px]" style={duzey === n ? { background: MOR, color: '#fff' } : { background: '#f1edfb' }}>{n}</button>)}
            </div>
          </div>
          <button type="submit" disabled={mesgul} className="mk-display min-h-[52px] rounded-[18px] px-5 text-[18px] text-white transition active:scale-[0.98] disabled:opacity-40" style={{ background: MOR }}>{mesgul ? 'Açılıyor…' : 'Sınıfı aç'}</button>
        </form>
      )}

      {s && !formAcik && (
        <>
          <header className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <div className="min-w-[150px] flex-1">
              <h2 className="mk-display text-[clamp(28px,3vw,38px)] leading-none">{s.ad}</h2>
              <p className="mt-1.5 text-[15.5px] font-medium" style={{ color: SOFT }}>{s.seviye}. sınıf · {s.ogrenciler.length} öğrenci{liste?.length === 1 && <button onClick={() => sinifSec(null)} className="-my-2 ml-3 min-h-[44px] font-bold" style={{ color: MOR }}>+ Yeni sınıf</button>}</p>
            </div>
            <button onClick={() => { sfx('tap'); void kopyala(s.kod) }} aria-label={`Sınıf kodunu kopyala: ${s.kod}`} className="flex min-h-[52px] items-center gap-3 rounded-[18px] bg-[#f6f3fd] px-4 text-left">
              <span><span className="block text-[13px] font-semibold leading-tight" style={{ color: SOFT }}>Sınıf kodu</span><span data-kod className="mk-display block text-[20px] leading-tight tracking-[0.12em]">{s.kod}</span></span>
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke={MOR} strokeWidth="2.200" strokeLinejoin="round" aria-hidden><rect x="8" y="8" width="12" height="12" rx="3" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></svg>
            </button>
            <button onClick={() => { sfx('tap'); setHazirla(s.id) }} aria-label={`${s.ad} sınıfına ödev ver`} className="mk-display min-h-[52px] flex-auto rounded-[18px] px-8 text-[18px] text-white shadow-[0_8px_18px_rgba(91,63,214,0.28)] transition active:scale-[0.98] sm:flex-none" style={{ background: MOR }}>Ödev ver</button>
          </header>

          {s.ogrenciler.length === 0 && (
            <div className="rounded-[20px] bg-[#fff5e4] px-5 py-4">
              <p className="mk-display text-[18px]">Öğrencilerin nasıl katılacak?</p>
              <ol className="mt-1.5 flex list-decimal flex-col gap-1 pl-5 text-[15.5px] font-medium leading-snug">
                <li>Onlara <b>{s.kod}</b> kodunu ver.</li>
                <li>Hesabı olan öğrenci ana sayfasında <b>Ödevlerim → Sınıfa katıl</b>’a dokunup kodu yazar.</li>
                <li>Hesabı olmayan <b>Üye Ol → Sınıf Üyeliği</b>’nden başlar.</li>
              </ol>
            </div>
          )}

          <div>
            <div role="tablist" aria-label={`${s.ad} bölümleri`} className="flex gap-6 border-b-2 border-[#eee8fb]">
              {([['odev', 'Ödevler'], ['ogrenci', 'Öğrenciler']] as const).map(([id, y]) => { const v = sekme === id; return <button key={id} role="tab" aria-selected={v} onClick={() => { sfx('tap'); setDuzenle(false); setEmin(null); setBolum((b) => ({ ...b, [s.id]: id })) }} className="-mb-[2px] min-h-[46px] border-b-[3px] px-1 text-[17px] font-bold" style={v ? { borderColor: MOR } : { borderColor: 'transparent', color: SOFT }}>{y}</button> })}
            </div>
            {sekme === 'odev'
              ? (odevler[s.id] ? <SinifOdevleri odevler={odevler[s.id]} adlar={new Map(s.ogrenciler.map((o) => [o.id, o.veri.nickname || 'Öğrenci']))} yenile={() => void al()} /> : <p className="py-4 text-[15px] font-semibold" style={{ color: SOFT }}>Ödevler yükleniyor…</p>)
              : (
                <>
                  {s.ogrenciler.length === 0 && <p className="py-4 text-[15.5px] font-medium" style={{ color: SOFT }}>Henüz katılan öğrenci yok.</p>}
                  <ul className="divide-y-2 divide-[#f3effb]">
                    {s.ogrenciler.map((o) => {
                      const r = ilerlemeOzeti({ ...useGame.getInitialState(), ...o.veri })
                      const kt = katilim(o.id, odevler[s.id] ?? [])
                      const k = `${s.id}:${o.id}`
                      return (
                        <li key={o.id} className="flex flex-wrap items-center gap-x-3 gap-y-2 py-3">
                          <span aria-hidden className="mk-display grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#ece6fb] text-[18px]">{r.ad.charAt(0).toLocaleUpperCase('tr')}</span>
                          <span className="min-w-[120px] flex-1 leading-snug"><b className="block text-[16.5px]">{r.ad}</b><span className="text-[14.5px] font-medium" style={{ color: SOFT }}>{r.yildiz} yıldız · bu hafta {r.hafta.dakika} dk</span></span>
                          {duzenle
                            ? emin === k ? <span className="flex gap-2"><button onClick={() => void sil(siniftanCikar(s.id, o.id))} className={`${acik} text-[#b3261e]`}>Evet, çıkar</button><button onClick={() => setEmin(null)} className={acik}>Vazgeç</button></span> : <button onClick={() => setEmin(k)} aria-label={`${r.ad} adlı öğrenciyi sınıftan çıkar`} className={`${acik} text-[#b3261e]`}>Çıkar</button>
                            : kt.verilen > 0 && <span className="text-right leading-tight"><b className="mk-display block text-[18px]" style={{ color: kt.yapilan < kt.verilen ? '#b85f0c' : '#1f7a35' }}>{kt.yapilan}/{kt.verilen}</b><span className="text-[13.5px] font-medium" style={{ color: SOFT }}>ödev yaptı{kt.gec ? ` · ${kt.gec} geç` : ''}</span></span>}
                        </li>
                      )
                    })}
                  </ul>
                  {emin === s.id
                    ? <p className="mt-2 flex flex-wrap items-center gap-2 text-[15px] font-bold">Sınıf silinsin mi? Öğrencilerin hesapları silinmez. <button onClick={() => void sil(sinifSil(s.id))} className={`${acik} text-[#b3261e]`}>Evet, sil</button><button onClick={() => setEmin(null)} className={acik}>Vazgeç</button></p>
                    : <p className="mt-2 flex flex-wrap gap-5 text-[14.5px] font-semibold" style={{ color: SOFT }}><button aria-pressed={duzenle} onClick={() => { sfx('tap'); setEmin(null); setDuzenle(!duzenle) }} className="min-h-[44px] underline">{duzenle ? 'Bitti' : 'Sınıfı düzenle'}</button>{duzenle && <button onClick={() => setEmin(s.id)} className="min-h-[44px] text-[#b3261e] underline">Sınıfı sil</button>}</p>}
                </>
              )}
          </div>
        </>
      )}
      <p role="status" className="rounded-[14px] bg-[#f6f3fd] px-4 py-2.5 text-[15px] font-semibold empty:hidden">{not}</p>
      {createPortal(<AnimatePresence>{hazirla && <OdevHazirla key={hazirla} sinif={hazirla} kapat={() => setHazirla(null)} bitti={(o, sn) => { setBolum((b) => ({ ...b, [hazirla]: 'odev' })); setHazirla(null); setNot(`“${o.baslik}” ${sn} sınıfına yüklendi.`) }} />}</AnimatePresence>, document.body)}
    </section>
  )
}
