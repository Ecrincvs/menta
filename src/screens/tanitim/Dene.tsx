/**
 * DENE — tanıtım sayfasındaki pencerenin içi (`/?dene=kosu`, `yuzme`, `turkce`): uygulamanın GERÇEK Kaşif Koşusu oyunu,
 * “Suda Yüzenler ve Batanlar” deneyi ve ders şeridindeki örnek sorular (Türkçe: 1. sınıf okuma metni, Matematik, Fen, Hayat Bilgisi: 3. sınıf eşleştirme), üye olmadan. Ayrı pencere (iframe) olduğu için oyunlar kendi ekran ölçülerini görür.
 * Misafir oturumudur: hiçbir ilerleme kaydedilmez. Bitince ya da çıkılınca tanıtım sayfasına haber verilir (DeneCerceve.tsx).
 */
import { MotionConfig } from 'framer-motion'
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { sfx } from '../../audio/sfx'
import { stopSpeaking } from '../../audio/speech'
import type { GameMeta } from '../../content/types'
import { GameShell } from '../../games/GameShell'
import { SoruGorunumu } from '../../games/quiz/QuizGame'
import { VisualView } from '../../games/quiz/Visuals'
import { KosuView } from '../../games/quiz/KosuView'
import { OYUN, RENKLER } from '../../games/quiz/oyunParca'
import type { ChoiceQ, MatchQ, Option, Question } from '../../games/quiz/types'
import type { Feedback } from '../../games/useRoundEngine'
import { deneyKaydi } from '../../lab/experimentsData'
import { DeneyScreen } from '../../lab/DeneyScreen'
import { FEN } from './ornekFen'
import { HAYAT } from './ornekHayat'
import { misafirBasla, useGame, type Screen } from '../../state/store'
import { Obj } from '../../components/ui/Obj'

/** açılabilen denemeler (main.tsx adresi buna göre denetler) */
export type DeneAdi = 'kosu' | 'yuzme' | 'turkce' | 'matematik' | 'fen' | 'hayat'
export type DeneHaber = { mentaDene: 'hazir' | 'bitti' | 'cik'; /** hangi deneme: üst sayfa göndereni bundan tanır (DeneCerceve.tsx) */ ne: string | null }
const haber = (mentaDene: DeneHaber['mentaDene']) => window.parent.postMessage({ mentaDene, ne: new URLSearchParams(location.search).get('dene') } satisfies DeneHaber, location.origin)

const soru = (prompt: string, sik: string[], answer: number, explain: string): ChoiceQ => ({ type: 'choice', layout: 'kosu', prompt, spoken: prompt, options: sik.map((label) => ({ label })), answer, explain }) as ChoiceQ
const SORULAR = [
  // 3–4. sınıf düzeyi (proje sahibi 2026-12-27: sorular çok kolay olmasın); koşarken okunacak kadar kısa
  soru('Hangi sözcük eş seslidir?', ['kalem', 'yüz', 'masa'], 1, '“Yüz” hem 100 sayısı hem de çehre demektir. Doğru cevap yüz.'),
  soru('3 kutuda 24’er kalem var. 12’si dağıtılırsa kaç kalem kalır?', ['50', '60', '72'], 1, '3 × 24 = 72, 72 − 12 = 60. Doğru cevap 60.'),
  soru('Dünya, Güneş’in çevresini ne kadar sürede dolanır?', ['1 günde', '1 ayda', '1 yılda'], 2, 'Dünya, Güneş’in çevresini 1 yılda dolanır. Kendi çevresinde ise 1 günde döner.'),
  soru('14.45’te başlayan 40 dakikalık ders ne zaman biter?', ['15.15', '15.25', '15.35'], 1, '14.45’ten 15.00’e 15 dakika var, 25 dakika daha eklenir: 15.25.'),
]
const META = { id: 'dene-kosu', title: 'Kaşif Koşusu', icon: 'running', backdrop: 'forest' } as unknown as GameMeta

