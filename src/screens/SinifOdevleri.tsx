/** ÖĞRETMEN → SINIF → ÖDEVLER: sınıfa yüklenen bütün ödevler; kim yaptı, kim yapmadı, kaç doğru, geç mi; ortak çalışmada kim hangi soruları yaptı */
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence } from 'framer-motion'
import { odevKontrol, sinifOdevIcerik, sinifOdevSil } from '../bulut/sinifOdev'
import { SonucSayilari, SoruDokumu } from '../components/OdevIcerik'
import { Modal } from '../components/SettingsDialog'
import { sinifDokumu, type OgrenciSatiri, type SinifOdevi } from '../odev/sinifOdevi'
import { sonYazi } from '../odev/odev'
import { sfx } from '../audio/sfx'

const SOFT = '#5b6486'
const acik = 'min-h-[44px] rounded-full border-2 border-[#b9a8ee] bg-white px-4 text-[14.5px] font-extrabold transition active:scale-95'
const gun = (t: string) => new Date(t).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' })

export function SinifOdevleri({ odevler, adlar, yenile }: { odevler: SinifOdevi[]; /** sınıftaki öğrenciler: kimlik → takma ad */ adlar: Map<string, string>; yenile: () => void }) {
  const [ac, setAc] = useState<string | null>(null)
  /** açık içerik penceresi; kisi yoksa yalnız sorular */
  const [icerik, setIcerik] = useState<{ o: SinifOdevi; kisi?: OgrenciSatiri } | null>(null)
  const [emin, setEmin] = useState(false)
  const [not, setNot] = useState('')
  if (!odevler.length) return <p className="py-4 text-[15.5px] font-medium" style={{ color: SOFT }}>Henüz ödev vermedin. Verdiğin ödev öğrencinin ana sayfasına kendiliğinden düşer, sonucu burada görürsün.</p>
  return (
    <>
    <ul className="mt-3 flex flex-col gap-2.5">
      {odevler.map((o) => {
        const d = sinifDokumu(o, [...adlar.keys()])
        const acikMi = ac === o.id
        const gruplar = o.gruplar ? [...new Set(d.satirlar.map((x) => x.grup!))] : [undefined]
        return (
          <li key={o.id} className="overflow-hidden rounded-[20px] bg-[#f8f6fd]">
            <button onClick={() => { sfx('tap'); setAc(acikMi ? null : o.id); setEmin(false) }} aria-expanded={acikMi} aria-label={`${o.odev.baslik}: ${d.teslim} / ${d.satirlar.length} öğrenci yaptı`} className="flex min-h-[68px] w-full items-center gap-3 px-4 py-3 text-left">
              <span className="min-w-0 flex-1">
                <span className="block text-[17px] font-bold leading-tight">{o.odev.baslik}</span>
                <span className="block text-[14px] font-semibold" style={{ color: SOFT }}>{o.gruplar ? 'Ortak çalışma · ' : ''}{o.odev.sorular.length} soru · {gun(o.tarih)}{o.odev.son ? ` · ${sonYazi(o.odev.son)}` : ''}</span>
              </span>
              <span className="w-[clamp(96px,16vw,190px)] shrink-0 leading-tight">
                <span className="flex justify-between gap-2 text-[14px] font-semibold"><span>{d.teslim}/{d.satirlar.length} yaptı</span>{d.ortalama !== null && <span className="hidden sm:inline" style={{ color: SOFT }}>%{d.ortalama} doğru</span>}</span>
                <span className="mt-1.5 block h-2 overflow-hidden rounded-full bg-[#e2daf5]"><span className="block h-full rounded-full bg-[#22a845]" style={{ width: `${d.satirlar.length ? (100 * d.teslim) / d.satirlar.length : 0}%` }} /></span>
              </span>
              <svg viewBox="0 0 24 24" className={`h-5 w-5 shrink-0 transition ${acikMi ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden><path d="M6 9l6 6 6-6" /></svg>
            </button>
            {acikMi && (
              <div className="mx-2 mb-2 rounded-[16px] bg-white px-3 pb-2">
                <button onClick={() => { sfx('tap'); setIcerik({ o }) }} aria-label={`Ödevin içeriği: ${o.odev.baslik}`} className="mt-2 min-h-[44px] rounded-full bg-[#ece6fb] px-4 text-[15px] font-bold" style={{ color: '#5b3fd6' }}>Ödevin içeriği</button>
                {gruplar.map((g) => {
                  const s = d.satirlar.filter((x) => x.grup === g)
                  return (
                    <section key={g ?? 'hepsi'} aria-label={g ?? 'Öğrenciler'}>
                      {g && <h4 className="pt-2.5 text-[15px] font-extrabold text-[#5b3fd6]">{g} · {s.filter((x) => x.teslim).length}/{s.length} bölüm bitti</h4>}
                      <ul className="divide-y-2 divide-[#f3eefc]">
                        {s.map((x) => (
                          <li key={x.id} className="py-1">
                            <button disabled={!x.teslim} onClick={() => { sfx('tap'); setIcerik({ o, kisi: x }) }} aria-label={x.teslim ? `${adlar.get(x.id)}: ödevini gör` : undefined} className="flex min-h-[48px] w-full flex-wrap items-center gap-x-3 gap-y-1 text-left">
                              <span className="min-w-[110px] flex-1 text-[16px] font-bold leading-tight">{adlar.get(x.id)}{g && <span className="block text-[13.5px] font-semibold" style={{ color: SOFT }}>{x.sorular.map((q) => q + 1).join(', ')}. sorular</span>}</span>
                              {x.teslim ? (
                                <>
                                  {(x.gec || x.teslim.deneme > 1) && <span className="text-[14px] font-semibold" style={{ color: SOFT }}>{x.gec && <b className="text-[#b85f0c]">Geç verdi </b>}{x.teslim.deneme > 1 ? `${x.teslim.deneme}. deneme` : ''}</span>}
                                  <span className="rounded-full bg-[#e3f5d6] px-3 py-1 text-[14.5px] font-bold text-[#1f7a35]">{x.teslim.puanlanan ? `${x.teslim.dogru}/${x.teslim.puanlanan} doğru` : 'Yaptı'}</span>
                                  {x.teslim.durum.includes('-') && <span className="rounded-full bg-[#fff0d8] px-3 py-1 text-[14.5px] font-bold text-[#8a4a00]">{[...x.teslim.durum].filter((k) => k === '-').length} soru kontrol bekliyor</span>}
                                  <span className="rounded-full bg-[#ece6fb] px-3.5 py-1.5 text-[14.5px] font-bold" style={{ color: '#5b3fd6' }}>Ödevini gör</span>
                                </>
                              ) : <span className="rounded-full bg-[#f3effb] px-3 py-1 text-[14.5px] font-bold" style={{ color: SOFT }}>Yapmadı</span>}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </section>
                  )
                })}
                {d.sorular.some((q) => q.dogru + q.yanlis > 0) && (
                  <div className="mt-2 rounded-[14px] bg-[#f8f5fe] p-3">
                    <h4 className="text-[14.5px] font-extrabold">Hangi soruyu kaç kişi doğru yaptı?</h4>
                    <ul className="mt-1.5 flex flex-wrap gap-1.5">{d.sorular.map((q, i) => { const t = q.dogru + q.yanlis; return t ? <li key={i} className="rounded-full px-2.5 py-1 text-[13.5px] font-extrabold" style={q.dogru / t < 0.5 ? { background: '#fdeceb', color: '#b8302c' } : { background: '#e3f5d6', color: '#1f7a35' }}>{i + 1}. soru {q.dogru}/{t}</li> : null })}</ul>
                  </div>
                )}
                {emin
                  ? <p className="mt-3 flex flex-wrap items-center gap-2 text-[14.5px] font-bold">Ödev ve sonuçları silinsin mi? <button onClick={async () => { const r = await sinifOdevSil(o.id); setEmin(false); setNot(r.ok ? '' : r.hata); yenile() }} className={`${acik} text-[#b3261e]`}>Evet, sil</button><button onClick={() => setEmin(false)} className={acik}>Vazgeç</button></p>
                  : <button onClick={() => { sfx('tap'); setEmin(true) }} aria-label={`${o.odev.baslik} ödevini sil`} className="mt-1 min-h-[44px] text-[14.5px] font-semibold text-[#b3261e] underline">Ödevi sil</button>}
                {not && <p role="status" className="mt-2 text-[14.5px] font-bold text-[#b3261e]">{not}</p>}
              </div>
            )}
          </li>
        )
      })}
    </ul>
    {createPortal(<AnimatePresence>{icerik && <Icerik key="icerik" {...icerik} ad={icerik.kisi && adlar.get(icerik.kisi.id)} yenile={yenile} kapat={() => setIcerik(null)} />}</AnimatePresence>, document.body)}
    </>
  )
}

