/**
 * KONU TARAMA TESTİ ekranı — oyunlardan farklıdır: can, ipucu ve anında “doğru/yanlış” yoktur.
 * Çocuk soruyu boş bırakabilir, istediği soruya dönüp cevabını değiştirebilir; sonuç test bitince görünür.
 */
import { useSureBekle } from '../state/sureKilidi'
import { AnimatePresence } from 'framer-motion'
import { useEffect, useMemo, useRef, useState } from 'react'
import { sfx } from '../audio/sfx'
import { Modal, PanelDugme } from '../components/SettingsDialog'
import { BackButton } from '../components/ui/Controls'
import { Obj } from '../components/ui/Obj'
import { VisualView } from '../games/quiz/Visuals'
import type { Visual } from '../games/quiz/types'
import type { Level } from '../learning/mastery'
import { etkinlikAc, taramaAc } from '../odeme/erisim'
import { MOR, Ok, Yildizlar, YolZemin } from '../screens/yolTasarim'
import { useGame } from '../state/store'
import { degerlendir, durumu, konuDurumu, konuSirasi, testKimligi, yildiz, zayifYaz, type Cevap, type TaramaKaydi } from './hesap'
import { testSayisi, uniteYukle } from './kayit'
import { etkinlikKimligi, testYolu, type TestAdasi, type TestYolu } from './yollar'
import { HARF, type TaramaSorusu, type UniteTestleri } from './kit'

const KART = 'rounded-[clamp(20px,2.4vw,30px)] border-2 border-[#dccff5] bg-white shadow-[0_12px_28px_rgba(70,50,140,0.16)]'
const IKINCI = 'mk-display flex min-h-[52px] items-center justify-center gap-2 rounded-full border-2 border-[#cdbbf6] bg-white px-5 text-[18px] text-[#4a2fb0] transition active:scale-[0.98] disabled:opacity-40'
const ANA = 'mk-display flex min-h-[52px] items-center justify-center gap-2 rounded-full px-6 text-[18px] text-white shadow-[0_5px_14px_rgba(90,47,208,0.28)] transition active:scale-[0.98]'
/** soru başına en çok bu kadar saniye sayılır: açık bırakılan test süreyi şişirmez */
const EN_COK_SN = 180

export function TaramaScreen({ yolId, adaId, no }: { yolId: string; adaId: string; no: number }) {
  const [birim, setBirim] = useState<UniteTestleri | null | 'hata'>(null)
  const [deneme, setDeneme] = useState(0)
  useEffect(() => {
    let acik = true
    uniteYukle(yolId, adaId).then((b) => acik && setBirim(b ?? 'hata'), () => acik && setBirim('hata'))
    return () => { acik = false }
  }, [yolId, adaId, deneme])
  const yol = testYolu(yolId), ada = yol?.adalar.find((a) => a.id === adaId)
  const sorular = birim && birim !== 'hata' ? birim.testler[no - 1] : undefined
  return (
    <div className="absolute inset-0 text-[#1b2559]">
      <YolZemin />
      {birim && birim !== 'hata' && yol && ada && sorular ? <Test yol={yol} ada={ada} no={no} birim={birim} sorular={sorular} /> : (
        <div className="absolute inset-0 grid place-items-center p-4">
          <div className={`${KART} flex max-w-[420px] flex-col gap-3 p-6 text-center`} role="status">
            <p className="mk-display text-[22px]">{birim ? 'Test açılamadı.' : 'Test hazırlanıyor…'}</p>
            {birim && <><p className="font-bold">İnternet bağlantını kontrol edip yeniden dene.</p><PanelDugme tur="ana" onClick={() => { setBirim(null); setDeneme((d) => d + 1) }}>Yeniden dene</PanelDugme><PanelDugme onClick={() => useGame.getState().back()}>Geri dön</PanelDugme></>}
          </div>
        </div>
      )}
    </div>
  )
}

