/**
 * Tanıtım sayfasındaki 3. sınıf Fen Bilimleri örneği: iki eşleştirme sorusu.
 * Çiftler content/generators/fenYolu3.ts içinden (HAYVAN_DUYU_P, MADEN_P, MADEN_KART_P).
 */
import type { MatchQ } from '../../games/quiz/types'

export const FEN: MatchQ[] = [
  {
    type: 'match',
    prompt: 'Hayvanı süper duyusuyla eşleştir.',
    hint: 'Hayvanın nerede yaşadığını ve ne zaman avlandığını düşün.',
    explain: 'Hayvanların duyuları farklıdır: Kelebek bacaklarıyla tat alır, yunus alt çenesiyle işitir.',
    pairs: [
      { left: { label: 'Kelebek', img: 'butterfly' }, right: { label: 'Bacaklarıyla tat alır' } },
      { left: { label: 'Yunus', img: 'dolphin' }, right: { label: 'Alt çenesiyle işitir' } },
      { left: { label: 'Baykuş', img: 'owl' }, right: { label: 'Gece çok iyi görür' } },
      { left: { label: 'Yayın balığı', img: 'fish' }, right: { label: 'Bütün vücuduyla tat alır' } },
    ],
  },
  {
    type: 'match',
    prompt: 'Madeni kullanıldığı yerle eşleştir.',
    hint: 'Hangisi metal, hangisi taş? Önce bunu düşün.',
    explain: 'Bakır kabloda, mermer tezgâhta, demir çivi ve rayda, bor ise cam ve deterjanda kullanılır.',
    pairs: [
      { left: { label: 'Bakır' }, right: { label: 'Elektrik kablosu' } },
      { left: { label: 'Mermer' }, right: { label: 'Mutfak tezgâhı' } },
      { left: { label: 'Demir' }, right: { label: 'Çivi ve tren rayı' } },
      { left: { label: 'Bor' }, right: { label: 'Cam ve deterjan' } },
    ],
  },
]
