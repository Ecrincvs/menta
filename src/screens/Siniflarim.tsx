/** ÖĞRETMEN → SINIFLARIM: sınıf açılır, kodu öğrencilere verilir; katılan öğrencinin özeti sunucudan kendiliğinden gelir (src/bulut/uyelik.ts) */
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
import { Kutu } from './OgretmenPaneli'

const MOR = '#5b3fd6'
const SOFT = '#5b6486'
const acik = 'min-h-[44px] rounded-full border-2 border-[#b9a8ee] bg-white px-4 text-[14.5px] font-extrabold transition active:scale-95 disabled:opacity-40'

/** sayac: sınıflardaki öğrenci sayısı ve yıldızları (panelin üst sayaçları için) */
export function Siniflarim({ sayac }: { sayac: (s: { ogrenci: number; yildiz: number; odev: number }) => void }) {
  const [liste, setListe] = useState<Sinif[] | null>(null)
  const [not, setNot] = useState('')
  const [ad, setAd] = useState('')
  const [seviye, setSeviye] = useState(0)
  const [mesgul, setMesgul] = useState(false)
  /** onay bekleyen silme: sınıf ya da sınıf:öğrenci */
  const [emin, setEmin] = useState<string | null>(null)
  const [odevler, setOdevler] = useState<Record<string, SinifOdevi[]>>({})
  const [bolum, setBolum] = useState<Record<string, 'odev' | 'ogrenci'>>({})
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
    if (!ad.trim() || !seviye) return setNot('Sınıfın adını yaz ve kaçıncı sınıf olduğunu seç.')
    setMesgul(true)
    const r = await sinifAc(ad, seviye)
    setMesgul(false)
    if (!r.ok) return setNot(r.hata)
    sfx('correct'); setNot(`“${ad.trim()}” açıldı. Kodu öğrencilerine ver: ${r.kod}`); setAd(''); setSeviye(0)
    void al()
  }
  const sil = async (is: Promise<{ ok: true } | { ok: false; hata: string }>) => { const r = await is; setEmin(null); setNot(r.ok ? '' : r.hata); void al() }
  const kopyala = async (kod: string) => {
    try { await navigator.clipboard.writeText(kod); setNot(`Sınıf kodu kopyalandı: ${kod}`) } catch { setNot(`Sınıf kodu: ${kod}`) }
  }
  return (
    <Kutu baslik="Sınıflarım" ikon="school">
      <div className="flex flex-col gap-3">
        {liste === null && <p className="font-semibold" style={{ color: SOFT }}>Sınıfların yükleniyor…</p>}
        {liste?.length === 0 && <p className="font-semibold" style={{ color: SOFT }}>Sınıfını aç, çıkan kodu öğrencilerine ver. Öğrenci “Üye Ol → Sınıf Üyeliği”nde kodu yazınca burada görünür.</p>}
        {liste?.map((s) => (
          <section key={s.id} aria-label={s.ad} className="rounded-[20px] border-2 border-[#e4daf8] bg-[#fbf9ff] p-3">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="min-w-0 flex-1 truncate text-[17px] font-extrabold">{s.ad} <span className="text-[14px] font-bold" style={{ color: SOFT }}>{s.seviye}. sınıf · {s.ogrenciler.length} öğrenci</span></h3>
              <button onClick={() => { sfx('tap'); void kopyala(s.kod) }} aria-label={`Sınıf kodunu kopyala: ${s.kod}`} className="mk-display min-h-[44px] rounded-full bg-[#ece6fb] px-4 text-[18px] tracking-[0.1em]">{s.kod}</button>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <div role="tablist" aria-label={`${s.ad} bölümleri`} className="flex rounded-full bg-[#ece6fb] p-1">
                {([['odev', `Ödevler (${odevler[s.id]?.length ?? 0})`], ['ogrenci', 'Katılım']] as const).map(([id, y]) => { const v = (bolum[s.id] ?? 'odev') === id; return <button key={id} role="tab" aria-selected={v} onClick={() => { sfx('tap'); setBolum((b) => ({ ...b, [s.id]: id })) }} className={`min-h-[44px] rounded-full px-4 text-[15px] font-extrabold ${v ? 'bg-white shadow' : ''}`}>{y}</button> })}
              </div>
              <button onClick={() => { sfx('tap'); setHazirla(s.id) }} aria-label={`${s.ad} sınıfına ödev ver`} className="mk-display ml-auto min-h-[44px] rounded-full px-5 text-[16px] text-white transition active:scale-95" style={{ background: MOR }}>+ Ödev ver</button>
            </div>
            {(bolum[s.id] ?? 'odev') === 'odev' ? <div className="mt-2">{odevler[s.id] ? <SinifOdevleri odevler={odevler[s.id]} adlar={new Map(s.ogrenciler.map((o) => [o.id, o.veri.nickname || 'Öğrenci']))} yenile={() => void al()} /> : <p className="py-2 text-[15px] font-semibold" style={{ color: SOFT }}>Ödevler yükleniyor…</p>}</div> : (<>
            {s.ogrenciler.length === 0 && <p className="py-2 text-[15px] font-semibold" style={{ color: SOFT }}>Henüz katılan yok. {s.kod} kodunu öğrencilerine ver.</p>}
            <ul className="mt-2 flex flex-col divide-y-2 divide-[#efe8fb]">
              {s.ogrenciler.map((o) => {
                const r = ilerlemeOzeti({ ...useGame.getInitialState(), ...o.veri })
                const kt = katilim(o.id, odevler[s.id] ?? [])
                const k = `${s.id}:${o.id}`
                return (
                  <li key={o.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 py-2">
                    <span className="min-w-[150px] flex-1 leading-tight"><b className="block text-[16px]">{r.ad}</b><span className="text-[14px] font-semibold" style={{ color: SOFT }}>{r.yildiz} yıldız · bu hafta {r.hafta.dakika} dk · {r.etkinlik} etkinlik</span><span className="block text-[14px] font-bold" style={{ color: kt.verilen && kt.yapilan < kt.verilen ? '#b85f0c' : '#1f7a35' }}>{kt.verilen ? `Ödev: ${kt.yapilan}/${kt.verilen} yaptı${kt.gec ? ` · ${kt.gec} geç` : ''}` : 'Ödev verilmedi'}{r.hafta.oyun ? ` · %${r.basari} başarı` : ''}</span></span>
                    {emin === k ? <span className="flex gap-2"><button onClick={() => void sil(siniftanCikar(s.id, o.id))} className={`${acik} text-[#b3261e]`}>Evet, çıkar</button><button onClick={() => setEmin(null)} className={acik}>Vazgeç</button></span> : <button onClick={() => setEmin(k)} aria-label={`${r.ad} adlı öğrenciyi sınıftan çıkar`} className={acik}>Çıkar</button>}
                  </li>
                )
              })}
            </ul></>)}
            {emin === s.id ? <p className="mt-1 flex flex-wrap items-center gap-2 text-[14.5px] font-bold">Sınıf silinsin mi? Öğrencilerin hesapları silinmez. <button onClick={() => void sil(sinifSil(s.id))} className={`${acik} text-[#b3261e]`}>Evet, sil</button><button onClick={() => setEmin(null)} className={acik}>Vazgeç</button></p> : <button onClick={() => setEmin(s.id)} className="min-h-[44px] text-[14px] font-bold underline" style={{ color: SOFT }}>Sınıfı sil</button>}
          </section>
        ))}
        <form onSubmit={(e) => { e.preventDefault(); void ac() }} className="flex flex-wrap items-center gap-2">
          <input value={ad} onChange={(e) => setAd(e.target.value.slice(0, 24))} placeholder="Yeni sınıf (ör. 2-A)" aria-label="Yeni sınıfın adı" className="min-h-[46px] min-w-[150px] flex-1 rounded-full border-2 border-[#d8cff3] px-4 text-[15px] font-semibold outline-none focus:border-[#7b5fe0]" />
          <div role="radiogroup" aria-label="Kaçıncı sınıf?" className="flex gap-1.5">
            {[1, 2, 3, 4].map((n) => <button key={n} type="button" role="radio" aria-checked={seviye === n} aria-label={`${n}. sınıf`} onClick={() => { sfx('tap'); setSeviye(n) }} className="h-[46px] w-[46px] rounded-full border-2 text-[16px] font-extrabold" style={seviye === n ? { background: MOR, borderColor: MOR, color: '#fff' } : { borderColor: '#b9a8ee', background: '#fff' }}>{n}</button>)}
          </div>
          <button type="submit" disabled={mesgul} className="mk-display min-h-[46px] rounded-full px-5 text-[16px] text-white disabled:opacity-40" style={{ background: MOR }}>Sınıf aç</button>
        </form>
        <p role="status" className="text-[14.5px] font-bold empty:hidden">{not}</p>
      </div>
      <AnimatePresence>{hazirla && <OdevHazirla key={hazirla} sinif={hazirla} kapat={() => setHazirla(null)} bitti={(o, sn) => { setBolum((b) => ({ ...b, [hazirla]: 'odev' })); setHazirla(null); setNot(sn ? `“${o.baslik}” ${sn} sınıfına yüklendi.` : `“${o.baslik}” kaydedildi. Dosyasını ya da bağlantısını Ödevlendirme bölümünden gönder.`) }} />}</AnimatePresence>
    </Kutu>
  )
}