function Test({ yol, ada, no, birim, sorular }: { yol: TestYolu; ada: TestAdasi; no: number; birim: UniteTestleri; sorular: TaramaSorusu[] }) {
  const id = testKimligi(yol.id, ada.id, no)
  const ilk = () => {
    const y = useGame.getState().taramaYarim[id]
    return y?.cevaplar.length === sorular.length ? y : { cevaplar: sorular.map((): Cevap => null), soru: 0, sn: 0 }
  }
  const [bas] = useState(ilk)
  const [cevaplar, setCevaplar] = useState(bas.cevaplar)
  const [soru, setSoru] = useState(Math.min(bas.soru, sorular.length - 1))
  const [sor, setSor] = useState(false)
  const [sonuc, setSonuc] = useState<{ kayit: TaramaKaydi; kutuya: number } | null>(null)
  useSureBekle(!sonuc)
  const sn = useRef(bas.sn), an = useRef(Date.now()), bitti = useRef(false)
  const kaydir = useRef<HTMLDivElement>(null)

  const sureEkle = () => { sn.current += Math.min(EN_COK_SN, (Date.now() - an.current) / 1000); an.current = Date.now() }
  const tut = (c: Cevap[], s: number) => { sureEkle(); useGame.getState().taramaTut(id, { cevaplar: c, soru: s, sn: sn.current }) }
  const git = (s: number) => {
    sfx('tap')
    setSoru(s)
    kaydir.current?.scrollTo({ top: 0 })
    if (cevaplar.some((x) => x !== null)) tut(cevaplar, s)
  }
  // aynı şıkka yeniden dokununca cevap silinir (boş bırakılabilir)
  const isaretle = (i: number) => {
    sfx('tap')
    const y = cevaplar.map((c, k) => (k === soru ? (c === i ? null : i) : c))
    setCevaplar(y)
    tut(y, soru)
  }
  const bitir = () => {
    if (bitti.current) return
    bitti.current = true
    sureEkle()
    const st = useGame.getState(), eski = st.taramalar[id], n = sorular.length
    const kayit = degerlendir(sorular, cevaplar, sn.current, eski)
    const etk = (kind: string) => etkinlikKimligi(yol, ada.id, kind)
    const beceri = `${yol.onek}.${ada.id}`, level = (st.skills[beceri]?.level ?? 1) as Level
    const onceki = new Set(st.soruKutusu.map((k) => k.id))
    sorular.forEach((s, i) => {
      const d = durumu(s, cevaplar[i])
      if (d !== 'bos') st.recordAttempt(beceri, d === 'dogru')
      if (d === 'yanlis') st.kutuyaAt({ gameId: etk(birim.konular[s.konu].etk), grade: yol.sinif, level, q: { ...s.q, prompt: s.q.prompt.replace(/__(.+?)__/g, '“$1”') } })
    })
    const kutuya = useGame.getState().soruKutusu.filter((k) => !onceki.has(k.id)).length
    st.taramaBitir(id, kayit, zayifYaz(st.zayif, kayit, birim, etk), yildiz(kayit.enIyi, n) - yildiz(eski?.enIyi ?? 0, n), kayit.enIyi - (eski?.enIyi ?? 0))
    sfx(kayit.dogru / n >= 0.7 ? 'fanfare' : 'coin')
    setSor(false)
    setSonuc({ kayit, kutuya })
  }
  const bastan = () => {
    setCevaplar(sorular.map(() => null)); setSoru(0); setSonuc(null)
    sn.current = 0; an.current = Date.now(); bitti.current = false
  }

  if (sonuc) return <Sonuc {...{ yol, ada, no, birim, sorular, cevaplar, bastan }} {...sonuc} />

  const bos = cevaplar.filter((c) => c === null).length, son = soru === sorular.length - 1
  return (
    <div className="absolute inset-0 flex flex-col gap-[clamp(8px,1.2vw,16px)] p-[clamp(10px,1.6vw,22px)]">
      <header className="mx-auto flex w-full max-w-[1180px] shrink-0 items-center gap-3">
        <BackButton label="Testten çık" />
        <div className={`${KART} flex min-h-[54px] min-w-0 flex-1 items-center justify-between gap-3 !rounded-[22px] px-4 py-1.5 ks:invisible`}>
          <h1 className="min-w-0 leading-tight">
            <span className="mk-display block text-[clamp(18px,2vw,24px)]">{no}. Test</span>
            <span className="block truncate text-[clamp(13px,1.3vw,16px)] font-bold text-[#4a4f7a]">{ada.title}</span>
          </h1>
          <span className="shrink-0 text-right text-[clamp(14px,1.4vw,17px)] font-extrabold tabular-nums" aria-live="polite">{sorular.length - bos}/{sorular.length} cevaplandı</span>
        </div>
      </header>

      <div className="mx-auto flex min-h-0 w-full max-w-[1180px] flex-1 flex-col gap-[clamp(8px,1.2vw,16px)] pc:flex-row-reverse">
        <Numaralar cevaplar={cevaplar} soru={soru} git={git} bitir={() => { sfx('tap'); setSor(true) }} />
        <main className={`${KART} flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden`}>
          <div ref={kaydir} className="min-h-0 flex-1 overflow-y-auto p-[clamp(14px,2.4vw,34px)]">
            <Soru key={soru} resimli={yol.id === 'oy1'} s={sorular[soru]} no={soru + 1} secili={cevaplar[soru]} sec={isaretle} />
          </div>
          <footer className="flex shrink-0 items-center justify-between gap-2 border-t-2 border-[#eee6fd] p-[clamp(8px,1.1vw,16px)] ks:py-1.5">
            <button className={IKINCI} disabled={soru === 0} onClick={() => git(soru - 1)}><span className="rotate-180"><Ok /></span> Önceki</button>
            {son
              ? <button className={ANA} style={{ background: MOR }} onClick={() => { sfx('tap'); setSor(true) }}>Testi Bitir</button>
              : <button className={ANA} style={{ background: MOR }} onClick={() => git(soru + 1)}>Sonraki <Ok /></button>}
          </footer>
        </main>
      </div>

      <AnimatePresence>
        {sor && (
          <Modal onClose={() => setSor(false)} label="Testi bitir">
            <div className="flex flex-col gap-3 text-center">
              <h2 className="mk-title text-[24px] leading-tight">{bos ? `${bos} soruyu boş bıraktın` : 'Bütün soruları cevapladın'}</h2>
              <p className="text-[17px] font-bold">{bos ? 'Boş sorulara dönebilir ya da testi böyle bitirebilirsin.' : 'Bitirince cevapların değerlendirilir.'}</p>
              {bos > 0 && <PanelDugme tur="ana" onClick={() => { setSor(false); git(cevaplar.indexOf(null)) }}>Boş soruya dön</PanelDugme>}
              <PanelDugme tur={bos ? 'ikinci' : 'ana'} onClick={bitir}>Testi bitir</PanelDugme>
              {!bos && <PanelDugme onClick={() => setSor(false)}>Cevaplarıma bakacağım</PanelDugme>}
            </div>
          </Modal>
        )}
      </AnimatePresence>
    </div>
  )
}