/** 1. sınıf okuma metni: uygulamadaki “Rüzgârlı Gün” (trYolu1.ts) ve soruları; hoparlöre basınca hazır ses kaydı okur */
const METIN = { title: 'Rüzgârlı Gün', img: 'kite', text: 'Rüzgârlı bir gündü. Ayşe ile kardeşi tepeye çıktı. Kırmızı uçurtmalarını rüzgâra bıraktılar. Uçurtma kuşlar gibi yükseldi. İkisi de sevinçle el salladı.' }
const metinSorusu = (prompt: string, options: Option[], answer: number, hint: string, explain: string) => ({ type: 'choice', layout: 'wide', passage: METIN, prompt, spoken: prompt, options, answer, hint, explain }) as ChoiceQ
const TURKCE = [
  metinSorusu('Ayşe ile kardeşi nereye çıktı?', [{ label: 'Okula', img: 'school' }, { label: 'Tepeye', img: 'mountain' }, { label: 'Denize', img: 'wave' }], 1, 'İkinci cümleyi bir daha oku.', 'Metinde yazıyor: Ayşe ile kardeşi tepeye çıktı.'),
  metinSorusu('Uçurtma neler gibi yükseldi?', [{ label: 'Kuşlar gibi' }, { label: 'Balıklar gibi' }, { label: 'Taşlar gibi' }], 0, '“Yükseldi” sözcüğünü metinde bul.', 'Metinde yazıyor: Uçurtma kuşlar gibi yükseldi.'),
  metinSorusu('Metnin konusu ne?', [{ label: 'Ders çalışmak' }, { label: 'Denizde yüzmek' }, { label: 'Uçurtma uçurmak' }], 2, 'Ayşe ile kardeşi tepede ne yaptı?', 'Metin, uçurtma uçuran iki kardeşi anlatıyor.'),
]

/** 3. sınıf eşleştirmeleri: uygulamadaki “Kesir Okuma” (MAT.3.1.11) ve “Eşitlik” (matYolu3.ts) etkinliklerinden */
const kesir = (n: number, d: number, okunus: string) => ({ left: { visual: { kind: 'fraction', n, d, shape: 'pie' } }, right: { label: okunus } }) as MatchQ['pairs'][number]
const esit = (sol: string, sag: string) => ({ left: { label: sol }, right: { label: sag } })
const MATEMATIK: MatchQ[] = [
  { type: 'match', prompt: 'Boyalı kesri okunuşuyla eşleştir.', hint: 'Önce bütün kaç eş parça, sonra kaçı boyalı, say.', explain: 'Önce paydayı, sonra payı okuruz: 4 eş parçanın 3’ü boyalıysa “dörtte üç”.', pairs: [kesir(3, 4, 'Dörtte üç'), kesir(1, 3, 'Üçte bir'), kesir(5, 8, 'Sekizde beş'), kesir(2, 5, 'Beşte iki')] },
  { type: 'match', prompt: 'Sonucu eşit olan işlemleri eşleştir.', hint: 'Önce soldaki işlemin sonucunu bul.', explain: '6 × 4 = 24 ve 72 ÷ 3 = 24. Sonuçları aynı olan işlemler eşittir.', pairs: [esit('6 × 4', '72 ÷ 3'), esit('96 − 36', '12 × 5'), esit('28 × 2', '25 + 31'), esit('64 ÷ 4', '34 − 18')] },
]