/** ödevin soruları; öğrenci seçildiyse onun cevaplarıyla */
function Icerik({ o, kisi, ad, kapat, yenile }: { yenile: () => void; o: SinifOdevi; kisi?: OgrenciSatiri; ad?: string; kapat: () => void }) {
  const [sorular, setSorular] = useState(o.odev.sorular)
  const [resimYok, setResimYok] = useState(false)
  // liste görselsiz gelir; görseller pencere açılınca alınır
  useEffect(() => {
    let durdu = false
    void sinifOdevIcerik(o.id).then((r) => { if (durdu) return; if (r.ok && r.veri?.sorular.length === o.odev.sorular.length) setSorular(r.veri.sorular); else setResimYok(true) })
    return () => { durdu = true }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [o.id])
  const t = kisi?.teslim
  const [durum, setDurum] = useState(t?.durum ?? '')
  const [not, setNot] = useState('')
  const mesgul = useRef(false)
  const isaretle = async (i: number, d: '0' | '1') => {
    if (!t?.cozum || !kisi || durum[i] === d || mesgul.current) return
    const once = durum, yeni = durum.slice(0, i) + d + durum.slice(i + 1)
    sfx('tap'); mesgul.current = true; setNot(''); setDurum(yeni)
    const r = await odevKontrol(o.id, kisi.id, yeni, t.cozum)
    mesgul.current = false
    if (r.ok && r.veri) return yenile()
    setDurum(once)
    setNot(r.ok ? 'Öğrenci ödevi bu arada yeniden yolladı. Pencereyi kapatıp yeniden aç.' : r.hata)
  }
  const sira = kisi ? kisi.sorular : sorular.map((_, i) => i)
  return (
    <Modal genis onClose={kapat} label={ad ? `${ad}: ${o.odev.baslik}` : o.odev.baslik}>
      <div className="mb-3 flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <h2 className="mk-display text-[clamp(21px,2.6vw,27px)] leading-tight">{ad ?? o.odev.baslik}</h2>
          <p className="mt-0.5 text-[15px] font-medium" style={{ color: SOFT }}>{ad ? `${o.odev.baslik} · ` : ''}{t ? `${gun(t.tarih)}${t.deneme > 1 ? ` · ${t.deneme}. deneme` : ''}${kisi!.gec ? ' · Geç verdi' : ''}` : `${sorular.length} soru`}</p>
        </div>
        <button onClick={kapat} aria-label="Kapat" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#ece6fb] text-[20px] font-bold">×</button>
      </div>
      {t && <div className="mb-3"><SonucSayilari durum={durum} /></div>}
      {not && <p role="alert" className="mb-2.5 rounded-[14px] bg-[#fdeceb] px-4 py-2.5 text-[14.5px] font-semibold text-[#b8302c]">{not}</p>}
      {resimYok && <p role="status" className="mb-2.5 rounded-[14px] bg-[#fff0d8] px-4 py-2.5 text-[14.5px] font-semibold">Soruların resimleri şu an yüklenemedi, yazıları görünüyor.</p>}
      <SoruDokumu kim={ad} isaretle={t?.cozum ? (i, d) => void isaretle(i, d) : undefined} sorular={sira.map((q, i) => ({ no: q + 1, soru: sorular[q], ...(t ? { cevap: t.cevaplar[i] ?? null, durum: durum[i] } : {}) }))} />
    </Modal>
  )
}