/** soru numaraları: geniş ekranda yanda ızgara, dar ekranda kayan tek sıra; yatay telefonda yer kazanmak için geri düğmesinin yanında */
function Numaralar({ cevaplar, soru, git, bitir }: { cevaplar: Cevap[]; soru: number; git: (i: number) => void; bitir: () => void }) {
  const serit = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const e = serit.current, d = e?.children[soru] as HTMLElement | undefined
    if (e && d) e.scrollTo({ left: d.offsetLeft - e.clientWidth / 2 + d.offsetWidth / 2, behavior: 'smooth' })
  }, [soru])
  return (
    <nav aria-label="Sorular" className="shrink-0 ks:-mt-[62px] ks:ml-[68px] ks:mb-1 pc:flex pc:w-[236px] pc:flex-col pc:gap-4 pc:self-start pc:rounded-[26px] pc:border-2 pc:border-[#dccff5] pc:bg-white pc:p-5 pc:shadow-[0_12px_28px_rgba(70,50,140,0.16)]">
      <h2 className="mk-display hidden text-[20px] pc:block">Sorular</h2>
      <div ref={serit} className="mk-serit relative flex gap-2 overflow-x-auto py-0.5 pc:grid pc:grid-cols-4 pc:overflow-visible">
        {cevaplar.map((c, i) => (
          <button
            key={i}
            onClick={() => git(i)}
            aria-current={i === soru ? 'step' : undefined}
            aria-label={`${i + 1}. soru, ${c === null ? 'boş' : 'cevaplandı'}`}
            className={`mk-display grid h-[44px] w-[44px] shrink-0 place-items-center rounded-[14px] border-2 text-[18px] ${c !== null ? 'border-[#6a33d0] bg-[#6a33d0] text-white' : 'border-[#cdbbf6] bg-white text-[#4a2fb0]'} ${i === soru ? 'outline outline-[3px] -outline-offset-[6px] outline-[#ffb020]' : ''}`}
          >
            {i + 1}
          </button>
        ))}
      </div>
      <div className="hidden flex-col gap-3 pc:flex">
        <p className="text-[15px] font-bold leading-snug text-[#4a4f7a]">Mor kutular cevapladığın sorulardır.</p>
        <PanelDugme onClick={bitir}>Testi Bitir</PanelDugme>
      </div>
    </nav>
  )
}