/** misafir turu: can, yanlış, açıklama ve sıradaki soru; hiçbir şey kaydedilmez */
function useTur<Q extends Question>(sorular: Q[], ovgu: string, yanlisYazi: string) {
  const [no, setNo] = useState(0)
  const [can, setCan] = useState(3)
  const [yanlis, setYanlis] = useState<number[]>([])
  const [feedback, setFeedback] = useState<Feedback>(null)
  const [mesaj, setMesaj] = useState<string | null>(null)
  const mesgul = useRef(false)
  const q = sorular[no]
  const ilerle = useCallback(() => {
    if (no === sorular.length - 1) { stopSpeaking(); return haber('bitti') }
    mesgul.current = false
    setNo(no + 1); setYanlis([]); setFeedback(null); setMesaj(null)
  }, [no, sorular])
  const dogru = () => {
    if (mesgul.current) return
    mesgul.current = true
    sfx('correct'); setTimeout(() => sfx('star'), 250)
    setFeedback('correct'); setMesaj(ovgu)
    setTimeout(ilerle, 1700)
  }
  const hata = (i: number) => {
    if (mesgul.current) return
    sfx('wrong')
    setYanlis((y) => [...y, i]); setCan((c) => Math.max(0, c - 1))
    if (yanlis.length) {
      mesgul.current = true
      setFeedback('reveal')
      return setMesaj(q.explain)
    }
    setFeedback('wrong'); setMesaj(q.hint ?? yanlisYazi)
    setTimeout(() => setFeedback((f) => (f === 'wrong' ? null : f)), 900)
  }
  return { no, can, yanlis, feedback, mesaj, q, ilerle, dogru, hata, kabuk: { index: no, total: sorular.length, hearts: can, feedback, message: mesaj, result: null, onContinueReveal: ilerle, onReplay: () => {} } }
}
const ALAN = 'mk-oyun-alani absolute inset-x-0 bottom-[56px] top-[86px] z-10 overflow-y-auto overflow-x-hidden pb-2 sm:top-[96px]'

function Kosu() {
  const { no, yanlis, feedback, q, dogru, hata, kabuk } = useTur(SORULAR, 'Harika, doğru kapıdan geçtin!', 'Bu kapı değil, başka şeride geç!')
  const cozuldu = feedback === 'correct' || feedback === 'reveal'
  return (
    <GameShell meta={META} backdrop="forest" tema="kosu" genisAlan {...kabuk}
      intro={{ text: 'Doğru cevabın şeridine geç, kapının içinden koş!', demo: <img src="/assets/art/oyun/kosu-kasif.webp" alt="" draggable={false} className="h-[clamp(90px,24vh,170px)] w-auto" /> }}>
      <div key={no} className={ALAN}>
        <KosuView q={q} state={(i) => (yanlis.includes(i) ? 'wrong' : cozuldu && i === q.answer ? 'win' : 'idle')} pick={(i) => (i === q.answer ? dogru() : hata(i))} feedback={feedback} ilkSure={10} yonergesiz />
      </div>
    </GameShell>
  )
}

/** ders şeridindeki örnek: uygulamadaki açık kitap görünümü */
const TURKCE_META = { id: 'okuma-hikayesi-1', title: 'Okuma Hikâyesi', icon: 'openbook', backdrop: 'forest' } as unknown as GameMeta
function Turkce() {
  const { no, feedback, q, dogru, hata, kabuk } = useTur(TURKCE, 'Harika, metni iyi okudun!', 'Metni bir daha oku.')
  return (
    <GameShell meta={TURKCE_META} backdrop="forest" {...kabuk} intro={{ text: 'Metni okurken kim, ne, nerede sorularını düşünürüz.', demo: <Obj name="kite" size={150} /> }}>
      <div key={no} className={ALAN}><SoruGorunumu q={q} feedback={feedback} answer={(ok) => (ok ? dogru() : hata(-1))} /></div>
    </GameShell>
  )
}

