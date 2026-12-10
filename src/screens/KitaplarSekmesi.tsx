/**
 * MENTABOOKS · KİTAPLAR — panelin "Kitaplar" sekmesi (referans: MentaBooks Kitaplar Sayfası).
 * Öğretmenlerin onaylanmış kitapları: ders / sınıf / tür filtreleri, öne çıkanlar ve popüler mağazalar.
 * Burada reklam alanı yoktur; sponsorlu kitaplar yalnızca Görevlerim'de gösterilir.
 */
import { motion } from 'framer-motion'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Obj } from '../components/ui/Obj'
import { sfx } from '../audio/sfx'
import { useGame } from '../state/store'
import { DERSLER, TURLER, filtrele, type Ders, type Kitap, type Magaza, type Sinif, type Tur } from '../kitaplar/tipler'
import { aktifMagazalar, bulutVar, gorselAdresi, vitrinKitaplari } from '../kitaplar/veri'
import { Durum, INK, KitapKarti, KitapYigini, MagazaCizimi, MOR, SOFT, Yukleniyor } from '../kitaplar/parcalar'

const cip = (secili: boolean) =>
  `flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border-2 px-4 text-[15px] font-extrabold transition ${secili ? 'border-[#5b3fd6] bg-[#5b3fd6] text-white shadow-[0_6px_14px_rgba(91,63,214,0.3)]' : 'border-[#e6defb] bg-white'}`

export function MagazaRozeti({ magaza, size = 56 }: { magaza: Pick<Magaza, 'ad' | 'foto'>; size?: number }) {
  const adres = gorselAdresi(magaza.foto)
  const [bozuk, setBozuk] = useState(false)
  return (
    <span className="grid shrink-0 place-items-center overflow-hidden rounded-full bg-[#ece6fb] text-[#5b3fd6]" style={{ width: size, height: size }}>
      {adres && !bozuk ? <img src={adres} alt="" loading="lazy" onError={() => setBozuk(true)} className="h-full w-full object-cover" /> : <span className="mk-display" style={{ fontSize: size * 0.42 }}>{magaza.ad.trim().charAt(0).toLocaleUpperCase('tr')}</span>}
    </span>
  )
}

