/**
 * SORU KUTUSU ekranı — bekleyen sorular (derse göre süzülür) ve test.
 * Testte her sorunun sayısı/kelimesi değişmiş benzeri gelir; iki kez doğru yapılan soru kutudan çıkar.
 */
import { useSureBekle } from '../state/sureKilidi'
import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { sfx } from '../audio/sfx'
import { PaketEtiketi } from '../components/PaketUyarisi'
import { BackButton } from '../components/ui/Controls'
import { Obj } from '../components/ui/Obj'
import { gameById } from '../content/games'
import { SUBJECTS } from '../content/subjects'
import type { GameMeta, SubjectId } from '../content/types'
import { GameShell } from '../games/GameShell'
import { SoruGorunumu } from '../games/quiz/QuizGame'
import type { Question } from '../games/quiz/types'
import { useRoundEngine } from '../games/useRoundEngine'
import type { Rng } from '../learning/rng'
import { kutuTestiAc, useKilit } from '../odeme/erisim'
import { useGame } from '../state/store'
import { benzeri } from './benzer'
import { Isilti, KUTU, KutuResmi, KutuZemin } from './KutuZemin'
import { imza, OGRENME_ESIGI, testListesi, TEST_SORUSU, type KutuKaydi } from './kural'

const dersi = (k: KutuKaydi) => gameById(k.gameId)?.subject
/** bu sınıfın (ve seçilen dersin) soruları; artık bulunmayan etkinliğin sorusu gösterilmez */
const sec = (kutu: KutuKaydi[], sinif: number | null, ders?: SubjectId) => kutu.filter((k) => k.grade === sinif && dersi(k) && (!ders || dersi(k) === ders))

export function SoruKutusuScreen({ test, ders }: { test?: boolean; ders?: SubjectId }) {
  const [tur, setTur] = useState(0)
  return test ? <Test key={tur} ders={ders} tekrar={() => setTur((t) => t + 1)} /> : <Liste />
}