const ESLE_META = { id: 'dene-esle', title: 'Eşini Bul', icon: 'puzzle', backdrop: 'forest' } as unknown as GameMeta
const ESLE: Partial<Record<DeneAdi, { sorular: MatchQ[]; resim: ReactNode }>> = {
  matematik: { sorular: MATEMATIK, resim: <VisualView v={{ kind: 'fraction', n: 3, d: 4, shape: 'pie' }} size="sm" /> },
  fen: { sorular: FEN, resim: <Obj name="microscope" size={130} /> },
  hayat: { sorular: HAYAT, resim: <Obj name="puzzle" size={130} /> },
}
function Esle({ sorular, resim }: { sorular: MatchQ[]; resim: ReactNode }) {
  const { no, feedback, q, dogru, hata, kabuk } = useTur(sorular, 'Harika, hepsini eşleştirdin!', 'Bir daha bak, eşini bul.')
  return (
    <GameShell meta={ESLE_META} backdrop="forest" {...kabuk} intro={{ text: 'Önce soldan birini seç, sonra sağda eşine dokun.', demo: resim }}>
      <div key={no} className={ALAN}><SoruGorunumu q={q} feedback={feedback} answer={(ok) => (ok ? dogru() : hata(-1))} /></div>
    </GameShell>
  )
}

/** her denemenin açılış hâli: sınıf ve ekran (ekran sesin nerede çalacağını da belirler) */
const ACILIS: Record<DeneAdi, { grade: 1 | 2 | 3; screen: Screen }> = {
  kosu: { grade: 2, screen: { name: 'game', gameId: META.id } },
  yuzme: { grade: 1, screen: { name: 'deney', id: 'yuzme' } },
  turkce: { grade: 1, screen: { name: 'game', gameId: TURKCE_META.id } },
  matematik: { grade: 3, screen: { name: 'game', gameId: ESLE_META.id } },
  fen: { grade: 3, screen: { name: 'game', gameId: ESLE_META.id } },
  hayat: { grade: 3, screen: { name: 'game', gameId: ESLE_META.id } },
}

export function Dene({ ne }: { ne: DeneAdi }) {
  const calm = useGame((s) => s.settings.calm)
  useState(() => {
    misafirBasla()
    // sayfayı gezen kişiye kendiliğinden sesli okuma yapılmaz; oyun sesleri açıktır
    // letterIdx -1: hiç harf öğrenilmemiş sayılır (deney sonunda harf rozetleri çıkmasın)
    useGame.setState((s) => ({ letterIdx: -1, ...ACILIS[ne], settings: { ...s.settings, voice: false } }))
  })
  useEffect(() => {
    // koşuda yolun ve kapıların resimleri gelmeden pencere açılmaz (yoksa ilk saniyelerde düz yeşil zemin görünür); ağ yavaşsa en çok 5 sn beklenir
    const dik = innerWidth / innerHeight < 1
    const resimler = ne === 'kosu' ? [`kosu-sahne${dik ? '-dik' : ''}`, 'kosu-kasif', ...RENKLER.map((r) => `gecit-${r.ad}`)] : []
    void Promise.race([
      Promise.all(resimler.map((r) => Object.assign(new Image(), { src: `${OYUN}/${r}.webp` }).decode().catch(() => {}))),
      new Promise((r) => setTimeout(r, 5000)),
    ]).then(() => haber('hazir'))
    // oyundaki “çık”, “bütün deneyler”, “sıradaki deney” düğmeleri: pencere içinde başka ekran açılmaz, tanıtım sayfası devralır
    const birak = useGame.subscribe((s, o) => { if (s.screen !== o.screen) haber(s.gameResults[deneyKaydi('yuzme')] ? 'bitti' : 'cik') })
    // örnek soru penceresi klavyeyle de kapanır (odak bu çerçevenin içindeyken)
    const tus = (e: KeyboardEvent) => { if (e.key === 'Escape' && ne !== 'kosu' && ne !== 'yuzme') haber('cik') }
    window.addEventListener('keydown', tus)
    return () => { birak(); window.removeEventListener('keydown', tus) }
  }, [ne])
  return <MotionConfig reducedMotion={calm ? 'always' : 'user'}><div className="fixed inset-0 overflow-hidden">{ne === 'yuzme' ? <DeneyScreen id="yuzme" /> : ne === 'turkce' ? <Turkce /> : ESLE[ne] ? <Esle {...ESLE[ne]!} /> : <Kosu />}</div></MotionConfig>
}