/** __sözcük__ → altı çizili */
const Cizgili = ({ t }: { t: string }) => <>{t.split(/__(.+?)__/).map((x, i) => (i % 2 ? <u key={i} className="decoration-[#6a33d0] decoration-[3px] underline-offset-[5px]">{x}</u> : x))}</>

const Okuma = ({ s }: { s: TaramaSorusu }) => s.q.passage ? (
  <article className="rounded-[18px] border-2 border-[#f0d9ae] bg-[#fffaf0] px-[clamp(14px,2vw,24px)] py-[clamp(10px,1.4vw,18px)]">
    <h3 className="mk-display text-[clamp(19px,2vw,25px)]">{s.q.passage.title}</h3>
    {s.q.passage.text.split('\n').map((p, i) => <p key={i} className="mt-1.5 text-[clamp(18px,1.8vw,22px)] font-semibold leading-relaxed">{p}</p>)}
  </article>
) : null

/** sayı dizisi dar telefonda tek satırda kalsın diye küçülür */
const Gorsel = ({ v }: { v: Visual }) => <div className={v.kind === 'sequence' ? 'max-[430px]:[zoom:0.84] max-[350px]:[zoom:0.66]' : ''}><VisualView v={v} /></div>

function Metin({ s, no }: { s: TaramaSorusu; no: number }) {
  const satir = s.q.prompt.split('\n'), asil = satir.pop()!
  return (
    <div className="min-w-0 flex-1">
      {satir.map((x, i) => <p key={i} className={`mb-1.5 text-[clamp(18px,2vw,26px)] font-semibold leading-snug ${/[▲■]|^\d+,/.test(x) && x.length < 34 ? 'mk-display !text-[clamp(23px,2.6vw,32px)]' : ''}`}><Cizgili t={x} /></p>)}
      <h2 className="text-[clamp(19px,2.1vw,28px)] font-extrabold leading-snug"><span className="sr-only">{no}. soru: </span><Cizgili t={asil} /></h2>
    </div>
  )
}