export function KitaplarSekmesi({ magazamAc }: { magazamAc?: () => void }) {
  const go = useGame((s) => s.go)
  const rol = useGame((s) => s.rol)
  const [kitaplar, setKitaplar] = useState<Kitap[] | null>(null)
  const [magazalar, setMagazalar] = useState<(Magaza & { kitap_sayisi: number })[]>([])
  const [hata, setHata] = useState('')
  const [ders, setDers] = useState<Ders | null>(null)
  const [sinif, setSinif] = useState<Sinif | null>(null)
  const [tur, setTur] = useState<Tur | null>(null)
  const [ara, setAra] = useState('')
  const [suzgec, setSuzgec] = useState(false)
  const [hepsi, setHepsi] = useState(false)
  const magazaRef = useRef<HTMLElement>(null)

  useEffect(() => {
    let iptal = false
    void Promise.all([vitrinKitaplari(), aktifMagazalar()]).then(([k, m]) => {
      if (iptal) return
      if (k.ok) setKitaplar(k.veri)
      else {
        setKitaplar([])
        setHata(k.hata)
      }
      if (m.ok) setMagazalar(m.veri)
    })
    return () => {
      iptal = true
    }
  }, [])

  const suzulmus = useMemo(() => filtrele(kitaplar ?? [], { ders, sinif, tur, ara }), [kitaplar, ders, sinif, tur, ara])
  const oneCikan = useMemo(() => {
    const l = suzulmus.filter((k) => k.one_cikan)
    return (l.length ? l : suzulmus).slice(0, 4)
  }, [suzulmus])
  const filtreVar = !!(ders || sinif || tur || ara)
  const temizle = () => {
    setDers(null)
    setSinif(null)
    setTur(null)
    setAra('')
  }
  const sec = <T,>(f: (x: T | null) => void, simdiki: T | null, yeni: T | null) => () => {
    sfx('tap')
    f(simdiki === yeni ? null : yeni)
    setHepsi(false)
  }

  return (
    <div className="flex flex-col gap-[clamp(14px,1.8vw,22px)]" style={{ color: INK }}>
      {/* üst bant */}
      <section className="relative flex flex-wrap items-center gap-x-5 gap-y-3 overflow-hidden rounded-[28px] border-2 border-[#e6defb] bg-[linear-gradient(120deg,#f3edff_0%,#fbf7ff_55%,#efe7ff_100%)] p-[clamp(14px,2vw,26px)] shadow-[0_10px_24px_rgba(70,50,140,0.10)]">
        <Obj name="openbook" size={64} shadow={false} className="max-sm:hidden" />
        <div className="min-w-0 flex-1 basis-[230px]">
          <h1 className="mk-display text-[clamp(28px,3.4vw,44px)] leading-none">
            Menta<span style={{ color: MOR }}>Books</span>
          </h1>
          <p className="mt-1.5 max-w-[360px] text-[clamp(14px,1.3vw,17px)] font-bold leading-snug" style={{ color: SOFT }}>
            Öğretmenlerin hazırladığı kitaplar, testler ve çalışma materyallerini keşfet!
          </p>
        </div>
        <KitapYigini className="h-[clamp(84px,11vw,140px)] w-auto max-[520px]:hidden" />
        <button
          onClick={() => {
            sfx('tap')
            magazaRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
          }}
          className="mk-display min-h-[48px] rounded-full border-2 border-[#5b3fd6] bg-white px-5 text-[clamp(15px,1.4vw,19px)] text-[#5b3fd6] transition active:scale-95"
        >
          Mağazaları Keşfet →
        </button>
      </section>

      {/* ders filtreleri */}
      <div className="flex items-center gap-2">
        <div className="-mx-1 flex min-w-0 flex-1 gap-2 overflow-x-auto px-1 py-1" role="group" aria-label="Derse göre süz">
          <button onClick={sec(setDers, ders, null)} aria-pressed={!ders} className={cip(!ders)}>
            Tümü
          </button>
          {DERSLER.map((d) => (
            <button key={d.id} onClick={sec(setDers, ders, d.id)} aria-pressed={ders === d.id} className={cip(ders === d.id)}>
              <Obj name={d.ikon} size={24} shadow={false} /> {d.ad}
            </button>
          ))}
        </div>
        <button
          onClick={() => {
            sfx('tap')
            setSuzgec((x) => !x)
          }}
          aria-expanded={suzgec}
          aria-label="Sınıf, tür ve arama filtreleri"
          className={`relative grid h-[46px] w-[46px] shrink-0 place-items-center rounded-full border-2 ${suzgec || sinif || tur || ara ? 'border-[#5b3fd6] bg-[#ece6fb]' : 'border-[#e6defb] bg-white'}`}
        >
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" aria-hidden>
            <path d="M4 7h16M4 12h16M4 17h16" />
            <circle cx="9" cy="7" r="2" fill="#fff" />
            <circle cx="15" cy="12" r="2" fill="#fff" />
            <circle cx="8" cy="17" r="2" fill="#fff" />
          </svg>
          {(sinif || tur || ara) && <span className="absolute -right-1 -top-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#ef4444]" />}
        </button>
      </div>
      {suzgec && (
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-3 rounded-[22px] border-2 border-[#e6defb] bg-white p-3">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Sınıfa göre süz">
            <span className="w-[52px] text-[13px] font-black" style={{ color: SOFT }}>Sınıf</span>
            {([1, 2, 3, 4] as const).map((s) => (
              <button key={s} onClick={sec(setSinif, sinif, s)} aria-pressed={sinif === s} className={cip(sinif === s)}>
                {s}. Sınıf
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Türe göre süz">
            <span className="w-[52px] text-[13px] font-black" style={{ color: SOFT }}>Tür</span>
            {TURLER.map((t) => (
              <button key={t.id} onClick={sec(setTur, tur, t.id)} aria-pressed={tur === t.id} className={cip(tur === t.id)}>
                {t.cogul}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-2 rounded-full border-2 border-[#e6defb] bg-[#f8f5fe] px-3 py-2">
            <Obj name="magnifier" size={22} shadow={false} />
            <input value={ara} onChange={(e) => { setAra(e.target.value.slice(0, 40)); setHepsi(false) }} placeholder="Kitap ya da öğretmen ara" aria-label="Kitap ya da öğretmen ara" className="min-w-0 flex-1 bg-transparent text-[15px] font-bold outline-none placeholder:text-[#9aa1bd]" />
          </label>
          {filtreVar && (
            <button onClick={() => { sfx('tap'); temizle() }} className="self-start text-[13.5px] font-extrabold underline" style={{ color: MOR }}>
              Filtreleri temizle
            </button>
          )}
        </motion.div>
      )}

      {kitaplar === null ? (
        <Yukleniyor />
      ) : !bulutVar ? (
        <Durum baslik="Kitaplar yakında burada">Kitaplar bölümü için hesap sunucusu henüz bağlanmadı. Bağlandığında öğretmenlerin kitapları burada görünecek.</Durum>
      ) : hata ? (
        <Durum baslik="Kitaplar yüklenemedi">{hata}</Durum>
      ) : suzulmus.length === 0 ? (
        <Durum baslik={filtreVar ? 'Bu filtrelere uyan kitap yok' : 'Henüz yayınlanmış kitap yok'}>{filtreVar ? 'Başka bir ders ya da sınıf seçmeyi dene.' : 'Öğretmenler kitap ekledikçe burada görünecek.'}</Durum>
      ) : (
        <>
          <section aria-labelledby="one-cikan">
            <div className="mb-2 flex items-center justify-between gap-3">
              <h2 id="one-cikan" className="mk-display flex items-center gap-2 text-[clamp(19px,2vw,26px)]">
                <Obj name="star" size={30} shadow={false} /> Öne Çıkan Kitaplar
              </h2>
              {suzulmus.length > oneCikan.length && !hepsi && (
                <button onClick={() => { sfx('tap'); setHepsi(true) }} className="shrink-0 text-[15px] font-extrabold" style={{ color: MOR }}>
                  Tümünü Gör →
                </button>
              )}
            </div>
            <div className="grid gap-3 sm:grid-cols-2 pc:grid-cols-4">
              {oneCikan.map((k) => (
                <KitapKarti key={k.id} kitap={k} />
              ))}
            </div>
          </section>

          {(hepsi || filtreVar) &&
            TURLER.map((t) => {
              const l = suzulmus.filter((k) => k.tur === t.id)
              if (!l.length) return null
              return (
                <section key={t.id} aria-label={t.cogul}>
                  <h2 className="mk-display mb-2 text-[clamp(18px,1.8vw,23px)]">
                    {t.cogul} <span className="text-[0.7em] font-bold" style={{ color: SOFT }}>({l.length})</span>
                  </h2>
                  <div className="grid gap-3 sm:grid-cols-2 pc:grid-cols-4">
                    {l.map((k) => (
                      <KitapKarti key={k.id} kitap={k} />
                    ))}
                  </div>
                </section>
              )
            })}
        </>
      )}

      {/* popüler öğretmen mağazaları */}
      <section ref={magazaRef} aria-labelledby="magazalar" className="scroll-mt-4">
        <h2 id="magazalar" className="mk-display mb-2 flex items-center gap-2 text-[clamp(19px,2vw,26px)]">
          <Obj name="store" size={30} shadow={false} /> Popüler Öğretmen Mağazaları
        </h2>
        {magazalar.length === 0 ? (
          <Durum ikon="store" baslik="Henüz açık mağaza yok">Öğretmenler mağaza açtıkça burada görünecek.</Durum>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 pc:grid-cols-3">
            {magazalar.slice(0, 9).map((m) => (
              <motion.button
                key={m.id}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  sfx('tap')
                  go({ name: 'magaza', id: m.id })
                }}
                className="flex min-w-0 items-center gap-3 rounded-[22px] border-2 border-[#eee8fb] bg-white p-3 text-left shadow-[0_8px_20px_rgba(70,50,140,0.08)]"
              >
                <MagazaRozeti magaza={m} />
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="mk-display truncate text-[17px]">{m.ad}</span>
                  <span className="truncate text-[13px] font-bold" style={{ color: SOFT }}>
                    {m.uzmanlik || 'Öğretmen mağazası'}
                  </span>
                  <span className="text-[12px] font-extrabold" style={{ color: MOR }}>
                    {m.kitap_sayisi} kitap
                  </span>
                </span>
              </motion.button>
            ))}
          </div>
        )}
      </section>

      {/* mağaza açma çağrısı yalnızca öğretmene gösterilir */}
      {rol === 'ogretmen' && magazamAc && (
        <section className="flex flex-wrap items-center gap-x-5 gap-y-3 rounded-[28px] border-2 border-[#e6defb] bg-[linear-gradient(120deg,#f3edff_0%,#fbf7ff_60%,#efe7ff_100%)] p-[clamp(14px,2vw,24px)]">
          <MagazaCizimi className="h-[clamp(70px,9vw,110px)] w-auto" />
          <div className="min-w-0 flex-1 basis-[220px]">
            <h2 className="mk-display text-[clamp(20px,2.2vw,28px)]">Sen de Mağaza Aç!</h2>
            <p className="text-[clamp(13.5px,1.2vw,16px)] font-bold leading-snug" style={{ color: SOFT }}>
              Kendi kitaplarını, testlerini ve eğitim materyallerini MentaDers’te tanıt.
            </p>
          </div>
          <button
            onClick={() => {
              sfx('whoosh')
              magazamAc()
            }}
            className="mk-display min-h-[50px] rounded-full bg-[#5b3fd6] px-7 text-[clamp(16px,1.5vw,20px)] text-white shadow-[0_8px_18px_rgba(91,63,214,0.35)] transition active:scale-95"
          >
            Mağaza Aç →
          </button>
        </section>
      )}
    </div>
  )
}
