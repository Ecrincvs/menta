/**
 * ÖDEV KUTUSU (ana sayfa) — role göre iki görünüm:
 *  - ÖĞRETMEN → "Ödevlendirme": öğrenci seç, kendi sorularının PDF'ini yükle, sistem soruları soru-cevap ödevine çevirir;
 *    ödev dosyası ya da bağlantısıyla öğrencilere gönderilir.
 *  - ÖĞRENCİ → "Ödevlerim": gelen ödevler, durumu ve "ödev dosyası aç".
 * "Nasıl kullanılır?" yazısı yalnızca üstüne dokununca açılır. Sunucu yok: her şey bu cihazda; PDF hiçbir yere gönderilmez.
 */
import { AnimatePresence, motion } from 'framer-motion'
import { createPortal } from 'react-dom'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useGame } from '../state/store'
import { gecTeslim, kalanGun, odevCoz, odevKodla, sonYazi, type Odev, type OdevSoru } from '../odev/odev'
import { odevleriCek, sinifOdevVer } from '../bulut/sinifOdev'
import { katildigimSiniflar } from '../bulut/uyelik'
import { Modal } from '../components/SettingsDialog'
import { SinifKarti } from '../components/UyelikKartlari'
import { hedefHatasi, OdevHedefi, type Hedef } from './OdevHedefi'
import { sfx } from '../audio/sfx'
import { bulutVar } from '../bulut/ayar'
import { ogretmeneGonder } from '../odev/raporGonder'

const INK = '#1b2559'
const SOFT = '#5b6486'
const MOR = '#5b3fd6'

const NASIL_OGRETMEN = [
  '“Yeni ödev hazırla”ya dokun, ödeve bir ad ver.',
  'Öğrenci listenden ödevi vereceğin öğrencileri seç (yeni ad ekleyebilirsin).',
  'Sorularının PDF dosyasını yükle. Her soru sayfadan olduğu gibi (şekli, kesirleri ve şıklarıyla) kesilip görsel olarak eklenir; iki sütunlu kâğıtlar da tanınır. Sonda “Cevap Anahtarı” varsa doğru şıklar kendiliğinden işaretlenir.',
  'Soru yanlış ayrıldıysa ya da PDF taranmışsa “Sayfadan elle kes” ile sorunun çevresine dikdörtgen çizerek ekle.',
  'Sistemin bulduğu soruları gözden geçir; doğru şıkkı işaretle, yanlış okunanı sil.',
  'İstediğin soruyu ve şıkkı üstüne dokunup düzelt; şık ya da soru ekleyip silebilirsin.',
  '“Ödevi kaydet” de, sonra ödev dosyasını ya da bağlantısını öğrencilerine gönder. Kaydettiğin ödevi “Düzenle” ile sonradan değiştirebilirsin.',
  'Sorulardaki fotoğraf ve şekiller PDF’ten kesilip soruya eklenir; yanlış kesileni kaldırabilir ya da kendi resmini ekleyebilirsin. Görselli ödev dosyayla gönderilir.',
  'Taranmış (fotoğraf) PDF’ler okunamaz; yazısı seçilebilen PDF kullan.',
]
const NASIL_OGRENCI = [
  'Öğretmeninin gönderdiği ödev bağlantısına dokun ya da “Ödev dosyası aç” ile dosyayı seç.',
  'Ödev bu listede görünür; üstüne dokunup soruları cevapla.',
  'Bitirince sonucunu görürsün. “Öğretmenime gönder”e dokun ve çıkan bağlantıyı öğretmenine yolla.',
  'Öğretmenin bağlantıya dokununca ödev sonucun ve ilerlemen (yıldızların, tamamladığın etkinlikler) onun paneline işlenir.',
]

function Kutu({ baslik, sag, children }: { baslik: string; sag?: ReactNode; children: ReactNode }) {
  return (
    <section className="flex h-full min-w-0 flex-col overflow-hidden rounded-[clamp(24px,2.600vw,36px)] border-[3px] border-white bg-[linear-gradient(180deg,#fdfaff,#f3ebff)] p-[clamp(12px,1.400vw,20px)] pb-0 shadow-[0_8px_22px_rgba(150,110,110,0.16)]" style={{ color: INK }}>
      <h2 className="mb-2 flex items-center gap-2.5 font-display text-[clamp(19px,1.800vw,26px)] font-semibold leading-none">
        <img src="/assets/art/ana/simge-odev.svg" alt="" draggable={false} className="h-[clamp(36px,3vw,44px)] w-[clamp(36px,3vw,44px)] shrink-0 rounded-[30%]" />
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
    <div className="-mx-[clamp(12px,1.400vw,20px)] bg-[#ebe1fd] px-[clamp(12px,1.400vw,20px)]">
      <button onClick={() => { sfx('tap'); setAcik((a) => !a) }} aria-expanded={acik} className="flex min-h-[54px] w-full items-center gap-2.5 px-1 text-left text-[15px] font-bold">
        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-[13px] text-white" style={{ background: MOR }}>?</span>
        <span className="flex-1">Nasıl kullanılır?</span>
        <span className="flex items-center gap-1 text-[14px]">{acik ? 'Kapat' : 'Aç'}<svg viewBox="0 0 24 24" className={`w-4 transition-transform ${acik ? 'rotate-180' : ''}`} aria-hidden><path d="m5 9 7 7 7-7" fill="none" stroke="currentColor" strokeWidth="3.400" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
      </button>
      <AnimatePresence initial={false}>
        {acik && (
          <motion.ol initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="flex flex-col gap-1.5 overflow-hidden pb-3">
            {maddeler.map((m, i) => (
              <li key={i} className="flex gap-2 text-[13.5px] font-semibold leading-snug first:mt-2">
                <span className="mk-display grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#ece6fb] text-[12px]">{i + 1}</span>
                <span>{m}</span>
              </li>
            ))}
          </motion.ol>
        )}
      </AnimatePresence>
    </div>
  )
}

