/**
 * ÖDEV KUTUSU (ana sayfa) — role göre iki görünüm:
 *  - ÖĞRETMEN → "Ödevlendirme": öğrenci seç, kendi sorularının PDF'ini yükle, sistem soruları soru-cevap ödevine çevirir;
 *    ödev dosyası ya da bağlantısıyla öğrencilere gönderilir.
 *  - ÖĞRENCİ → "Ödevlerim": gelen ödevler, durumu ve "ödev dosyası aç".
 * "Nasıl kullanılır?" yazısı yalnızca üstüne dokununca açılır. Sunucu yok: her şey bu cihazda; PDF hiçbir yere gönderilmez.
 */
import { AnimatePresence, motion } from 'framer-motion'
import { useRef, useState, type ReactNode } from 'react'
import { useGame } from '../state/store'
import { Obj } from '../components/ui/Obj'
import { odevCoz, odevKodla, sorulariAyir, type Odev, type OdevSoru } from '../odev/odev'
import { sfx } from '../audio/sfx'

const INK = '#1b2559'
const SOFT = '#5b6486'
const MOR = '#5b3fd6'

const NASIL_OGRETMEN = [
  '“Yeni ödev hazırla”ya dokun, ödeve bir ad ver.',
  'Öğrenci listenden ödevi vereceğin öğrencileri seç (yeni ad ekleyebilirsin).',
  'Sorularının PDF dosyasını yükle. Sorular “1.”, şıklar “A) B) C)” biçiminde olmalı; cevaplar “Cevap: B” ya da sonda “Cevap Anahtarı” olarak yazılabilir.',
  'Sistemin bulduğu soruları gözden geçir; doğru şıkkı işaretle, yanlış okunanı sil.',
  '“Ödevi kaydet” de, sonra ödev dosyasını ya da bağlantısını öğrencilerine gönder.',
  'Taranmış (fotoğraf) PDF’ler okunamaz; yazısı seçilebilen PDF kullan.',
]
const NASIL_OGRENCI = [
  'Öğretmeninin gönderdiği ödev bağlantısına dokun ya da “Ödev dosyası aç” ile dosyayı seç.',
  'Ödev bu listede görünür; üstüne dokunup soruları cevapla.',
  'Bitirince sonucunu görürsün ve “Sonucu paylaş” ile öğretmenine gönderebilirsin.',
]

