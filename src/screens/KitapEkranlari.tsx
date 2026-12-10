/**
 * MENTABOOKS · KİTAP SAYFASI ve ÖĞRETMEN MAĞAZASI
 * Kitap: kapak, açıklama, öğretmen bilgisi, örnek sayfalar, satın alma bağlantısı (uygulama dışı; öğrencide ebeveyn kapısı).
 * Mağaza: öğretmenin fotoğrafı, biyografisi, uzmanlığı, sosyal bağlantıları ve yayınlanmış bütün kitapları.
 */
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { BackButton } from '../components/ui/Controls'
import { Obj } from '../components/ui/Obj'
import { sfx } from '../audio/sfx'
import { useGame } from '../state/store'
import { dersAd, turAd, type Kitap, type Magaza } from '../kitaplar/tipler'
import { gorselAdresi, kitapGetir, kitapGoruntulendi, magazaGetir } from '../kitaplar/veri'
import { DisBaglanti, Durum, INK, KitapKapagi, KitapKarti, MOR, SinifCip, SOFT, Yukleniyor } from '../kitaplar/parcalar'
import { MagazaRozeti } from './KitaplarSekmesi'

function Sayfa({ baslik, children }: { baslik: string; children: React.ReactNode }) {
  return (
    <div className="absolute inset-0 overflow-y-auto bg-[linear-gradient(180deg,#f3edff_0%,#fbf3ea_42%)]" style={{ color: INK }}>
      <header className="flex items-center gap-3 p-3 sm:p-4">
        <BackButton />
        <h1 className="mk-display min-w-0 truncate text-[clamp(20px,2.6vw,30px)]">{baslik}</h1>
      </header>
      <div className="mx-auto w-[min(1040px,96vw)] px-1 pb-10">{children}</div>
    </div>
  )
}

const SOSYAL_AD: Record<string, string> = { instagram: 'Instagram', youtube: 'YouTube', web: 'Web sitesi' }

export function KitapScreen({ id }: { id: string }) {
  const go = useGame((s) => s.go)
  const [kitap, setKitap] = useState<Kitap | null | undefined>(undefined)
  const [hata, setHata] = useState('')
  const [buyuk, setBuyuk] = useState<string | null>(null)
  useEffect(() => {
    let iptal = false
    void kitapGetir(id).then((r) => {
      if (iptal) return
      if (r.ok) {
        setKitap(r.veri)
        if (r.veri?.onay === 'onayli') void kitapGoruntulendi(id)
      } else {
        setKitap(null)
        setHata(r.hata)
      }
    })
    return () => {
      iptal = true
    }
  }, [id])

  if (kitap === undefined) return <Sayfa baslik="Kitap"><Yukleniyor /></Sayfa>
  if (!kitap) return <Sayfa baslik="Kitap"><Durum baslik="Kitap bulunamadı">{hata || 'Bu kitap yayından kaldırılmış olabilir.'}</Durum></Sayfa>
  const ornekler = kitap.ornekler.map((y) => gorselAdresi(y)).filter((x): x is string => !!x)
  return (
    <Sayfa baslik="Kitap">
      <div className="grid gap-[clamp(14px,2.4vw,28px)] rounded-[28px] border-2 border-[#e6defb] bg-white p-[clamp(14px,2.4vw,28px)] shadow-[0_12px_30px_rgba(70,50,140,0.12)] sm:grid-cols-[minmax(160px,280px)_1fr]">
        <KitapKapagi kitap={kitap} className="mx-auto w-[min(240px,62vw)] text-[20px] sm:w-full" />
        <div className="flex min-w-0 flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <SinifCip sinif={kitap.sinif} />
            <span className="rounded-full bg-[#fff0c4] px-2.5 py-0.5 text-[12px] font-extrabold text-[#8a5a00]">{dersAd(kitap.ders)}</span>
            <span className="rounded-full bg-[#e3f5d6] px-2.5 py-0.5 text-[12px] font-extrabold text-[#2d6a2f]">{turAd(kitap.tur)}</span>
            {kitap.onay !== 'onayli' && <span className="rounded-full bg-[#fde8e7] px-2.5 py-0.5 text-[12px] font-extrabold text-[#b8302c]">{kitap.onay === 'bekliyor' ? 'Onay bekliyor' : 'Reddedildi'}</span>}
          </div>
          <h2 className="mk-display text-[clamp(24px,3vw,36px)] leading-tight [overflow-wrap:anywhere]">{kitap.baslik}</h2>
          {kitap.magazalar && (
            <button
              onClick={() => {
                sfx('tap')
                go({ name: 'magaza', id: kitap.magazalar!.id })
              }}
              className="flex items-center gap-2.5 self-start rounded-full border-2 border-[#e6defb] bg-[#faf8fe] py-1 pl-1 pr-4 text-left"
              aria-label={`${kitap.magazalar.ad} mağazasına git`}
            >
              <MagazaRozeti magaza={kitap.magazalar} size={40} />
              <span className="flex flex-col leading-tight">
                <span className="text-[15px] font-extrabold">{kitap.magazalar.ad}</span>
                <span className="text-[12px] font-extrabold" style={{ color: MOR }}>Mağazaya git →</span>
              </span>
            </button>
          )}
          <p className="whitespace-pre-line text-[15.5px] font-semibold leading-relaxed" style={{ color: '#3b4468' }}>
            {kitap.aciklama || 'Bu kitap için açıklama eklenmemiş.'}
          </p>
          <div className="mt-auto flex flex-col gap-1.5 pt-2">
            <DisBaglanti url={kitap.satin_alma} ariaLabel="Satın alma sayfasını aç" className="mk-display min-h-[54px] rounded-full bg-[#22a845] px-7 text-[clamp(17px,1.7vw,21px)] text-white shadow-[0_8px_18px_rgba(34,168,69,0.35)] transition active:scale-95 sm:self-start">
              Satın Alma Sayfasına Git →
            </DisBaglanti>
            <p className="text-[12.5px] font-bold" style={{ color: SOFT }}>
              Satın alma MentaDers’in dışında, öğretmenin sayfasında yapılır. MentaDers ödeme almaz.
            </p>
          </div>
        </div>
      </div>

      <section className="mt-5" aria-labelledby="ornek">
        <h2 id="ornek" className="mk-display mb-2 text-[clamp(18px,1.9vw,24px)]">Örnek Sayfalar</h2>
        {ornekler.length === 0 ? (
          <p className="rounded-[18px] bg-white/70 px-4 py-4 text-[14px] font-bold" style={{ color: SOFT }}>Bu kitap için örnek sayfa eklenmemiş.</p>
        ) : (
          <div className="flex gap-3 overflow-x-auto pb-2">
            {ornekler.map((u, i) => (
              <button key={u} onClick={() => { sfx('tap'); setBuyuk(u) }} aria-label={`Örnek sayfa ${i + 1}: büyüt`} className="shrink-0 overflow-hidden rounded-[14px] border-2 border-[#e6defb] bg-white shadow">
                <img src={u} alt={`Örnek sayfa ${i + 1}`} loading="lazy" className="h-[clamp(180px,30vw,280px)] w-auto object-contain" />
              </button>
            ))}
          </div>
        )}
      </section>
      <AnimatePresence>
        {buyuk && (
          <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setBuyuk(null)} aria-label="Büyütülmüş sayfayı kapat" className="fixed inset-0 z-50 grid place-items-center bg-[#1f1a4d]/75 p-4">
            <img src={buyuk} alt="Örnek sayfa" className="max-h-[92dvh] max-w-full rounded-[14px] bg-white object-contain shadow-2xl" />
          </motion.button>
        )}
      </AnimatePresence>
    </Sayfa>
  )
}