const dugme = 'min-h-[40px] rounded-full border-2 border-[#b9a8ee] bg-white px-3.5 text-[13.5px] font-extrabold transition active:scale-95'
const ikili = 'flex min-h-[46px] flex-auto items-center justify-center gap-1 whitespace-nowrap rounded-full border-2 border-[#d3c4f7] bg-white px-1 text-[13px] tab:text-[12.500px] pc:gap-1.5 pc:px-3 pc:text-[clamp(13.500px,1.050vw,15px)] font-bold shadow-[0_4px_10px_rgba(91,63,214,0.12)] transition active:scale-95'
const tarihYaz = (t: string) => new Date(t).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' })

export function OdevPaneli() {
  const rol = useGame((s) => s.rol)
  return rol === 'ogretmen' ? <OgretmenKutusu /> : <OgrenciKutusu />
}

/* ================================================================ ÖĞRENCİ */
function OgrenciKutusu() {
  const { odevler, odevSonuc, odevEkle, go, misafir, cocuk } = useGame()
  const raporGonder = async () => setNot(await ogretmeneGonder())
  const [not, setNot] = useState('')
  const dosya = useRef<HTMLInputElement>(null)
  /** hesaplı öğrenci sınıfa buradan katılır; ödev sınıftan kendiliğinden gelir (dosya düğmeleri yalnız hesapsız kullanımda) */
  const hesapli = bulutVar && !misafir
  const [sinifAc, setSinifAc] = useState(false)
  const [siniflar, setSiniflar] = useState<string[]>([])
  useEffect(() => {
    if (!hesapli || cocuk) return
    let durdu = false
    void katildigimSiniflar().then((r) => { if (!durdu && r.ok) setSiniflar(r.veri.map((x) => x.ad)) })
    return () => { durdu = true }
  }, [hesapli, cocuk])
  const benim = odevler // bu cihaza gelen bütün ödevler (bağlantı ya da dosyayla eklenenler)
  const ac = async (f: File | undefined) => {
    if (!f) return
    const o = odevCoz(await f.text())
    if (!o) return setNot('Bu dosya bir MentaDers ödev dosyası değil.')
    odevEkle(o)
    sfx('correct')
    setNot(`“${o.baslik}” ödevi eklendi.`)
  }
  return (
    <Kutu baslik="Ödevlerim" sag={<span className="rounded-full bg-[#ece6fb] px-3 py-1 text-[13px] font-extrabold">{benim.filter((o) => odevSonuc[o.id]).length} / {benim.length}</span>}>
      <div className="flex flex-1 flex-col gap-2.5">
        {benim.length === 0 ? (
          <div className="flex flex-1 items-center justify-center gap-[clamp(10px,1.600vw,24px)] py-1">
            <img src="/assets/art/ana/pano.webp" alt="" draggable={false} className="w-[clamp(100px,10vw,150px)] shrink-0" />
            <p className="max-w-[230px] text-[clamp(15px,1.150vw,17px)] font-medium leading-snug text-[#4d4a86]">
              <span className="mb-0.5 block font-display text-[1.180em] font-semibold" style={{ color: INK }}>Henüz ödevin yok.</span>
              Öğretmenin ödev gönderince burada görünür.
                          </p>
          </div>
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
                        {o.sinif ? `${o.sinif.ad}${o.sinif.ortak ? ' · Ortak çalışma' : ''}` : o.ogretmen || 'Öğretmen'} · {o.sorular.length} soru · {tarihYaz(o.tarih)}
                      </span>
                      {s && <span className="block text-[14px] font-bold">{s.puanlanan > 0 && <><span className="text-[#1f7a35]">{s.dogru} doğru</span> · <span className="text-[#b8302c]">{s.puanlanan - s.dogru} yanlış</span> · </>}<span className="underline" style={{ color: MOR }}>Cevaplarını gör</span></span>}
                      {o.son && (s ? gecTeslim(o.son, s.tarih) && <span className="block text-[12.5px] font-extrabold text-[#b85f0c]">Geç teslim edildi</span> : <span className="block text-[12.5px] font-extrabold" style={{ color: (kalanGun(o.son) ?? 9) <= 1 ? '#b8302c' : '#5b3fd6' }}>⏰ {sonYazi(o.son)}</span>)}
                    </span>
                    <span className="mk-display shrink-0 rounded-full px-3 py-1.5 text-[13.5px] text-white" style={{ background: s ? '#22a845' : MOR }}>{s ? (s.puanlanan ? `${s.dogru}/${s.puanlanan}` : 'Bitti') : 'Başla'}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        )}
        {hesapli && !cocuk && (
          <button onClick={() => { sfx('tap'); setSinifAc(true) }} className={`mt-auto flex min-h-[50px] items-center justify-center gap-2 rounded-[18px] px-4 text-[16px] font-bold transition active:scale-[0.98] ${siniflar.length ? 'bg-[#ece6fb]' : 'text-white'}`} style={siniflar.length ? undefined : { background: MOR }}>
            {siniflar.length ? `Sınıfım: ${siniflar.join(', ')}` : 'Sınıfa katıl'}
          </button>
        )}
        {createPortal(<AnimatePresence>{sinifAc && <Modal onClose={() => setSinifAc(false)} label="Sınıfım"><SinifKarti degisti={(l) => { setSiniflar(l); void odevleriCek() }} kapat={() => setSinifAc(false)} /></Modal>}</AnimatePresence>, document.body)}
        {!hesapli && <div className="mt-auto flex flex-wrap items-center gap-1.5">
          <button onClick={() => dosya.current?.click()} className={ikili}><svg viewBox="0 0 24 24" className="w-[19px] shrink-0" aria-hidden><path d="M2 6.500A2.500 2.500 0 0 1 4.500 4h4l2.500 2.500h8.500A2.500 2.500 0 0 1 22 9v.500H7.500a2.500 2.500 0 0 0-2.400 1.800L2 19zM7.600 11.500H23l-2.700 7.200a2 2 0 0 1-1.900 1.300H4.200z" fill="#3a1fa8" /></svg>Ödev dosyası aç</button>
          <button onClick={() => void raporGonder()} className={ikili}><svg viewBox="0 0 24 24" className="w-[18px] shrink-0" aria-hidden><path d="M22.500 2 1.500 10.500l6 2.600L18 6 9.700 14.200V21l3.600-4.500 5 2.300z" fill="#3a1fa8" /></svg>Öğretmenime gönder</button>
          <input ref={dosya} type="file" accept=".mentaodev,.json,application/json" className="hidden" onChange={(e) => { void ac(e.target.files?.[0]); e.target.value = '' }} />
          {not && <span className="text-[13px] font-bold" style={{ color: SOFT }} role="status">{not}</span>}
        </div>}
        {!hesapli && <Nasil maddeler={NASIL_OGRENCI} />}{hesapli && <div className="h-2" />}
      </div>
    </Kutu>
  )
}

