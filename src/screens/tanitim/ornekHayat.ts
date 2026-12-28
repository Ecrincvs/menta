import type { MatchQ } from '../../games/quiz/types'

/** Tanıtım sayfası örneği: 3. sınıf Hayat Bilgisi eşleştirmeleri (kaynak: content/generators/hbYolu3.ts → TAKVIM_P, SANATCI_P) */
export const HAYAT: MatchQ[] = [
  {
    type: 'match',
    prompt: 'Millî günü tarihiyle eşleştir.',
    hint: 'Zafer yazın, Cumhuriyet’in ilanı sonbaharda kutlanır.',
    explain: 'İstiklâl Marşı 12 Mart 1921’de kabul edildi, Cumhuriyet 29 Ekim 1923’te ilan edildi.',
    pairs: [
      { left: { label: 'Zafer Bayramı', img: 'trflag' }, right: { label: '30 Ağustos' } },
      { left: { label: 'İstiklâl Marşı’nın Kabulü', img: 'music' }, right: { label: '12 Mart' } },
      { left: { label: 'Cumhuriyet Bayramı', img: 'fireworks' }, right: { label: '29 Ekim' } },
      { left: { label: 'Gençlik ve Spor Bayramı', img: 'running' }, right: { label: '19 Mayıs' } },
    ],
  },
  {
    type: 'match',
    prompt: 'Sanatçıyı eseriyle eşleştir.',
    hint: 'İki ressam, bir mimar ve bir halk ozanı var.',
    explain: 'Van Gogh ve Leonardo da Vinci ressam, Vedat Tek mimar, Neşet Ertaş ise halk ozanıdır.',
    pairs: [
      { left: { label: 'Leonardo da Vinci' }, right: { label: 'Mona Lisa tablosu' } },
      { left: { label: 'Neşet Ertaş' }, right: { label: 'Bağlamayla türküler' } },
      { left: { label: 'Van Gogh' }, right: { label: 'Yıldızlı Gece tablosu' } },
      { left: { label: 'Vedat Tek' }, right: { label: 'İkinci meclis binası' } },
    ],
  },
]