function Kutu({ baslik, ikon, sag, children }: { baslik: string; ikon: string; sag?: ReactNode; children: ReactNode }) {
  return (
    <section className="flex h-full flex-col rounded-[28px] border-2 border-[#dccff5] bg-white p-[clamp(12px,1.4vw,22px)] shadow-[0_10px_26px_rgba(70,50,140,0.14)]" style={{ color: INK }}>
      <h2 className="mk-display mb-3 flex items-center gap-2.5 text-[clamp(18px,1.75vw,25px)] leading-none">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[12px] bg-[#ddd2fa]">
          <Obj name={ikon} size={24} shadow={false} />
        </span>
        <span className="flex-1">{baslik}</span>
        {sag}
      </h2>
      {children}
    </section>
  )
}

function Nasil({ maddeler }: { maddeler: string[] }) {
  const [acik, setAcik] = useState(false)
  return (
    <>
      <button onClick={() => { sfx('tap'); setAcik((a) => !a) }} aria-expanded={acik} className="flex min-h-[40px] w-full items-center gap-2 rounded-[14px] bg-[#f3effd] px-3 text-left text-[14px] font-extrabold">
        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-[13px] text-white" style={{ background: MOR }}>?</span>
        <span className="flex-1">Nasıl kullanılır?</span>
        <span className="text-[12px] opacity-70">{acik ? 'Kapat ▲' : 'Aç ▼'}</span>
      </button>
      <AnimatePresence initial={false}>
        {acik && (
          <motion.ol initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="flex flex-col gap-1.5 overflow-hidden">
            {maddeler.map((m, i) => (
              <li key={i} className="flex gap-2 text-[13.5px] font-semibold leading-snug first:mt-2">
                <span className="mk-display grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#ece6fb] text-[12px]">{i + 1}</span>
                <span>{m}</span>
              </li>
            ))}
          </motion.ol>
        )}
      </AnimatePresence>
    </>
  )
}

const dugme = 'min-h-[40px] rounded-full border-2 border-[#b9a8ee] bg-white px-3.5 text-[13.5px] font-extrabold transition active:scale-95'
const tarihYaz = (t: string) => new Date(t).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' })

export function OdevPaneli() {
  const rol = useGame((s) => s.rol)
  return rol === 'ogretmen' ? <OgretmenKutusu /> : <OgrenciKutusu />
}

/* ================================================================ ÖĞRENCİ */
function OgrenciKutusu() {
  const { odevler, odevSonuc, odevEkle, go } = useGame()
  const [not, setNot] = useState('')
  const dosya = useRef<HTMLInputElement>(null)
  const benim = odevler // bu cihaza gelen bütün ödevler (bağlantı ya da dosyayla eklenenler)
  const ac = async (f: File | undefined) => {
    if (!f) return
    const o = odevCoz(await f.text())
    if (!o) return setNot('Bu dosya bir MentaClass ödev dosyası değil.')
    odevEkle(o)
    sfx('correct')
    setNot(`“${o.baslik}” ödevi eklendi.`)
  }
  return (
    <Kutu baslik="Ödevlerim" ikon="memo" sag={<span className="rounded-full bg-[#ece6fb] px-3 py-1 text-[13px] font-extrabold">{benim.filter((o) => odevSonuc[o.id]).length} / {benim.length}</span>}>
      <div className="flex flex-1 flex-col gap-2.5">
        {benim.length === 0 ? (
          <p className="rounded-[16px] bg-[#f8f5fe] px-3 py-4 text-center text-[14px] font-bold" style={{ color: SOFT }}>
            Henüz ödevin yok. Öğretmenin ödev gönderince burada görünür.
          </p>
        ) : (
          <ul className="flex max-h-[260px] flex-col gap-2 overflow-y-auto pr-0.5">
            {benim.map((o) => {
              const s = odevSonuc[o.id]
              return (
                <li key={o.id}>
                  <button onClick={() => { sfx('whoosh'); go({ name: 'odev', id: o.id }) }} className="flex w-full items-center gap-3 rounded-[18px] border-2 border-[#e6defb] bg-[#f8f5fe] px-3 py-2.5 text-left">
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-[16px] font-black text-white ${s ? 'bg-[#22a845]' : 'bg-[#ff9a2e]'}`}>{s ? '✓' : '!'}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[15px] font-extrabold">{o.baslik}</span>
                      <span className="block text-[12.5px] font-bold" style={{ color: SOFT }}>
                        {o.ogretmen || 'Öğretmen'} · {o.sorular.length} soru · {tarihYaz(o.tarih)}
                      </span>
                    </span>
                    <span className="mk-display shrink-0 rounded-full px-3 py-1.5 text-[13.5px] text-white" style={{ background: s ? '#22a845' : MOR }}>{s ? (s.puanlanan ? `${s.dogru}/${s.puanlanan}` : 'Bitti') : 'Başla'}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        )}
        <div className="mt-auto flex flex-wrap items-center gap-2">
          <button onClick={() => dosya.current?.click()} className={dugme}>Ödev dosyası aç</button>
          <input ref={dosya} type="file" accept=".mentaodev,.json,application/json" className="hidden" onChange={(e) => { void ac(e.target.files?.[0]); e.target.value = '' }} />
          {not && <span className="text-[13px] font-bold" style={{ color: SOFT }} role="status">{not}</span>}
        </div>
        <Nasil maddeler={NASIL_OGRENCI} />
      </div>
    </Kutu>
  )
}

/* ================================================================ ÖĞRETMEN */
function OgretmenKutusu() {
  const { odevler, odevSil, nickname } = useGame()
  const [yeni, setYeni] = useState(false)
  const [not, setNot] = useState('')
  const benim = odevler.filter((o) => o.ogretmen === nickname)
  const indir = (o: Odev) => {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([JSON.stringify(o)], { type: 'application/json' }))
    a.download = `${o.baslik.replace(/[^\p{L}\p{N}]+/gu, '-').slice(0, 40) || 'odev'}.mentaodev`
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 2000)
    setNot('Ödev dosyası indirildi; öğrencilerine gönderebilirsin.')
  }
  const kopyala = async (o: Odev) => {
    const link = `${location.origin}${location.pathname}#odev=${odevKodla(o)}`
    try {
      await navigator.clipboard.writeText(link)
      setNot('Ödev bağlantısı kopyalandı; mesajla gönderebilirsin.')
    } catch {
      setNot('Bağlantı kopyalanamadı; ödev dosyasını indirip gönder.')
    }
  }
  return (
    <Kutu baslik="Ödevlendirme" ikon="memo">
      <div className="flex flex-1 flex-col gap-2.5">
        <button onClick={() => { sfx('tap'); setYeni(true) }} className="mk-display min-h-[48px] rounded-full px-5 text-[17px] text-white shadow-[0_8px_18px_rgba(91,63,214,0.32)] active:scale-[0.98]" style={{ background: MOR }}>
          + Yeni ödev hazırla
        </button>
        {benim.length === 0 ? (
          <p className="rounded-[16px] bg-[#f8f5fe] px-3 py-3 text-center text-[14px] font-bold" style={{ color: SOFT }}>
            Henüz ödev hazırlamadın. Sorularının PDF’ini yükleyerek başla.
          </p>
        ) : (
          <ul className="flex max-h-[240px] flex-col gap-2 overflow-y-auto pr-0.5">
            {benim.map((o) => (
              <li key={o.id} className="rounded-[18px] border-2 border-[#e6defb] bg-[#f8f5fe] px-3 py-2.5">
                <span className="block truncate text-[15px] font-extrabold">{o.baslik}</span>
                <span className="block text-[12.5px] font-bold" style={{ color: SOFT }}>
                  {o.sorular.length} soru · {o.ogrenciler.length ? o.ogrenciler.join(', ') : 'Tüm öğrenciler'} · {tarihYaz(o.tarih)}
                </span>
                <span className="mt-2 flex flex-wrap gap-1.5">
                  <button onClick={() => indir(o)} className={dugme}>Dosyayı indir</button>
                  <button onClick={() => void kopyala(o)} className={dugme}>Bağlantıyı kopyala</button>
                  <button onClick={() => { odevSil(o.id); setNot('Ödev silindi.') }} className={`${dugme} border-[#f1b7b4] text-[#b8302c]`} aria-label={`${o.baslik} ödevini sil`}>Sil</button>
                </span>
              </li>
            ))}
          </ul>
        )}
        {not && <p className="text-[13px] font-bold" style={{ color: SOFT }} role="status">{not}</p>}
        <div className="mt-auto"><Nasil maddeler={NASIL_OGRETMEN} /></div>
      </div>
      <AnimatePresence>{yeni && <OdevHazirla kapat={() => setYeni(false)} bitti={(o) => { setYeni(false); setNot(`“${o.baslik}” kaydedildi. Dosyasını ya da bağlantısını öğrencilerine gönder.`) }} />}</AnimatePresence>
    </Kutu>
  )
}

/* ---------------------------------------------------------------- ödev hazırlama penceresi */
function OdevHazirla({ kapat, bitti }: { kapat: () => void; bitti: (o: Odev) => void }) {
  const { nickname, ogrenciListesi, ogrenciListesiYaz, odevEkle } = useGame()
  const [baslik, setBaslik] = useState('')
  const [secili, setSecili] = useState<string[]>([])
  const [yeniAd, setYeniAd] = useState('')
  const [sorular, setSorular] = useState<OdevSoru[]>([])
  const [durum, setDurum] = useState<'bos' | 'okuyor' | 'hazir'>('bos')
  const [hata, setHata] = useState('')
  const dosya = useRef<HTMLInputElement>(null)

  const adEkle = () => {
    const a = yeniAd.trim().slice(0, 24)
    if (!a) return
    if (!ogrenciListesi.includes(a)) ogrenciListesiYaz([...ogrenciListesi, a])
    if (!secili.includes(a)) setSecili([...secili, a])
    setYeniAd('')
  }
  const yukle = async (f: File | undefined) => {
    if (!f) return
    setHata('')
    setDurum('okuyor')
    try {
      const { pdfMetni } = await import('../odev/pdf')
      const metin = await pdfMetni(f)
      const s = sorulariAyir(metin)
      if (!metin.trim()) setHata('Bu PDF’te okunabilir yazı yok. Taranmış (fotoğraf) PDF’ler okunamaz; yazısı seçilebilen bir PDF yükle.')
      else if (!s.length) setHata('Soru bulunamadı. Sorular “1.” “2.” diye numaralı, şıklar “A) B) C)” biçiminde olmalı.')
      setSorular(s)
      setDurum(s.length ? 'hazir' : 'bos')
      if (!baslik.trim()) setBaslik(f.name.replace(/\.pdf$/i, '').slice(0, 60))
    } catch {
      setHata('PDF okunamadı. Dosyanın bozuk ya da şifreli olmadığından emin ol.')
      setDurum('bos')
    }
  }
  const degis = (i: number, yama: Partial<OdevSoru>) => setSorular((l) => l.map((s, k) => (k === i ? { ...s, ...yama } : s)))
  const eksik = sorular.filter((s) => s.secenekler && s.dogru === undefined).length
  const kaydet = () => {
    const o: Odev = { id: `o${Date.now().toString(36)}${Math.floor(Math.random() * 1296).toString(36)}`, baslik: baslik.trim().slice(0, 80) || 'Ödev', ogretmen: nickname, ogrenciler: secili, tarih: new Date().toISOString(), sorular }
    odevEkle(o)
    sfx('correct')
    bitti(o)
  }

  return (
    <motion.div className="fixed inset-0 z-50 grid place-items-center bg-[#1b2559]/45 p-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.div role="dialog" aria-modal="true" aria-label="Yeni ödev hazırla" initial={{ y: 20, scale: 0.97 }} animate={{ y: 0, scale: 1 }} className="flex max-h-[92dvh] w-[min(720px,100%)] flex-col rounded-[28px] bg-white shadow-[0_24px_60px_rgba(40,25,110,0.35)]" style={{ color: INK }}>
        <header className="flex items-center gap-3 border-b-2 border-[#eee8fb] px-[clamp(14px,2.4vw,24px)] py-3">
          <h2 className="mk-display flex-1 text-[clamp(20px,2.4vw,26px)]">Yeni ödev hazırla</h2>
          <button onClick={kapat} aria-label="Kapat" className="grid h-10 w-10 place-items-center rounded-full bg-[#f1edfb] text-[20px] font-bold">×</button>
        </header>
        <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-[clamp(14px,2.4vw,24px)] py-4">
          <label className="flex flex-col gap-1.5">
            <span className="text-[14px] font-extrabold">1. Ödevin adı</span>
            <input value={baslik} onChange={(e) => setBaslik(e.target.value.slice(0, 80))} placeholder="Örn. Kesirler tekrar" className="min-h-[46px] rounded-[14px] border-2 border-[#d8cff3] px-3 text-[16px] font-semibold outline-none focus:border-[#7b5fe0]" />
          </label>

          <div className="flex flex-col gap-1.5">
            <span className="text-[14px] font-extrabold">2. Öğrenciler {secili.length ? `(${secili.length} seçili)` : '(seçmezsen herkese)'}</span>
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Öğrenci seç">
              {ogrenciListesi.map((a) => {
                const var_ = secili.includes(a)
                return (
                  <button key={a} aria-pressed={var_} onClick={() => setSecili(var_ ? secili.filter((x) => x !== a) : [...secili, a])} className={`min-h-[38px] rounded-full border-2 px-3 text-[14px] font-extrabold ${var_ ? 'border-[#22a845] bg-[#e3f5d6] text-[#1f7a35]' : 'border-[#b9a8ee] bg-white'}`}>
                    {var_ ? '✓ ' : ''}{a}
                  </button>
                )
              })}
              <span className="flex items-center gap-1">
                <input value={yeniAd} onChange={(e) => setYeniAd(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), adEkle())} placeholder="Öğrenci adı ekle" aria-label="Öğrenci adı ekle" className="min-h-[38px] w-[150px] rounded-full border-2 border-[#d8cff3] px-3 text-[14px] font-semibold outline-none focus:border-[#7b5fe0]" />
                <button onClick={adEkle} disabled={!yeniAd.trim()} className="mk-display grid h-[38px] w-[38px] place-items-center rounded-full text-[20px] text-white disabled:opacity-40" style={{ background: MOR }} aria-label="Ekle">+</button>
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="text-[14px] font-extrabold">3. Soruların PDF’i</span>
            <div className="flex flex-wrap items-center gap-2">
              <button onClick={() => dosya.current?.click()} disabled={durum === 'okuyor'} className="mk-display min-h-[46px] rounded-full border-[2.5px] border-dashed px-5 text-[16px] disabled:opacity-60" style={{ borderColor: MOR, color: MOR }}>
                {durum === 'okuyor' ? 'PDF okunuyor…' : sorular.length ? 'Başka PDF yükle' : 'PDF yükle'}
              </button>
              <input ref={dosya} type="file" accept="application/pdf,.pdf" className="hidden" onChange={(e) => { void yukle(e.target.files?.[0]); e.target.value = '' }} />
              <span className="text-[12.5px] font-bold" style={{ color: SOFT }}>Dosya yalnızca bu cihazda okunur; hiçbir yere gönderilmez.</span>
            </div>
            {hata && <p className="rounded-[14px] bg-[#fdeceb] px-3 py-2 text-[13.5px] font-bold text-[#b8302c]" role="alert">{hata}</p>}
          </div>

          {sorular.length > 0 && (
            <div className="flex flex-col gap-2">
              <span className="text-[14px] font-extrabold">
                4. Bulunan sorular ({sorular.length}){eksik ? ` · ${eksik} soruda doğru şık işaretlenmedi` : ''}
              </span>
              <ol className="flex flex-col gap-2">
                {sorular.map((s, i) => (
                  <li key={i} className="rounded-[18px] border-2 border-[#e6defb] bg-[#faf8fe] p-3">
                    <div className="flex items-start gap-2">
                      <span className="mk-display grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#ece6fb] text-[14px]">{i + 1}</span>
                      <p className="min-w-0 flex-1 text-[15px] font-bold leading-snug">{s.soru}</p>
                      <button onClick={() => setSorular((l) => l.filter((_, k) => k !== i))} aria-label={`${i + 1}. soruyu sil`} className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white text-[16px] font-bold text-[#b8302c] shadow">×</button>
                    </div>
                    {s.secenekler ? (
                      <div className="mt-2 flex flex-col gap-1.5" role="radiogroup" aria-label={`${i + 1}. sorunun doğru cevabı`}>
                        {s.secenekler.map((sec, k) => (
                          <button key={k} role="radio" aria-checked={s.dogru === k} onClick={() => degis(i, { dogru: k })} className={`flex min-h-[38px] items-center gap-2 rounded-[12px] border-2 px-3 text-left text-[14px] font-semibold ${s.dogru === k ? 'border-[#22a845] bg-[#e3f5d6]' : 'border-[#e0d7f7] bg-white'}`}>
                            <span className="mk-display w-5 shrink-0">{'ABCDE'[k]}</span>
                            <span className="min-w-0 flex-1">{sec}</span>
                            {s.dogru === k && <span className="shrink-0 text-[12px] font-extrabold text-[#1f7a35]">Doğru</span>}
                          </button>
                        ))}
                        {s.dogru === undefined && <span className="text-[12.5px] font-bold text-[#b8302c]">Doğru şıkka dokun (işaretlemezsen bu soru puanlanmaz).</span>}
                      </div>
                    ) : (
                      <label className="mt-2 flex flex-col gap-1">
                        <span className="text-[12.5px] font-bold" style={{ color: SOFT }}>Beklenen cevap (boş bırakırsan açık uçlu olur; öğrenci yazar, puanlanmaz)</span>
                        <input value={s.cevap ?? ''} onChange={(e) => degis(i, { cevap: e.target.value.slice(0, 200) || undefined })} className="min-h-[40px] rounded-[12px] border-2 border-[#e0d7f7] bg-white px-3 text-[14px] font-semibold outline-none focus:border-[#7b5fe0]" />
                      </label>
                    )}
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
        <footer className="flex items-center justify-end gap-2 border-t-2 border-[#eee8fb] px-[clamp(14px,2.4vw,24px)] py-3">
          <button onClick={kapat} className={dugme}>Vazgeç</button>
          <button onClick={kaydet} disabled={!sorular.length} className="mk-display min-h-[46px] rounded-full px-6 text-[17px] text-white disabled:opacity-40" style={{ background: '#22a845' }}>
            Ödevi kaydet
          </button>
        </footer>
      </motion.div>
    </motion.div>
  )
}