/** resimli: harf döneminde çocuk resmin adını kendisi bulur; ad ekranda yazmaz, yalnız ekran okuyucuda ve çözümde geçer */
function Soru({ s, no, secili, sec, resimli }: { resimli: boolean; s: TaramaSorusu; no: number; secili: Cevap; sec: (i: number) => void }) {
  const kisa = s.q.options.every((o) => o.label!.length <= 22 && !o.img && !o.visual && o.label!.split(' ').every((x) => x.length <= (resimli ? 5 : 7)))
  return (
    <div className="mx-auto flex max-w-[820px] flex-col gap-[clamp(14px,1.8vw,24px)]">
      <div className="flex items-start gap-3">
        <span className="mk-display grid h-[42px] w-[42px] shrink-0 place-items-center rounded-[14px] bg-[#eee6fd] text-[20px] text-[#4a2fb0]" aria-hidden>{no}</span>
        <Metin s={s} no={no} />
      </div>
      <Okuma s={s} />
      {s.q.visual && <Gorsel v={s.q.visual} />}
      <div role="radiogroup" aria-label="Şıklar" className={`grid gap-[clamp(8px,1vw,14px)] ${resimli ? (kisa || s.q.options.every((o) => o.img) ? 'grid-cols-1 min-[340px]:grid-cols-2 sm:grid-cols-3' : '') : kisa ? 'min-[380px]:grid-cols-2' : 'sm:grid-cols-2'}`}>
        {s.q.options.map((o, i) => {
          const on = secili === i
          return (
            <button key={i} role="radio" aria-checked={on} onClick={() => sec(i)} className={`flex min-h-[clamp(60px,5.2vw,74px)] items-center gap-3 rounded-[18px] border-2 px-3 py-2 text-left transition active:scale-[0.98] ${on ? 'border-[#6a33d0] bg-[#efe7ff]' : 'border-[#dccff5] bg-white hover:bg-[#faf7ff]'}`}>
              <span className={`mk-display grid h-[38px] w-[38px] shrink-0 place-items-center rounded-full border-2 text-[18px] ${on ? 'border-[#6a33d0] bg-[#6a33d0] text-white' : 'border-[#cdbbf6] text-[#4a2fb0]'}`}>{HARF[i]}</span>
              {o.img && <Obj name={o.img} size={resimli ? 84 : 58} shadow={false} />}
              <span className={resimli && o.img ? 'sr-only' : `min-w-0 font-bold leading-tight [overflow-wrap:break-word] ${resimli ? 'text-[clamp(26px,2.8vw,36px)]' : 'text-[clamp(18px,1.9vw,25px)]'}`}>{!o.img && o.visual && <span className="mb-1.5 flex justify-start"><VisualView v={o.visual} size="sm" /></span>}<Cizgili t={o.label!} /></span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

/* ================================ SONUÇ ================================ */
const DURUM = {
  tamam: { ad: 'Tamam', renk: '#2f7d14', zemin: '#e9f7e1', cubuk: '#56b02f' },
  'az-kaldi': { ad: 'Az kaldı', renk: '#96500a', zemin: '#fff2dc', cubuk: '#f59e1b' },
  tekrar: { ad: 'Tekrar et', renk: '#b3261e', zemin: '#fdeaea', cubuk: '#e5534b' },
}

function Sonuc({ yol, ada, no, birim, sorular, cevaplar, bastan, kayit, kutuya }: { yol: TestYolu; ada: TestAdasi; no: number; birim: UniteTestleri; sorular: TaramaSorusu[]; cevaplar: Cevap[]; bastan: () => void; kayit: TaramaKaydi; kutuya: number }) {
  const n = sorular.length, oran = kayit.dogru / n
  const [hepsi, setHepsi] = useState(false)
  const konular = useMemo(() => konuSirasi(kayit), [kayit])
  const eksik = konular.filter(([, x]) => konuDurumu(x) !== 'tamam')
  const liste = sorular.map((s, i) => ({ s, i, d: durumu(s, cevaplar[i]) })).filter((x) => hepsi || x.d !== 'dogru')
  const sayi = (ad: string, k: number, renk: string, zemin: string) => (
    <div className="flex-1 rounded-[18px] px-2 py-2.5 text-center" style={{ background: zemin, color: renk }}>
      <p className="mk-display text-[clamp(28px,3.4vw,42px)] leading-none">{k}</p><p className="text-[16px] font-extrabold">{ad}</p>
    </div>
  )
  return (
    <div className="absolute inset-0 overflow-y-auto p-[clamp(10px,1.6vw,22px)]" data-sonuc>
      <div className="mx-auto flex max-w-[1080px] flex-col gap-[clamp(12px,1.6vw,20px)] pb-10">
        <header className="flex items-center gap-3">
          <BackButton />
          <h1 className={`${KART} mk-display min-w-0 flex-1 !rounded-[22px] px-4 py-3 text-[clamp(18px,2.2vw,26px)] leading-tight`}>{no}. Test sonucun</h1>
        </header>

        <div className="grid gap-[clamp(12px,1.6vw,20px)] pc:grid-cols-2">
          <section className={`${KART} flex flex-col gap-3 p-[clamp(14px,2vw,26px)]`} aria-label="Sonuç">
            <div className="flex items-center justify-between gap-3">
              <h2 className="mk-display text-[clamp(20px,2.3vw,28px)] leading-tight">{oran >= 0.9 ? 'Harika, üniteyi biliyorsun!' : oran >= 0.7 ? 'Çok iyi, az eksiğin var.' : oran >= 0.4 ? 'İyi başlangıç. Eksiklerini kapatalım.' : 'Bu üniteye birlikte dönelim.'}</h2>
              <Yildizlar n={yildiz(kayit.dogru, n)} size={30} />
            </div>
            <div className="flex gap-2.5">
              {sayi('Doğru', kayit.dogru, '#2f7d14', '#e9f7e1')}{sayi('Yanlış', kayit.yanlis, '#b3261e', '#fdeaea')}{sayi('Boş', kayit.bos, '#4a4f7a', '#eef0f7')}
            </div>
            {kutuya > 0 && <p className="rounded-[16px] bg-[#eee6fd] px-4 py-2.5 text-[17px] font-bold leading-snug">Yanlış yaptığın {kutuya} soru Soru Kutusu’na eklendi. Benzerlerini orada çözebilirsin.</p>}
            {eksik.length > 0 && <p className="text-[16px] font-bold leading-snug text-[#4a4f7a]">Eksik konuların gelecek çalışma planına da eklenir.</p>}
            <div className="mt-auto grid gap-2.5 min-[420px]:grid-cols-2">
              <button className={IKINCI} onClick={() => { sfx('tap'); bastan() }}>Yeniden çöz</button>
              {no < testSayisi(yol.id, ada.id)
                ? <button className={ANA} style={{ background: MOR }} onClick={() => { const g = useGame.getState(); g.back(); void taramaAc(yol.id, ada.id, no + 1) }}>{no + 1}. Test <Ok /></button>
                : <button className={ANA} style={{ background: MOR }} onClick={() => { sfx('tap'); useGame.getState().back() }}>Üniteye dön</button>}
            </div>
          </section>

          <section className={`${KART} p-[clamp(14px,2vw,26px)]`} aria-label="Konulara göre">
            <h2 className="mk-display mb-2 text-[clamp(20px,2.3vw,26px)]">Konu konu durumun</h2>
            <ul className="flex flex-col gap-2">
              {konular.map(([k, x]) => {
                const d = DURUM[konuDurumu(x)], konu = birim.konular[k]
                return (
                  <li key={k} className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-[16px] px-3 py-2" style={{ background: d.zemin }}>
                    <span className="min-w-0 flex-1 text-[17px] font-bold leading-tight">{konu.ad}</span>
                    <span className="shrink-0 text-[16px] font-extrabold tabular-nums" style={{ color: d.renk }}>{x[0]}/{x[1]} · {d.ad}</span>
                    {konuDurumu(x) !== 'tamam' && <button onClick={() => void etkinlikAc(etkinlikKimligi(yol, ada.id, konu.etk))} aria-label={`${konu.ad} konusunu çalış`} className="mk-display min-h-[44px] shrink-0 rounded-full border-2 bg-white px-4 text-[16px]" style={{ borderColor: d.cubuk, color: d.renk }}>Çalış</button>}
                  </li>
                )
              })}
            </ul>
          </section>
        </div>

        <section aria-label="Çözümler" className={`${KART} p-[clamp(14px,2vw,26px)]`}>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="mk-display text-[clamp(20px,2.3vw,26px)]">{hepsi ? 'Bütün çözümler' : liste.length ? 'Yanlış ve boş soruların çözümü' : 'Bütün cevapların doğru!'}</h2>
            {kayit.dogru > 0 && <button className={`${IKINCI} !min-h-[44px] !text-[16px]`} aria-pressed={hepsi} onClick={() => { sfx('tap'); setHepsi((h) => !h) }}>{hepsi ? 'Doğruları gizle' : 'Doğruları da göster'}</button>}
          </div>
          <ol className="flex flex-col gap-4">
            {liste.map(({ s, i, d }) => (
              <li key={i} className="flex flex-col gap-3 rounded-[20px] border-2 border-[#eee6fd] p-[clamp(12px,1.5vw,20px)]">
                <div className="flex items-start gap-3">
                  <span className="mk-display grid h-[38px] w-[38px] shrink-0 place-items-center rounded-[12px] bg-[#eee6fd] text-[18px] text-[#4a2fb0]" aria-hidden>{i + 1}</span>
                  <Metin s={s} no={i + 1} />
                </div>
                <Okuma s={s} />
                {s.q.visual && <Gorsel v={s.q.visual} />}
                <p className="text-[17px] font-bold leading-snug">
                  {d === 'bos' ? <span className="text-[#4a4f7a]">Boş bıraktın. </span> : d === 'yanlis' ? <span className="text-[#b3261e]">Senin cevabın: {HARF[cevaplar[i]!]}) {s.q.options[cevaplar[i]!].label}. </span> : null}
                  <span className="text-[#2f7d14]">Doğru cevap: {HARF[s.q.answer]}) {s.q.options[s.q.answer].label}</span>
                </p>
                <p className="rounded-[14px] bg-[#faf7ff] px-4 py-2.5 text-[17px] font-semibold leading-snug">{s.q.explain}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  )
}