/* ================================================================ ÖĞRETMEN */
function OgretmenKutusu() {
  const { odevler, odevSil, nickname } = useGame()
  const [yeni, setYeni] = useState(false)
  const [duzenlenen, setDuzenlenen] = useState<Odev | null>(null)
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
    if (o.sorular.some((q) => q.gorsel)) return setNot('Bu ödevde görsel var; bağlantıya sığmaz. “Dosyayı indir” ile gönder.')
    const link = `${location.origin}${location.pathname}#odev=${odevKodla(o)}`
    try {
      await navigator.clipboard.writeText(link)
      setNot('Ödev bağlantısı kopyalandı; mesajla gönderebilirsin.')
    } catch {
      setNot('Bağlantı kopyalanamadı; ödev dosyasını indirip gönder.')
    }
  }
  // hesaplı öğretmen ödevi yalnız Sınıflarım'dan verir; burada varsa eskiden dosyayla hazırladıkları durur
  if (bulutVar && !benim.length) return null
  return (
    <Kutu baslik={bulutVar ? 'Dosyayla gönderdiğin ödevler' : 'Ödevlendirme'}>
      <div className="flex flex-1 flex-col gap-2.5">
        {!bulutVar && <button onClick={() => { sfx('tap'); setYeni(true) }} className="mk-display min-h-[48px] rounded-full px-5 text-[17px] text-white shadow-[0_8px_18px_rgba(91,63,214,0.32)] active:scale-[0.98]" style={{ background: MOR }}>
          + Yeni ödev hazırla
        </button>}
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
                  {o.sorular.length} soru · {o.ogrenciler.length ? o.ogrenciler.join(', ') : 'Tüm öğrenciler'} · {tarihYaz(o.tarih)}{o.son ? ` · ⏰ ${sonYazi(o.son)}` : ''}
                </span>
                <span className="mt-2 flex flex-wrap gap-1.5">
                  <button onClick={() => { sfx('tap'); setDuzenlenen(o) }} className={dugme} aria-label={`${o.baslik} ödevini düzenle`}>Düzenle</button>
                  <button onClick={() => indir(o)} className={dugme}>Dosyayı indir</button>
                  <button onClick={() => void kopyala(o)} className={dugme}>Bağlantıyı kopyala</button>
                  <button onClick={() => { odevSil(o.id); setNot('Ödev silindi.') }} className={`${dugme} border-[#f1b7b4] text-[#b8302c]`} aria-label={`${o.baslik} ödevini sil`}>Sil</button>
                </span>
              </li>
            ))}
          </ul>
        )}
        {not && <p className="text-[13px] font-bold" style={{ color: SOFT }} role="status">{not}</p>}
        {!bulutVar && <div className="mt-auto"><Nasil maddeler={NASIL_OGRETMEN} /></div>}
      </div>
      <AnimatePresence>{duzenlenen && <OdevHazirla key={duzenlenen.id} eski={duzenlenen} kapat={() => setDuzenlenen(null)} bitti={(o, s) => { setDuzenlenen(null); setNot(s ? `“${o.baslik}” ${s} sınıfına yüklendi. Sonuçları Sınıflarım bölümünde görürsün.` : `“${o.baslik}” güncellendi. Öğrencilere yeni dosyayı ya da bağlantıyı gönder.`) }} />}</AnimatePresence>
      <AnimatePresence>{yeni && <OdevHazirla kapat={() => setYeni(false)} bitti={(o, s) => { setYeni(false); setNot(s ? `“${o.baslik}” ${s} sınıfına yüklendi. Sonuçları Sınıflarım bölümünde görürsün.` : `“${o.baslik}” kaydedildi. Dosyasını ya da bağlantısını öğrencilerine gönder.`) }} />}</AnimatePresence>
    </Kutu>
  )
}