export function MagazaScreen({ id }: { id: string }) {
  const [veri, setVeri] = useState<{ magaza: Magaza; kitaplar: Kitap[] } | null | undefined>(undefined)
  const [hata, setHata] = useState('')
  useEffect(() => {
    let iptal = false
    void magazaGetir(id).then((r) => {
      if (iptal) return
      if (r.ok) setVeri(r.veri)
      else {
        setVeri(null)
        setHata(r.hata)
      }
    })
    return () => {
      iptal = true
    }
  }, [id])
  if (veri === undefined) return <Sayfa baslik="Öğretmen Mağazası"><Yukleniyor /></Sayfa>
  if (!veri) return <Sayfa baslik="Öğretmen Mağazası"><Durum ikon="store" baslik="Mağaza bulunamadı">{hata || 'Bu mağaza şu an açık değil.'}</Durum></Sayfa>
  const { magaza, kitaplar } = veri
  const sosyal = Object.entries(magaza.sosyal ?? {}).filter(([, v]) => typeof v === 'string' && /^https:\/\//i.test(v)) as [string, string][]
  return (
    <Sayfa baslik="Öğretmen Mağazası">
      <div className="flex flex-wrap items-start gap-[clamp(12px,2vw,24px)] rounded-[28px] border-2 border-[#e6defb] bg-white p-[clamp(14px,2.4vw,28px)] shadow-[0_12px_30px_rgba(70,50,140,0.12)]">
        <MagazaRozeti magaza={magaza} size={104} />
        <div className="flex min-w-0 flex-1 basis-[240px] flex-col gap-2">
          <h2 className="mk-display text-[clamp(24px,3vw,34px)] leading-tight [overflow-wrap:anywhere]">{magaza.ad}</h2>
          {magaza.uzmanlik && (
            <p className="flex items-center gap-1.5 text-[15px] font-extrabold" style={{ color: MOR }}>
              <Obj name="teacher" size={24} shadow={false} /> {magaza.uzmanlik}
            </p>
          )}
          <p className="whitespace-pre-line text-[15px] font-semibold leading-relaxed" style={{ color: '#3b4468' }}>{magaza.biyografi || 'Bu öğretmen henüz kendini tanıtmamış.'}</p>
          {sosyal.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {sosyal.map(([k, u]) => (
                <DisBaglanti key={k} url={u} ariaLabel={`${SOSYAL_AD[k] ?? k} sayfasını aç`} className="flex min-h-[40px] items-center gap-1.5 rounded-full border-2 border-[#dccff5] bg-[#faf8fe] px-3.5 text-[14px] font-extrabold">
                  <Obj name="link" size={20} shadow={false} /> {SOSYAL_AD[k] ?? k}
                </DisBaglanti>
              ))}
            </div>
          )}
        </div>
      </div>
      <h2 className="mk-display mb-2 mt-5 text-[clamp(18px,1.9vw,24px)]">
        Kitapları <span className="text-[0.7em] font-bold" style={{ color: SOFT }}>({kitaplar.length})</span>
      </h2>
      {kitaplar.length === 0 ? (
        <Durum baslik="Henüz yayınlanmış kitap yok">Bu mağazanın kitapları onaylandığında burada görünecek.</Durum>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 pc:grid-cols-3">
          {kitaplar.map((k) => (
            <KitapKarti key={k.id} kitap={{ ...k, magazalar: { id: magaza.id, ad: magaza.ad, foto: magaza.foto } }} />
          ))}
        </div>
      )}
    </Sayfa>
  )
}