/* ================================ LİSTE ================================ */
function Liste() {
  const kutu = useGame((s) => s.soruKutusu)
  const sinif = useGame((s) => s.grade)
  const ogrenilen = useGame((s) => s.kutuOgrenilen)
  const { yeter } = useKilit()
  const [ders, setDers] = useState<SubjectId>()
  const hepsi = useMemo(() => sec(kutu, sinif), [kutu, sinif])
  const dersler = SUBJECTS.filter((s) => hepsi.some((k) => dersi(k) === s.id))
  const secili = dersler.some((s) => s.id === ders) ? ders : undefined
  const liste = secili ? sec(hepsi, sinif, secili) : hepsi
  const kart = 'rounded-[26px] border-2 border-[#e1dbf2] bg-[#fcfcff] shadow-[0_8px_20px_rgba(107,60,200,0.08)]'

  return (
    <KutuZemin>
      <div className="absolute inset-0 overflow-y-auto" style={{ color: KUTU.ink }}>
        <div className="mx-auto flex w-full max-w-[1420px] flex-col gap-[clamp(12px,1.7vw,24px)] px-[clamp(14px,4vw,56px)] pb-[clamp(90px,9vw,130px)] pt-[clamp(10px,1.2vw,18px)]">
          <header className="ks:flex ks:items-center ks:gap-3">
            <div className="flex items-center gap-[clamp(10px,1.6vw,26px)]">
              <BackButton />
              <span className="mk-display relative text-[clamp(25px,2.8vw,46px)] leading-none ks:hidden" role="img" aria-label="MentaDers">
                Menta<span className="text-[#8a55ea]">Ders</span>
                <Isilti className="-right-[0.75em] -top-[0.45em] w-[0.75em]" />
              </span>
            </div>
            <div className="mt-[clamp(8px,1vw,16px)] flex items-center gap-[clamp(10px,1.5vw,26px)] pr-[clamp(106px,31vw,130px)] sm:pl-[1.5vw] sm:pr-[clamp(112px,17vw,300px)] ks:mt-0 ks:min-w-0 ks:flex-1 ks:pl-0">
              <KutuResmi ad="kup" className="w-[clamp(44px,5.4vw,92px)] shrink-0" />
              <div className="min-w-0">
                <h1 className="mk-display relative inline-block whitespace-nowrap text-[clamp(24px,3.4vw,56px)] leading-none">
                  Soru Kutusu
                  <Isilti className="-right-[0.9em] -top-[0.55em] hidden w-[0.75em] sm:block" />
                </h1>
                <p className="mt-1 text-[clamp(13px,1.6vw,25px)] font-semibold leading-snug" style={{ color: KUTU.soft }}>Yanlışların burada öğrenmeye dönüşür.</p>
              </div>
            </div>
          </header>

          <section className="relative flex flex-col items-center gap-[clamp(12px,2vw,28px)] rounded-[clamp(26px,2.8vw,42px)] border-2 px-[clamp(14px,3.2vw,52px)] py-[clamp(14px,1.6vw,24px)] shadow-[0_12px_28px_rgba(107,60,200,0.12)] min-[560px]:flex-row" style={{ background: KUTU.panel, borderColor: KUTU.kenar }}>
            {/* tilki panelin üst kenarına yaslanır */}
            <span className="pointer-events-none absolute bottom-full right-[clamp(10px,4vw,64px)] w-[clamp(80px,27vw,116px)] translate-y-[13%] sm:w-[clamp(106px,14vw,226px)] ks:w-[86px]">
              <KutuResmi ad="tilki" className="w-full" />
              <Isilti className="-left-[14%] top-[24%] w-[17%] -scale-x-100 max-[389px]:hidden" />
            </span>
            <div className="flex w-full items-center gap-[clamp(14px,2.4vw,36px)] min-[560px]:flex-1">
              <span className="relative shrink-0">
                <KutuResmi ad="kutu" className="w-[clamp(76px,8.2vw,134px)] drop-shadow-[0_8px_6px_rgba(107,60,200,0.18)]" />
                <Isilti className="-right-[16%] -top-[6%] w-[24%]" />
              </span>
              <div className="border-[#cfc3f5] sm:border-l-2 sm:pl-[clamp(14px,2vw,34px)]">
                <p className="mk-display text-[clamp(21px,2.6vw,45px)] leading-tight" style={{ color: KUTU.baslik }}>{liste.length ? `${liste.length} soru seni bekliyor!` : 'Kutun boş!'}</p>
                <p className="text-[clamp(14px,1.6vw,26px)] font-semibold leading-snug" style={{ color: '#665b94' }}>{ogrenilen ? `Şimdiye kadar ${ogrenilen} soruyu öğrendin!` : `Benzerini ${OGRENME_ESIGI} kez doğru çöz, soru kutudan çıksın.`}</p>
              </div>
            </div>
            {liste.length > 0 && (
              <button onClick={() => void kutuTestiAc(secili)} className="mk-display flex min-h-[clamp(62px,5.6vw,84px)] w-full shrink-0 flex-col items-center justify-center gap-1 rounded-full px-[clamp(24px,3.2vw,56px)] py-2 text-[clamp(20px,2.1vw,35px)] leading-tight text-white shadow-[0_12px_24px_rgba(107,60,200,0.32)] transition active:scale-95 min-[560px]:w-auto" style={{ background: KUTU.mor }}>
                <span className="flex items-center gap-3">
                  <svg viewBox="0 0 24 24" className="w-[1em]" aria-hidden><path d="M6 4.5v15L20 12Z" fill="#fff" stroke="#fff" strokeWidth="3" strokeLinejoin="round" /></svg>
                  Testi Başlat
                </span>
                {!yeter('plus') && <PaketEtiketi />}
              </button>
            )}
          </section>

          {dersler.length > 1 && (
            <div className="mk-serit -mx-[clamp(14px,4vw,56px)] flex gap-[clamp(8px,1vw,16px)] overflow-x-auto px-[clamp(14px,4vw,56px)] pb-3 -mb-3 min-[600px]:flex-wrap ks:flex-nowrap" role="group" aria-label="Ders seç">
              {[undefined, ...dersler].map((s) => {
                const aktif = s?.id === secili
                return (
                  <button key={s?.id ?? 'hepsi'} aria-pressed={aktif} onClick={() => { sfx('tap'); setDers(s?.id) }} className="mk-display flex min-h-[clamp(46px,4vw,58px)] shrink-0 items-center whitespace-nowrap gap-2.5 rounded-full border-2 px-[clamp(14px,1.8vw,30px)] text-[clamp(15px,1.4vw,22px)] shadow-[0_6px_14px_rgba(107,60,200,0.08)]" style={aktif ? { background: KUTU.mor, borderColor: '#7a3dca', color: '#fff' } : { background: '#fcfcff', borderColor: '#e1dbf2' }}>
                    <svg viewBox="0 0 24 24" className="w-[1.4em]" fill="none" stroke={aktif ? '#fff' : '#7d68b8'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={CIZGI[s?.id ?? 'hepsi']} /></svg>
                    {s?.short ?? 'Hepsi'} ({s ? sec(hepsi, sinif, s.id).length : hepsi.length})
                  </button>
                )
              })}
            </div>
          )}

          {liste.length === 0 ? (
            <section className={`${kart} flex flex-col items-center gap-2 p-6 text-center`}>
              <KutuResmi ad="kup" className="w-[110px]" />
              <p className="mk-display text-[clamp(19px,2.2vw,28px)]">Burada bekleyen soru yok.</p>
              <p className="max-w-[460px] text-[17px] font-bold" style={{ color: '#665b94' }}>Bir etkinlikte yanlış yaptığın soru buraya gelir. Sonra sayısı ya da kelimesi değişmiş benzerlerini çözersin.</p>
            </section>
          ) : (
            <ul className="grid grid-cols-1 gap-x-[clamp(12px,2vw,30px)] gap-y-[clamp(10px,1vw,15px)] sm:grid-cols-2" aria-label="Bekleyen sorular">
              <AnimatePresence initial={false}>
                {liste.map((k) => <Satir key={k.id} k={k} kart={kart} />)}
              </AnimatePresence>
            </ul>
          )}
        </div>
      </div>
    </KutuZemin>
  )
}

/** ders düğmelerindeki çizgi simgeler (24×24) */
const CIZGI: Record<SubjectId | 'hepsi', string> = {
  hepsi: 'M4 4h6v6H4ZM14 4h6v6h-6ZM4 14h6v6H4ZM14 14h6v6h-6Z',
  turkce: 'M12 6.5C9.5 4.5 6 4.5 2.5 5v13.5c3.5-.5 7-.5 9.5 1.5 2.5-2 6-2 9.5-1.500V5C18 4.5 14.5 4.5 12 6.500ZM12 6.500V20',
  matematik: 'M4 3h16v18H4ZM8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16.500h.01M12 16.500h.01M16 16.500h.01',
  fen: 'M9 3h6M10 3v6L4.5 18.500A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.500L14 9V3M7.5 14.500h9',
  hayat: 'M3 11.5 12 4l9 7.500M5.5 10v10h13V10M10 20v-5.500h4V20',
  tarih: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM3 12h18M12 3c5 5.5 5 12.5 0 18M12 3c-5 5.5-5 12.5 0 18',
}

/** listede görünen yazı: işlem satır sonunda bölünmez; hece treninde cevap gösterilmez */
const soruYazisi = (q: Question) => {
  if (q.type === 'order' && q.style === 'train') return 'Heceleri doğru sıraya diz'
  return 'visual' in q && q.visual?.kind === 'equation' && !q.prompt.includes(q.visual.text) ? `${q.prompt} ${q.visual.text.replaceAll(' ', '\u00a0')}` : q.prompt
}

function Satir({ k, kart }: { k: KutuKaydi; kart: string }) {
  const m = gameById(k.gameId)!
  const s = SUBJECTS.find((x) => x.id === m.subject)!
  return (
    <motion.li layout exit={{ opacity: 0, scale: 0.9 }} className={`${kart} flex min-w-0 items-center gap-[clamp(12px,1.4vw,22px)] p-[clamp(10px,1vw,14px)]`}>
      <span className="grid h-[clamp(56px,5vw,74px)] w-[clamp(56px,6vw,90px)] shrink-0 place-items-center rounded-[20px]" style={{ background: s.pastel }}><Obj name={m.icon} size="56%" shadow={false} /></span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[clamp(13px,1.2vw,19px)] font-bold" style={{ color: s.accentDark }}>{s.short} · {m.title}</p>
        <p className="mk-display line-clamp-2 text-[clamp(17px,1.5vw,24px)] leading-snug">{soruYazisi(k.q)}</p>
      </div>
      <span className="flex shrink-0 gap-1" role="img" aria-label={`${OGRENME_ESIGI} doğrudan ${k.dogru} tanesi tamam`}>
        {Array.from({ length: OGRENME_ESIGI }, (_, i) => (
          <span key={i} className="grid h-[clamp(26px,2.4vw,38px)] w-[clamp(26px,2.4vw,38px)] place-items-center rounded-full border-[3px] text-[clamp(14px,1.3vw,21px)] font-black leading-none text-white" style={i < k.dogru ? { background: '#4fa804', borderColor: '#4fa804' } : { background: '#fcfcff', borderColor: '#cdc5e6' }}>{i < k.dogru ? '✓' : ''}</span>
        ))}
      </span>
    </motion.li>
  )
}

/* ================================ TEST ================================ */
interface TestSorusu {
  id: string
  skill: string
  q: Question
}
const META: GameMeta = { id: 'soru-kutusu', subject: 'matematik', title: 'Soru Kutusu', blurb: '', icon: 'package', grades: [1, 2, 3, 4], skill: 'soru-kutusu', meb: {}, theme: '', available: true, tint: '#e6dcff', mechanic: 'choice', backdrop: 'meadow' }

function Test({ ders, tekrar }: { ders?: SubjectId; tekrar: () => void }) {
  const [liste] = useState(() => { const s = useGame.getState(); return testListesi(sec(s.soruKutusu, s.grade, ders)) })
  const back = useGame((s) => s.back)
  // "Tekrar Oyna"da kutu boşaldıysa listeye dönülür
  useEffect(() => { if (!liste.length) back() }, [liste, back])
  return liste.length ? <TestTuru liste={liste} tekrar={tekrar} /> : null
}

function TestTuru({ liste, tekrar }: { liste: KutuKaydi[]; tekrar: () => void }) {
  const [ogrendi, setOgrendi] = useState(false)
  const make = useCallback((rng: Rng, _g: unknown, _l: unknown, h: TestSorusu[]): TestSorusu => {
    const eski = liste[h.length]
    const k = useGame.getState().soruKutusu.find((x) => x.id === eski.id) ?? eski // sayaç testte değişmiş olabilir
    return { id: k.id, skill: gameById(k.gameId)!.skill, q: benzeri(k, rng, new Set(h.map((x) => imza(x.q)))).q }
  }, [liste])
  const beceri = useCallback((s: TestSorusu) => s.skill, [])
  const onSoru = useCallback((s: TestSorusu, dogru: boolean) => setOgrendi(useGame.getState().kutuCevap(s.id, dogru)), [])
  const eng = useRoundEngine<TestSorusu>({ gameId: META.id, skill: META.skill, total: liste.length, make, beceri, onSoru })
  useSureBekle(!eng.result)
  const kutlandi = useRef(-1)
  const mesaj = eng.feedback === 'correct' && ogrendi ? 'Bunu öğrendin! Soru kutudan çıktı.' : eng.message
  useEffect(() => {
    if (eng.feedback === 'correct' && ogrendi && kutlandi.current !== eng.index) { kutlandi.current = eng.index; sfx('coin') }
  }, [eng.feedback, eng.index, ogrendi])
  return (
    <GameShell
      meta={META}
      backdrop={META.backdrop}
      zemin={<KutuZemin />}
      index={eng.index}
      total={eng.total}
      hearts={eng.hearts}
      feedback={eng.feedback}
      message={mesaj}
      result={eng.result}
      onContinueReveal={eng.continueAfterReveal}
      onReplay={tekrar}
      intro={{ text: `Yanlış yaptığın soruların benzerleri geliyor. Doğru çözdükçe sorular kutudan çıkar! ${liste.length < TEST_SORUSU ? '' : `Bu testte ${TEST_SORUSU} soru var.`}`.trim(), demo: <KutuResmi ad="kutu" className="w-[140px]" /> }}
    >
      <div key={eng.index} className="absolute inset-x-0 bottom-[56px] top-[86px] z-10 ks:!top-[70px] overflow-y-auto overflow-x-hidden pb-2 sm:top-[96px]">
        <SoruGorunumu q={eng.question.q} feedback={eng.feedback} answer={eng.answer} />
      </div>
    </GameShell>
  )
}