/* ---------------------------------------------------------------- ödev hazırlama penceresi */
export function OdevHazirla({ kapat, bitti, eski, sinif }: { /** açılışta seçili sınıf */ sinif?: string; kapat: () => void; bitti: (o: Odev, /** yüklendiği sınıf */ sinif?: string) => void; /** düzenlenen ödev (yoksa yeni) */ eski?: Odev }) {
  const { nickname, ogrenciListesi, ogrenciListesiYaz, odevEkle, gruplar } = useGame()
  const [baslik, setBaslik] = useState(eski?.baslik ?? '')
  const [secili, setSecili] = useState<string[]>(eski?.ogrenciler ?? [])
  /** sınıfa yüklenecekse kime; null: dosya/bağlantı */
  const [hedef, setHedef] = useState<Hedef | null>(null)
  const [yukleniyor, setYukleniyor] = useState(false)
  const [son, setSon] = useState(eski?.son ?? '')
  const [ogrNot, setOgrNot] = useState(eski?.not ?? '')
  const [yeniAd, setYeniAd] = useState('')
  const [sorular, setSorular] = useState<OdevSoru[]>(eski?.sorular ?? [])
  const [durum, setDurum] = useState<'bos' | 'okuyor' | 'hazir'>(eski ? 'hazir' : 'bos')
  const [hata, setHata] = useState('')
  const dosya = useRef<HTMLInputElement>(null)
  const resim = useRef<HTMLInputElement>(null)
  /** yüklenen PDF'in sayfaları (elle kesim için) */
  const [sayfalar, setSayfalar] = useState<HTMLCanvasElement[]>([])
  const [elle, setElle] = useState(false)
  const resimHedef = useRef(0)
  const resimSec = async (f: File | undefined) => {
    if (!f) return
    const { resmiKucult } = await import('../odev/pdf')
    const g = await resmiKucult(f)
    if (!g) return setHata('Bu resim açılamadı. JPG ya da PNG bir resim seç.')
    degis(resimHedef.current, { gorsel: g })
  }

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
      const { pdfSorulari } = await import('../odev/pdf')
      const sonuc = await pdfSorulari(f)
      setSayfalar(sonuc.sayfalar.map((x) => x.tuval))
      if (!sonuc.sorular.length) {
        setHata(sonuc.yaziVar ? 'Sorular kendiliğinden ayrılamadı (numaralar “1.” “2)” biçiminde değil). “Sayfadan elle kes” ile soruları sen işaretle.' : 'Bu PDF taranmış (fotoğraf) bir belge; yazısı okunamıyor. “Sayfadan elle kes” ile her soruyu sayfadan sen işaretle.')
        setElle(true)
      }
      setSorular(sonuc.sorular)
      setDurum(sonuc.sorular.length ? 'hazir' : 'bos')
      if (!baslik.trim()) setBaslik(f.name.replace(/\.pdf$/i, '').slice(0, 60))
    } catch {
      setHata('PDF okunamadı. Dosyanın bozuk ya da şifreli olmadığından emin ol.')
      setDurum('bos')
    }
  }
  const girdi = 'rounded-[12px] border-2 border-[#e0d7f7] bg-white px-3 outline-none focus:border-[#7b5fe0]'
  const kucukDugme = 'min-h-[38px] rounded-full border-2 border-[#b9a8ee] bg-white px-3 text-[13px] font-extrabold disabled:opacity-40'
  /** yeni soru, bir öncekiyle aynı türde gelir */
  const soruEkle = () => { sfx('tap'); setSorular((l) => [...l, l.length && !l[l.length - 1].secenekler ? { soru: '' } : { soru: '', secenekler: ['', '', ''] }]) }
  /** son gün ve not istenirse açılır */
  const [ekAcik, setEkAcik] = useState(!!(eski?.son || eski?.not))
  const degis = (i: number, yama: Partial<OdevSoru>) => setSorular((l) => l.map((s, k) => (k === i ? { ...s, ...yama } : s)))
  const eksik = sorular.filter((s) => s.secenekler && s.dogru === undefined).length
  const kaydet = async () => {
    if (yukleniyor) return
    // boş bırakılan soru ve şıklar atılır; doğru şık sırası kalan şıklara göre düzeltilir
    const temiz = sorular
      .map((q): OdevSoru => {
        if (!q.secenekler) return { soru: q.soru.trim(), cevap: q.cevap?.trim() || undefined, gorsel: q.gorsel }
        const dolu = q.secenekler.map((x, i) => ({ x: x.trim(), i })).filter((z) => z.x)
        if (dolu.length < 2) return { soru: q.soru.trim(), cevap: dolu[0]?.x, gorsel: q.gorsel }
        const d = dolu.findIndex((z) => z.i === q.dogru)
        return { soru: q.soru.trim(), secenekler: dolu.map((z) => z.x), dogru: d >= 0 ? d : undefined, gorsel: q.gorsel }
      })
      .filter((q) => q.soru || q.gorsel)
      .map((q, i) => (q.soru ? q : { ...q, soru: `${i + 1}. soru (resimde)` })) // yalnız resimli soru
    if (!temiz.length) return setHata('Ödevde en az bir soru olmalı.')
    const o: Odev = { id: eski?.id ?? `o${Date.now().toString(36)}${Math.floor(Math.random() * 1296).toString(36)}`, baslik: baslik.trim().slice(0, 80) || 'Ödev', ogretmen: nickname, ogrenciler: secili, tarih: eski?.tarih ?? new Date().toISOString(), son: son || undefined, not: ogrNot.trim() || undefined, sorular: temiz }
    if (hedef) {
      const h = hedefHatasi(hedef, temiz.length)
      if (h) return setHata(h)
      setHata(''); setYukleniyor(true)
      const r = await sinifOdevVer(hedef.sinif, o, hedef.tur === 'secili' ? hedef.secili : null, hedef.tur === 'ortak' ? hedef.gruplar : null)
      setYukleniyor(false)
      if (!r.ok) return setHata(r.hata)
      sfx('correct')
      return bitti(o, hedef.ad)
    }
    if (sinif) return setHata('Sınıf bilgisi yüklenemedi. İnternetini kontrol edip pencereyi yeniden aç.')
    odevEkle(o)
    sfx('correct')
    bitti(o)
  }

  return (
    <motion.div className="fixed inset-0 z-50 grid place-items-center bg-[#1b2559]/45 p-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.div role="dialog" aria-modal="true" aria-label={eski ? 'Ödevi düzenle' : 'Yeni ödev hazırla'} initial={{ y: 20, scale: 0.97 }} animate={{ y: 0, scale: 1 }} className="flex max-h-[92dvh] w-[min(720px,100%)] flex-col rounded-[28px] bg-white shadow-[0_24px_60px_rgba(40,25,110,0.35)]" style={{ color: INK }}>
        <header className="flex items-center gap-3 border-b-2 border-[#eee8fb] px-[clamp(14px,2.4vw,24px)] py-3">
          <h2 className="mk-display flex-1 text-[clamp(20px,2.4vw,26px)]">{eski ? 'Ödevi düzenle' : hedef && sinif ? `${hedef.ad} sınıfına ödev ver` : 'Yeni ödev hazırla'}</h2>
          <button onClick={kapat} aria-label="Kapat" className="grid h-10 w-10 place-items-center rounded-full bg-[#f1edfb] text-[20px] font-bold">×</button>
        </header>
        <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-[clamp(14px,2.4vw,24px)] py-4">
          <label className="flex flex-col gap-1.5">
            <span className="text-[14px] font-extrabold">1. Ödevin adı</span>
            <input value={baslik} onChange={(e) => setBaslik(e.target.value.slice(0, 80))} placeholder="Örn. Kesirler tekrar" className="min-h-[46px] rounded-[14px] border-2 border-[#d8cff3] px-3 text-[16px] font-semibold outline-none focus:border-[#7b5fe0]" />
          </label>

          <div className="flex flex-col gap-2">
            <span className="text-[15px] font-bold">2. Sorular{sorular.length ? ` (${sorular.length})` : ''}</span>
            <input ref={dosya} type="file" accept="application/pdf,.pdf" className="hidden" onChange={(e) => { void yukle(e.target.files?.[0]); e.target.value = '' }} />
            {!sorular.length && (
              <div className="grid gap-2.5 sm:grid-cols-2">
                <button onClick={() => dosya.current?.click()} disabled={durum === 'okuyor'} className="flex min-h-[84px] flex-col items-start justify-center rounded-[18px] bg-[#f1edfb] px-5 text-left transition active:scale-[0.98] disabled:opacity-60"><span className="mk-display text-[18px]" style={{ color: MOR }}>{durum === 'okuyor' ? 'PDF okunuyor…' : 'PDF yükle'}</span><span className="text-[14px] font-medium" style={{ color: SOFT }}>Sorular kâğıttan ayrılır</span></button>
                <button onClick={soruEkle} aria-label="Soru yaz" className="flex min-h-[84px] flex-col items-start justify-center rounded-[18px] bg-[#f1edfb] px-5 text-left transition active:scale-[0.98]"><span className="mk-display text-[18px]" style={{ color: MOR }}>Kendin yaz</span><span className="text-[14px] font-medium" style={{ color: SOFT }}>Soruyu ve cevabını sen yazarsın</span></button>
              </div>
            )}
            {eksik > 0 && <span className="text-[14.5px] font-semibold text-[#b8302c]">{eksik} soruda doğru şık işaretlenmedi.</span>}
            <input ref={resim} type="file" accept="image/png,image/jpeg,image/webp" className="hidden" onChange={(e) => { void resimSec(e.target.files?.[0]); e.target.value = '' }} />
            <ol className="flex flex-col gap-2">
              {sorular.map((s, i) => (
                <li key={i} className="rounded-[18px] border-2 border-[#e6defb] bg-[#faf8fe] p-3">
                  <div className="flex items-start gap-2">
                    <span className="mk-display mt-1.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#ece6fb] text-[14px]">{i + 1}</span>
                    <textarea value={s.soru} onChange={(e) => degis(i, { soru: e.target.value.slice(0, 600) })} rows={Math.min(5, Math.max(2, Math.ceil(s.soru.length / 60)))} aria-label={`${i + 1}. sorunun metni`} placeholder="Soru metni (görselli soruda kısa bir ad yeter)" className={girdi + ' min-w-0 flex-1 resize-y py-2 text-[15px] font-bold leading-snug'} />
                    <button onClick={() => setSorular((l) => l.filter((_, k) => k !== i))} aria-label={`${i + 1}. soruyu sil`} className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-[16px] font-bold text-[#b8302c] shadow">×</button>
                  </div>
                  {s.gorsel && <img src={s.gorsel} alt={`${i + 1}. sorunun görseli`} className="ml-9 mt-2 max-h-[220px] max-w-full rounded-[12px] border-2 border-[#e0d7f7] bg-white" />}
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
                  <div role="radiogroup" aria-label={`${i + 1}. sorunun türü`} className="flex w-max rounded-full bg-[#ece6fb] p-1">
                    {([['Şıklı', true], ['Yazmalı', false]] as const).map(([y, sikli]) => { const v = !!s.secenekler === sikli; return <button key={y} role="radio" aria-checked={v} onClick={() => { if (!v) degis(i, sikli ? { secenekler: ['', '', ''], dogru: undefined, cevap: undefined } : { secenekler: undefined, dogru: undefined, cevap: s.dogru !== undefined ? s.secenekler![s.dogru] : undefined }) }} className={`min-h-[38px] rounded-full px-4 text-[14px] font-bold ${v ? 'bg-white shadow-sm' : ''}`}>{y}</button> })}
                  </div>
                  <button onClick={() => { resimHedef.current = i; resim.current?.click() }} className="min-h-[44px] text-[14.5px] font-semibold underline" style={{ color: MOR }}>{s.gorsel ? 'Görseli değiştir' : 'Görsel ekle'}</button>
                  {s.gorsel && <button onClick={() => degis(i, { gorsel: undefined })} className="min-h-[44px] text-[14.5px] font-semibold text-[#b8302c] underline">Görseli kaldır</button>}
                  </div>
                  {s.secenekler ? (
                    <div className="mt-2 flex flex-col gap-1.5" role="radiogroup" aria-label={`${i + 1}. sorunun şıkları`}>
                      {s.secenekler.map((sec, k) => (
                        <div key={k} className={`flex items-center gap-1.5 rounded-[12px] border-2 p-1 ${s.dogru === k ? 'border-[#22a845] bg-[#e3f5d6]' : 'border-[#e0d7f7] bg-white'}`}>
                          <button role="radio" aria-checked={s.dogru === k} aria-label={`${'ABCDE'[k]} şıkkını doğru cevap yap`} onClick={() => degis(i, { dogru: k })} className="mk-display grid h-9 w-9 shrink-0 place-items-center rounded-full text-[14px]" style={{ background: s.dogru === k ? '#22a845' : '#ece6fb', color: s.dogru === k ? '#fff' : INK }}>
                            {s.dogru === k ? '✓' : 'ABCDE'[k]}
                          </button>
                          <input value={sec} onChange={(e) => degis(i, { secenekler: s.secenekler!.map((x, z) => (z === k ? e.target.value.slice(0, 200) : x)) })} aria-label={`${'ABCDE'[k]} şıkkı`} placeholder={`${'ABCDE'[k]} şıkkı`} className="min-h-[38px] min-w-0 flex-1 bg-transparent px-1 text-[14px] font-semibold outline-none" />
                          <button onClick={() => degis(i, { secenekler: s.secenekler!.filter((_, z) => z !== k), dogru: s.dogru === undefined || s.dogru === k ? undefined : s.dogru > k ? s.dogru - 1 : s.dogru })} aria-label={`${'ABCDE'[k]} şıkkını sil`} className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-[15px] font-bold text-[#b8302c]">×</button>
                        </div>
                      ))}
                      <div className="flex flex-wrap items-center gap-2">
                        {s.secenekler.length < 5 && <button onClick={() => degis(i, { secenekler: [...s.secenekler!, ''] })} className={kucukDugme}>+ Şık ekle</button>}
                        {s.dogru === undefined && <span className="text-[12.5px] font-bold text-[#b8302c]">Doğru şıkkın harfine dokun (işaretlemezsen puanlanmaz).</span>}
                      </div>
                    </div>
                  ) : (
                    <div className="mt-2 flex flex-col gap-1.5">
                      <label className="flex flex-col gap-1">
                        <span className="text-[12.5px] font-bold" style={{ color: SOFT }}>Doğru cevap (boş bırakırsan sen kontrol edersin)</span>
                        <input value={s.cevap ?? ''} onChange={(e) => degis(i, { cevap: e.target.value.slice(0, 200) || undefined })} className={girdi + ' min-h-[40px] text-[14px] font-semibold'} />
                      </label>
                    </div>
                  )}
                </li>
              ))}
            </ol>
            {sorular.length > 0 && <div className="flex flex-wrap items-center gap-2">
              <button onClick={soruEkle} disabled={sorular.length >= 60} className="min-h-[46px] rounded-[16px] bg-[#f1edfb] px-5 text-[15.5px] font-bold disabled:opacity-40" style={{ color: MOR }}>+ Soru ekle</button>
              {sayfalar.length > 0 && <button onClick={() => setElle(true)} className="min-h-[46px] px-3 text-[15px] font-semibold underline">Sayfadan elle kes</button>}
              <button onClick={() => dosya.current?.click()} disabled={durum === 'okuyor'} className="min-h-[46px] px-3 text-[15px] font-semibold underline" style={{ color: SOFT }}>{durum === 'okuyor' ? 'PDF okunuyor…' : 'PDF yükle'}</button>
            </div>}
            {!sorular.length && sayfalar.length > 0 && <button onClick={() => setElle(true)} className="min-h-[46px] w-max px-1 text-[15px] font-semibold underline">Sayfadan elle kes</button>}
          </div>

          <OdevHedefi sabit={!!sinif} ilk={sinif ?? (eski ? 'yok' : undefined)} hedef={hedef} degis={setHedef} />
          {!hedef && <div className="flex flex-col gap-1.5">
            <span className="text-[14px] font-extrabold">3. Öğrenciler {secili.length ? `(${secili.length} seçili)` : '(seçmezsen herkese)'}</span>
            {gruplar.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Grupla seç">
                <span className="text-[12.5px] font-bold" style={{ color: SOFT }}>Grupla seç:</span>
                {gruplar.map((g) => {
                  const uye = g.uyeler.filter((u) => ogrenciListesi.includes(u))
                  const hepsi = uye.length > 0 && uye.every((u) => secili.includes(u))
                  return (
                    <button key={g.ad} type="button" disabled={!uye.length} aria-pressed={hepsi} onClick={() => setSecili(hepsi ? secili.filter((x) => !uye.includes(x)) : [...new Set([...secili, ...uye])])} className={`min-h-[38px] rounded-full border-2 px-3 text-[13.5px] font-extrabold disabled:opacity-40 ${hepsi ? 'border-[#5b3fd6] bg-[#5b3fd6] text-white' : 'border-[#5b3fd6] bg-white text-[#5b3fd6]'}`}>
                      {g.ad} ({uye.length})
                    </button>
                  )
                })}
              </div>
            )}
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
          </div>}

          {ekAcik ? <>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="odev-son" className="text-[14px] font-extrabold">Son teslim günü <span className="font-bold" style={{ color: SOFT }}>(istersen)</span></label>
            <div className="flex flex-wrap items-center gap-2">
              <input id="odev-son" type="date" value={son} onChange={(e) => setSon(e.target.value)} className="min-h-[46px] rounded-[14px] border-2 border-[#d8cff3] px-3 text-[16px] font-semibold outline-none focus:border-[#7b5fe0]" />
              {son ? <button type="button" onClick={() => setSon('')} className={kucukDugme}>Tarihi kaldır</button> : <span className="text-[12.5px] font-bold" style={{ color: SOFT }}>Boş bırakırsan ödev süresiz olur.</span>}
            </div>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="text-[14px] font-extrabold">Öğrenciye not <span className="font-bold" style={{ color: SOFT }}>(istersen)</span></span>
            <textarea value={ogrNot} onChange={(e) => setOgrNot(e.target.value.slice(0, 200))} rows={2} placeholder="Örn. Önce kitabın 42. sayfasını oku, sonra çöz." className="rounded-[14px] border-2 border-[#d8cff3] px-3 py-2 text-[15px] font-semibold outline-none focus:border-[#7b5fe0]" />
          </label>
          </> : <button type="button" onClick={() => { sfx('tap'); setEkAcik(true) }} className="min-h-[44px] w-max text-[15px] font-semibold underline" style={{ color: MOR }}>+ Son gün ya da not ekle</button>}
        </div>
        {/* uyarı düğmenin üstünde: uzun ödevde yukarıda kalıp gözden kaçmasın */}
        {hata && <p className="mx-[clamp(14px,2.4vw,24px)] mb-2 rounded-[14px] bg-[#fdeceb] px-3 py-2 text-[14.5px] font-bold text-[#b8302c]" role="alert">{hata}</p>}
        <footer className="flex items-center justify-end gap-2 border-t-2 border-[#eee8fb] px-[clamp(14px,2.4vw,24px)] py-3">
          <button onClick={() => void kaydet()} disabled={yukleniyor || !sorular.some((q) => q.soru.trim())} className="mk-display min-h-[52px] w-full rounded-[18px] px-6 text-[18px] text-white transition active:scale-[0.98] disabled:opacity-40" style={{ background: '#1f8f3a' }}>
            {yukleniyor ? 'Yükleniyor…' : hedef ? 'Sınıfa ver' : eski ? 'Değişiklikleri kaydet' : 'Ödevi kaydet'}
          </button>
        </footer>
      </motion.div>
      {elle && sayfalar.length > 0 && (
        <ElleKes
          sayfalar={sayfalar}
          kapat={() => setElle(false)}
          ekle={(g) => {
            setSorular((l) => [...l, { soru: `${l.length + 1}. soru`, gorsel: g, secenekler: ['A', 'B', 'C', 'D'] }])
            setDurum('hazir')
            setHata('')
          }}
        />
      )}
    </motion.div>
  )
}

