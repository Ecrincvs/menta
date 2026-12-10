/**
 * HAZIR SOHBET — oyunların yanındaki mesaj kutusu. Serbest yazı YOKTUR: çocuk yalnızca hazır kalıpları
 * (birkaç emoji ve "İyi oyundu!", "Yine oynayalım!" gibi kısa, nazik cümleler) gönderebilir.
 * Rakip (Fındık ya da kaşif karakteri) da yalnızca aynı tür hazır kalıplarla karşılık verir.
 * Mesajlar kaydedilmez, cihazdan çıkmaz.
 */
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { sfx } from '../audio/sfx'

const INK = '#1b2559'
const EMOJI: [string, string][] = [
  ['👍', 'Beğendim'],
  ['😀', 'Gülen yüz'],
  ['😮', 'Şaşırdım'],
  ['🤔', 'Düşünüyorum'],
  ['👏', 'Alkış'],
  ['🎉', 'Kutlama'],
]
const KALIP = ['Merhaba!', 'Bol şans!', 'Sana da bol şans!', 'Güzel hamle!', 'Biraz düşüneyim…', 'Acele yok!', 'Tebrikler!', 'Teşekkürler!', 'Rica ederim!', 'İyi oyundu!', 'Çok eğlendim!', 'Yine oynayalım!', 'Olur, hadi!']
/** rakibin karşılığı: gelen kalıba uygun hazır cevaplardan biri */
const CEVAP: Record<string, string[]> = {
  'Merhaba!': ['Merhaba!', '😀'],
  'Bol şans!': ['Sana da bol şans!', '👍'],
  'Güzel hamle!': ['Teşekkürler!', '😀'],
  'Biraz düşüneyim…': ['Acele yok!', '👍'],
  'Tebrikler!': ['Teşekkürler!', '🎉'],
  'Teşekkürler!': ['Rica ederim!', '😀'],
  'İyi oyundu!': ['İyi oyundu!', 'Çok eğlendim!'],
  'Yine oynayalım!': ['Olur, hadi!', '👍'],
  'Sana da bol şans!': ['Teşekkürler!', '😀'],
  'Acele yok!': ['Teşekkürler!', '👍'],
  'Rica ederim!': ['😀', '👍'],
  'Çok eğlendim!': ['Ben de!', 'Yine oynayalım!'],
  'Olur, hadi!': ['🎉', '👍'],
  '👍': ['👍', '😀'],
  '😀': ['😀', '🎉'],
  '😮': ['😀', '🤔'],
  '🤔': ['Acele yok!', '🤔'],
  '👏': ['Teşekkürler!', '👏'],
  '🎉': ['🎉', '👏'],
}

interface Mesaj { id: number; ben: boolean; metin: string }

export function HazirSohbet({ rakipAd, rakipResim, onGelen }: { rakipAd: string; rakipResim: ReactNode; /** rakipten mesaj geldi (okunmamış sayacı için) */ onGelen?: () => void }) {
  const [mesajlar, setMesajlar] = useState<Mesaj[]>([{ id: 0, ben: false, metin: 'Merhaba! Bol şans!' }])
  const sonGonderim = useRef(0)
  const sayac = useRef(1)
  const son = useRef<HTMLDivElement>(null)
  const zamanlar = useRef<ReturnType<typeof setTimeout>[]>([])
  useEffect(() => () => zamanlar.current.forEach(clearTimeout), [])
  // açılıştaki selam da okunmamış mesaj sayılır
  const gelenRef = useRef(onGelen)
  gelenRef.current = onGelen
  const selamVerildi = useRef(false)
  useEffect(() => {
    if (selamVerildi.current) return
    selamVerildi.current = true
    gelenRef.current?.()
  }, [])
  useEffect(() => {
    son.current?.scrollIntoView({ block: 'nearest' })
  }, [mesajlar])

  const ekle = (ben: boolean, metin: string) => setMesajlar((m) => [...m, { id: sayac.current++, ben, metin }].slice(-30))
  const gonder = (metin: string) => {
    if (Date.now() - sonGonderim.current < 400) return
    sonGonderim.current = Date.now()
    sfx('tap')
    ekle(true, metin)
    const c = CEVAP[metin] ?? ['😀']
    zamanlar.current.push(
      setTimeout(() => {
        ekle(false, c[Math.floor(Math.random() * c.length)])
        gelenRef.current?.()
        sfx('pop')
      }, 900 + Math.random() * 700),
    )
  }
  const tekEmoji = (m: string) => m.length <= 3

  return (
    <aside className="flex w-[min(248px,94vw)] shrink-0 flex-col rounded-[26px] border-2 border-[#b9a8ee] bg-white p-3 shadow-[0_10px_24px_rgba(70,50,140,0.14)]" aria-label="Hazır mesajlar" style={{ color: INK }}>
      <h2 className="mk-display mb-2 flex items-center gap-2 text-[16px]">
        <span className="grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-full bg-[#dcf1ff]">{rakipResim}</span>
        {rakipAd} ile mesajlar
      </h2>
      <div className="flex h-[clamp(110px,18vh,170px)] flex-col gap-1.5 overflow-y-auto rounded-[18px] bg-[#f6f2fd] p-2" role="log" aria-live="polite">
        <AnimatePresence initial={false}>
          {mesajlar.map((m) => (
            <motion.div key={m.id} initial={{ opacity: 0, y: 8, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} className={`max-w-[85%] rounded-[16px] px-3 py-1.5 font-bold ${m.ben ? 'self-end bg-[#5b3fd6] text-white' : 'self-start border-2 border-[#e0d7f7] bg-white'} ${tekEmoji(m.metin) ? 'text-[22px] leading-none' : 'text-[13px]'}`}>
              <span className="sr-only">{m.ben ? 'Sen: ' : `${rakipAd}: `}</span>
              {m.metin}
            </motion.div>
          ))}
        </AnimatePresence>
        <div ref={son} />
      </div>
      <div className="mt-2 flex justify-between gap-1" role="group" aria-label="Emoji gönder">
        {EMOJI.map(([e, ad]) => (
          <button key={e} onClick={() => gonder(e)} aria-label={`${ad} emojisi gönder`} className="grid h-9 w-9 place-items-center rounded-full border-2 border-[#e0d7f7] bg-[#faf8fe] text-[18px] transition active:scale-90">
            {e}
          </button>
        ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label="Hazır mesaj gönder">
        {KALIP.map((k) => (
          <button key={k} onClick={() => gonder(k)} className="rounded-full border-2 border-[#b9a8ee] bg-white min-h-[34px] px-2.5 text-[12.5px] font-extrabold transition active:scale-95">
            {k}
          </button>
        ))}
      </div>
      <p className="mt-2 text-[11px] font-bold leading-snug opacity-60">Yalnızca hazır mesajlar gönderilebilir; yazı yazılmaz.</p>
    </aside>
  )
}
