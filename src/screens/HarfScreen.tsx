/**
 * HARF ADASI — bir harfin bütün okuma yazma etkinlikleri (sıralı) + sonda harf oyunu.
 * Kitaptaki akış: ses → harf → yazma → hece → kelime → cümle → metin → oyun.
 * Etkinlikler sırayla açılır; oyun baştan açık. Harf, oyun bitince "öğrenildi" sayılır.
 */
import { motion } from 'framer-motion'
import { Hud } from '../components/Hud'
import { BackButton, WoodSign } from '../components/ui/Controls'
import { Obj } from '../components/ui/Obj'
import { harfOyunlari } from '../content/okumaYazmaGames'
import { LETTER_ORDER } from '../content/letters'
import { upperTR } from '../content/words'
import { LETTER_SOUNDS, speak } from '../audio/speech'
import { useGame } from '../state/store'
import { etkinlikAc, useKilit } from '../odeme/erisim'
import { AdaDiski, EtkinlikKarti, KAYAN, OyunKarti, YolZemin } from './yolTasarim'
import { sfx } from '../audio/sfx'

const GROUP_COLORS = [
  ['#ff9a2e', '#d8670b'],
  ['#2ec4c9', '#149aa0'],
  ['#9b6ef3', '#6b43c4'],
  ['#5bc236', '#3a8f1d'],
  ['#e8463c', '#b8302c'],
]
const groupOf = (i: number) => (i <= 5 ? 0 : i <= 11 ? 1 : i <= 17 ? 2 : i <= 22 ? 3 : 4)

export function HarfScreen({ letter }: { letter: string }) {
  const { gameResults } = useGame()
  const i = LETTER_ORDER.indexOf(letter)
  const [color, dark] = GROUP_COLORS[groupOf(i)]
  const U = upperTR(letter)
  const sound = LETTER_SOUNDS[letter] ?? letter
  const list = harfOyunlari(letter)
  const acts = list.filter((g) => !g.id.endsWith('-oyun'))
  const game = list.find((g) => g.id.endsWith('-oyun'))!
  const done = (id: string) => !!gameResults[id]
  // ilk bitmemiş etkinlik = sıradaki
  const nextIdx = acts.findIndex((g) => !done(g.id))
  const { tam, paketKilidi } = useKilit()
  const open = (id: string, locked: boolean) => {
    if (locked && !paketKilidi(id)) {
      sfx('wrong')
      speak('Önce sıradaki etkinliği bitirelim!')
      return
    }
    void etkinlikAc(id) // paket dışındaysa uyarı gösterir
  }

  return (
    <div className="absolute inset-0">
      <YolZemin />
      <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-2 p-3 sm:p-4 md:items-start">
        <BackButton />
        <div className="flex min-w-0 flex-1 justify-center md:mt-2">
          <WoodSign icon="abc" color={color}>
            “{letter}” Harf Adası
          </WoodSign>
        </div>
        <Hud />
      </header>

      <div className="absolute inset-x-0 bottom-0 top-[88px] z-10 overflow-y-auto overflow-x-hidden px-[clamp(14px,3vw,32px)] pb-14 pt-4 md:top-[100px]" style={KAYAN}>
        <div className="mx-auto flex max-w-[1080px] flex-col gap-[clamp(18px,2vw,26px)]">
          {/* harfin sesi: dokununca okur */}
          <motion.button whileTap={{ scale: 0.94 }} onClick={() => speak(`${sound} harfi. Küçük ${sound}, büyük ${sound}.`)} aria-label={`${letter} harfinin sesini dinle`} className="relative mb-2 self-center">
            <AdaDiski kare boy="clamp(92px,10vw,120px)" renk={color} koyu={dark} bitti={nextIdx === -1}>
              <span className="mk-display text-[clamp(44px,5vw,62px)] leading-none [text-shadow:0_4px_0_rgba(0,0,0,0.2)]">
                {letter}
                <span className="ml-1 text-[0.6em] opacity-90">{U}</span>
              </span>
            </AdaDiski>
            <span className="absolute -right-3 -top-2 grid h-11 w-11 place-items-center rounded-full bg-white shadow-[0_4px_10px_rgba(50,30,110,0.25)]">
              <Obj name="speaker" size={26} shadow={false} />
            </span>
          </motion.button>
          <main className="grid grid-cols-2 gap-x-[clamp(12px,1.5vw,20px)] gap-y-[clamp(16px,1.8vw,24px)] sm:grid-cols-3 lg:grid-cols-4">
            {acts.map((g, k) => {
              const ucretli = paketKilidi(g.id)
              const locked = ucretli || (!tam && nextIdx !== -1 && k > nextIdx)
              return <EtkinlikKarti key={g.id} no={k + 1} baslik={g.title} icon={g.icon} renk={color} koyu={dark} yildiz={gameResults[g.id]?.best ?? 0} bitti={done(g.id)} sirada={k === nextIdx && !ucretli} kilit={locked} ucretli={ucretli} onClick={() => open(g.id, locked)} />
            })}
            <OyunKarti sira={acts.length} baslik={game.title} etiket="Harf oyunu" icon={game.icon} yildiz={gameResults[game.id]?.best ?? 0} ucretli={paketKilidi(game.id)} onClick={() => open(game.id, false)} />
          </main>
        </div>
      </div>
    </div>
  )
}
