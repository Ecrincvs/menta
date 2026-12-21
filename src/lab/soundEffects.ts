/**
 * MENTA LAB SES MOTORU — bütün sesler Web Audio API ile o anda üretilir (dosya yok, ücret yok).
 * Ana ses motorunun (src/audio/sfx.ts) bağlamını ve sıkıştırıcısını kullanır; ses düğmesi ayarlardaki "Ses efektleri" ile aynıdır.
 */
import { ac, cikis, noise, sfx, tone } from '../audio/sfx'
import { useGame } from '../state/store'

/** süzgeçten geçen, zamanla rengi değişen hışırtı (su, buhar, sürtünme) */
function hisirti(start: number, dur: number, gain: number, f0: number, f1: number, q = 0.8, tur: BiquadFilterType = 'bandpass') {
  const c = ac()
  if (!c) return
  const t0 = c.currentTime + start
  const buf = c.createBuffer(1, Math.floor(c.sampleRate * dur), c.sampleRate)
  const d = buf.getChannelData(0)
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
  const src = c.createBufferSource()
  src.buffer = buf
  const f = c.createBiquadFilter()
  f.type = tur
  f.Q.value = q
  f.frequency.setValueAtTime(f0, t0)
  f.frequency.exponentialRampToValueAtTime(f1, t0 + dur)
  const g = c.createGain()
  g.gain.setValueAtTime(0.0001, t0)
  g.gain.exponentialRampToValueAtTime(gain, t0 + Math.min(0.04, dur / 4))
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
  src.connect(f).connect(g).connect(cikis(c))
  src.start(t0)
}

const SESLER = {
  /** suya düşme: şap + kabarcıklar */
  splash: () => {
    hisirti(0, 0.45, 0.4, 2600, 500)
    tone(300, 0, 0.16, 'sine', 0.22, 90)
    ;[620, 820, 700].forEach((f, i) => tone(f, 0.22 + i * 0.09, 0.07, 'sine', 0.1, f * 1.6))
  },
  pop: () => tone(380, 0, 0.11, 'sine', 0.24, 1000),
  /** renkli patlama */
  boom: () => {
    tone(150, 0, 0.5, 'sine', 0.55, 38)
    hisirti(0, 0.5, 0.35, 1800, 160, 0.6, 'lowpass')
    ;[1046, 1318, 1568, 2093].forEach((f, i) => tone(f, 0.16 + i * 0.05, 0.25, 'sine', 0.07))
  },
  /** alkış: çok sayıda kısa şak */
  alkis: () => {
    for (let i = 0; i < 26; i++) hisirti(i * 0.045 + Math.random() * 0.04, 0.05, 0.12 + Math.random() * 0.12, 1500 + Math.random() * 900, 1100, 1.4)
  },
  /** elektrik */
  buzz: () => {
    tone(120, 0, 0.34, 'sawtooth', 0.09, 128)
    tone(241, 0, 0.34, 'square', 0.035)
    tone(1568, 0.26, 0.4, 'sine', 0.09)
  },
  ding: () => {
    tone(1318, 0, 0.5, 'sine', 0.16)
    tone(2637, 0, 0.35, 'sine', 0.05)
  },
  /** yanlışta: yumuşak, cezalandırmayan */
  boop: () => {
    tone(310, 0, 0.13, 'sine', 0.16, 250)
    tone(240, 0.13, 0.18, 'sine', 0.13, 200)
  },
  buhar: () => hisirti(0, 0.9, 0.2, 5200, 2600, 0.5, 'highpass'),
  /** sürtünme: cızz */
  cizz: () => hisirti(0, 0.7, 0.24, 1500, 420, 2.2),
  kay: () => hisirti(0, 0.9, 0.12, 2400, 4200, 1.2),
  cingirak: () => [0, 0.16, 0.32].forEach((t) => [1760, 2217, 2960].forEach((f) => tone(f, t, 0.3, 'triangle', 0.06))),
  korna: () => [0, 0.2].forEach((t) => [392, 494].forEach((f) => tone(f, t, 0.14, 'square', 0.045))),
  vroom: () => {
    tone(70, 0, 0.7, 'sawtooth', 0.14, 190)
    tone(105, 0, 0.7, 'square', 0.04, 260)
  },
  tiktak: () => {
    tone(1500, 0, 0.03, 'square', 0.06)
    tone(1100, 0.16, 0.03, 'square', 0.06)
  },
  damla: () => [0, 0.14, 0.3].forEach((t, i) => tone(900 + i * 130, t, 0.08, 'sine', 0.13, 1700 + i * 130)),
  /** mıknatıs yapıştı */
  cat: () => {
    noise(0, 0.05, 0.22, 2600)
    tone(880, 0, 0.12, 'triangle', 0.14, 660)
  },
  /** ipte ilerleyen titreşim: "alo" */
  alo: () => {
    tone(262, 0, 0.2, 'triangle', 0.18, 330)
    tone(330, 0.24, 0.32, 'triangle', 0.18, 262)
    tone(131, 0, 0.5, 'sawtooth', 0.025)
  },
  isik: () => [784, 988, 1175, 1568].forEach((f, i) => tone(f, i * 0.05, 0.35, 'sine', 0.08)),
  ruzgar: () => hisirti(0, 1, 0.16, 400, 900, 1.6),
  buyu: () => [330, 392, 494, 587, 784].forEach((f, i) => tone(f, i * 0.07, 0.16, 'triangle', 0.1)),
  /** diyapazon: uzun, temiz çınlama */
  diyapazon: () => { noise(0, 0.03, 0.12, 2400); tone(440, 0, 1.7, 'sine', 0.26); tone(880, 0, 0.7, 'sine', 0.04) },
  davul: () => [0, 0.45].forEach((t) => { tone(150, t, 0.32, 'sine', 0.42, 62); noise(t, 0.06, 0.12, 900) }),
  /** masaya vuruş: tok, kısa */
  masa: () => [0, 0.32, 0.64].forEach((t) => { tone(210, t, 0.11, 'triangle', 0.32, 120); noise(t, 0.03, 0.14, 1300) }),
  /** su altında taş sesi: boğuk tık */
  tas: () => [0, 0.36, 0.72].forEach((t) => { tone(620, t, 0.09, 'triangle', 0.2, 380); tone(190, t, 0.16, 'sine', 0.16, 140) }),
  /** fanustaki zil: hava azaldıkça kısılır, sonunda duyulmaz */
  zilKisilir: () => Array.from({ length: 22 }, (_, i) => tone(1568, i * 0.13, 0.12, 'triangle', Math.max(0.001, 0.14 * (1 - i / 21)))),
  zil: () => Array.from({ length: 9 }, (_, i) => tone(1568, i * 0.13, 0.12, 'triangle', 0.12)),
} as const

export type LabSesi = keyof typeof SESLER

export function labSes(ad: LabSesi) {
  if (!useGame.getState().settings.sfx) return
  try {
    SESLER[ad]()
  } catch (e) {
    if (import.meta.env.DEV) console.warn('labSes', ad, e)
  }
}

/** sağ üstteki ses düğmesi */
export function useSesDugmesi() {
  const acik = useGame((s) => s.settings.sfx)
  return {
    acik,
    degistir: () => {
      useGame.getState().setSetting('sfx', !acik)
      if (!acik) sfx('pop')
    },
  }
}