/** PDF sayfasından elle soru kesme: parmağınla/fareyle sorunun çevresine dikdörtgen çiz, "Soru olarak ekle"ye dokun */
function ElleKes({ sayfalar, kapat, ekle }: { sayfalar: HTMLCanvasElement[]; kapat: () => void; ekle: (gorsel: string) => void }) {
  const [no, setNo] = useState(0)
  const [kutu, setKutu] = useState<{ x0: number; y0: number; x1: number; y1: number } | null>(null)
  const [eklenen, setEklenen] = useState(0)
  const cerceve = useRef<HTMLDivElement>(null)
  const surukle = useRef<{ x: number; y: number } | null>(null)
  const tuval = sayfalar[no]
  const onizleme = useRef<Record<number, string>>({})
  onizleme.current[no] ??= tuval.toDataURL('image/jpeg', 0.7)
  const oran = (e: { clientX: number; clientY: number }) => {
    const r = cerceve.current!.getBoundingClientRect()
    return { x: Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), y: Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)) }
  }
  const kes = async () => {
    if (!kutu) return
    const { bolgeKes } = await import('../odev/pdf')
    const g = bolgeKes(tuval, Math.min(kutu.x0, kutu.x1) * tuval.width, Math.min(kutu.y0, kutu.y1) * tuval.height, Math.max(kutu.x0, kutu.x1) * tuval.width, Math.max(kutu.y0, kutu.y1) * tuval.height)
    if (!g) return
    ekle(g)
    setEklenen((n) => n + 1)
    setKutu(null)
    sfx('pop')
  }
  const dolu = kutu && Math.abs(kutu.x1 - kutu.x0) > 0.04 && Math.abs(kutu.y1 - kutu.y0) > 0.02
  return (
    <div className="fixed inset-0 z-[60] flex flex-col bg-[#1b2559]/80 p-2 sm:p-4" role="dialog" aria-modal="true" aria-label="Sayfadan elle soru kes">
      <div className="mx-auto flex w-full max-w-[900px] flex-wrap items-center gap-2 rounded-[18px] bg-white px-3 py-2" style={{ color: INK }}>
        <span className="mk-display flex-1 text-[clamp(15px,2vw,19px)]">Sorunun çevresine dikdörtgen çiz</span>
        <button onClick={() => { setNo((n) => Math.max(0, n - 1)); setKutu(null) }} disabled={no === 0} className={dugme} aria-label="Önceki sayfa">‹</button>
        <span className="text-[14px] font-extrabold">Sayfa {no + 1} / {sayfalar.length}</span>
        <button onClick={() => { setNo((n) => Math.min(sayfalar.length - 1, n + 1)); setKutu(null) }} disabled={no === sayfalar.length - 1} className={dugme} aria-label="Sonraki sayfa">›</button>
        <button onClick={() => void kes()} disabled={!dolu} className="mk-display min-h-[40px] rounded-full px-4 text-[15px] text-white disabled:opacity-40" style={{ background: '#22a845' }}>Soru olarak ekle</button>
        <button onClick={kapat} className="mk-display min-h-[40px] rounded-full px-4 text-[15px] text-white" style={{ background: MOR }}>Bitti{eklenen ? ` (${eklenen})` : ''}</button>
      </div>
      <div className="mx-auto mt-2 min-h-0 w-full max-w-[900px] flex-1 overflow-auto rounded-[14px] bg-[#444]">
        <div
          ref={cerceve}
          className="relative mx-auto w-full touch-none select-none"
          onPointerDown={(e) => { const p = oran(e); surukle.current = p; setKutu({ x0: p.x, y0: p.y, x1: p.x, y1: p.y }); e.currentTarget.setPointerCapture(e.pointerId) }}
          onPointerMove={(e) => { if (!surukle.current) return; const p = oran(e); setKutu({ x0: surukle.current.x, y0: surukle.current.y, x1: p.x, y1: p.y }) }}
          onPointerUp={() => { surukle.current = null }}
        >
          <img src={onizleme.current[no]} alt={`PDF sayfası ${no + 1}`} draggable={false} className="block w-full" />
          {kutu && <span className="pointer-events-none absolute border-[3px] border-[#22a845] bg-[#22a845]/15" style={{ left: `${Math.min(kutu.x0, kutu.x1) * 100}%`, top: `${Math.min(kutu.y0, kutu.y1) * 100}%`, width: `${Math.abs(kutu.x1 - kutu.x0) * 100}%`, height: `${Math.abs(kutu.y1 - kutu.y0) * 100}%` }} />}
        </div>
      </div>
    </div>
  )
}
