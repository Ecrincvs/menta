/**
 * Ses efektleri — Web Audio API ile çalışma anında sentezlenir.
 * Lisans sorunu yok, indirme yok. İleride gerçek ses dosyaları public/assets/sounds/
 * altına eklenirse `play()` önce dosyayı deneyecek şekilde genişletilebilir.
 */
import { useGame } from '../state/store'

let ctx: AudioContext | null = null
export function ac(): AudioContext | null {
  if (typeof window === 'undefined') return null
  if (!ctx) {
    const C = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!C) return null
    ctx = new C()
    // iPhone'da sessiz anahtarı açıkken de oyun sesleri duyulsun (konuşma sesi zaten duyuluyor)
    try {
      const os = (navigator as unknown as { audioSession?: { type: string } }).audioSession
      if (os) os.type = 'playback'
    } catch {
      /* desteklenmiyor */
    }
  }
  // 'suspended' ya da iOS'un 'interrupted' durumu: her ikisinde de yeniden başlat
  if (ctx.state !== 'running') void ctx.resume()
  return ctx
}

/** Bütün sesler tek bir sıkıştırıcıdan geçer: üst üste binen notalar cızırdamadan daha dolgun duyulur */
let cikisDugumu: AudioNode | null = null
export function cikis(c: AudioContext): AudioNode {
  if (!cikisDugumu) {
    const k = c.createDynamicsCompressor()
    k.threshold.value = -16
    k.knee.value = 18
    k.ratio.value = 5
    k.attack.value = 0.004
    k.release.value = 0.18
    k.connect(c.destination)
    cikisDugumu = k
  }
  return cikisDugumu
}

// ilk dokunuşta sesi aç: telefon tarayıcıları dokunmadan önce ses çalmaya izin vermez
if (typeof window !== 'undefined') {
  const ac_ = () => void ac()
  window.addEventListener('pointerdown', ac_, { passive: true })
  window.addEventListener('keydown', ac_, { passive: true })
  document.addEventListener('visibilitychange', () => { if (!document.hidden && ctx && ctx.state !== 'running') void ctx.resume() })
}

type Wave = OscillatorType

export function tone(freq: number, start: number, dur: number, type: Wave = 'sine', gain = 0.18, slideTo?: number) {
  const c = ac()
  if (!c) return
  const t0 = c.currentTime + start
  const o = c.createOscillator()
  const g = c.createGain()
  o.type = type
  o.frequency.setValueAtTime(freq, t0)
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur)
  g.gain.setValueAtTime(0.0001, t0)
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.012)
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
  o.connect(g).connect(cikis(c))
  o.start(t0)
  o.stop(t0 + dur + 0.05)
}

/** Dolgun, pirinç çalgı benzeri nota: iki hafif akortsuz testere dalgası + yumuşatıcı süzgeç, sesi tutar sonra bırakır */
function parlak(freq: number, start: number, dur: number, gain = 0.1, kesim = 2600) {
  const c = ac()
  if (!c) return
  const t0 = c.currentTime + start
  const f = c.createBiquadFilter()
  f.type = 'lowpass'
  f.frequency.setValueAtTime(kesim * 0.5, t0)
  f.frequency.linearRampToValueAtTime(kesim, t0 + 0.06)
  const g = c.createGain()
  g.gain.setValueAtTime(0.0001, t0)
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.02)
  g.gain.setValueAtTime(gain, t0 + Math.max(0.03, dur * 0.6))
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
  f.connect(g).connect(cikis(c))
  for (const akort of [-7, 7]) {
    const o = c.createOscillator()
    o.type = 'sawtooth'
    o.frequency.value = freq
    o.detune.value = akort
    o.connect(f)
    o.start(t0)
    o.stop(t0 + dur + 0.05)
  }
}

export function noise(start: number, dur: number, gain = 0.08, hp = 1200) {
  const c = ac()
  if (!c) return
  const t0 = c.currentTime + start
  const buf = c.createBuffer(1, Math.floor(c.sampleRate * dur), c.sampleRate)
  const d = buf.getChannelData(0)
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length)
  const src = c.createBufferSource()
  src.buffer = buf
  const f = c.createBiquadFilter()
  f.type = 'highpass'
  f.frequency.value = hp
  const g = c.createGain()
  g.gain.value = gain
  src.connect(f).connect(g).connect(cikis(c))
  src.start(t0)
}

const SOUNDS = {
  tap: () => tone(660, 0, 0.08, 'triangle', 0.12, 880),
  pop: () => tone(420, 0, 0.12, 'sine', 0.2, 900),
  pick: () => tone(520, 0, 0.1, 'triangle', 0.14, 700),
  drop: () => {
    tone(300, 0, 0.14, 'sine', 0.2, 180)
    noise(0, 0.08, 0.04, 2500)
  },
  correct: () => {
    ;[523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.07, 0.22, 'triangle', 0.14))
  },
  wrong: () => {
    // nazik, cezalandırmayan "hmm" sesi
    tone(330, 0, 0.18, 'sine', 0.12, 290)
    tone(294, 0.16, 0.22, 'sine', 0.1, 262)
  },
  coin: () => {
    tone(988, 0, 0.08, 'square', 0.06)
    tone(1319, 0.07, 0.25, 'square', 0.06)
  },
  star: () => {
    ;[1046.5, 1318.5, 1568, 2093].forEach((f, i) => tone(f, i * 0.05, 0.3, 'sine', 0.08))
  },
  whoosh: () => noise(0, 0.35, 0.06, 600),
  /** ahşap kapı açılışı: alçak gıcırtı + hafif tık */
  door: () => {
    noise(0, 0.06, 0.05, 2400)
    tone(150, 0.04, 0.55, 'sawtooth', 0.035, 205)
    tone(95, 0.06, 0.5, 'triangle', 0.05, 128)
  },
  /** içeri adım: yükselen ışıltı */
  enter: () => {
    noise(0, 0.5, 0.05, 900)
    ;[523, 659, 784, 1047].forEach((f, i) => tone(f, 0.05 + i * 0.07, 0.35, 'sine', 0.07))
  },
  fanfare: () => {
    const n = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.5]
    n.forEach((f, i) => tone(f, i * 0.11, i === n.length - 1 ? 0.7 : 0.18, 'triangle', 0.13))
    n.forEach((f, i) => tone(f / 2, i * 0.11, 0.18, 'sine', 0.06))
  },
  /**
   * ETKİNLİK BİTTİ — "başardım!" hissi veren zafer müziği (yaklaşık 2 saniye):
   * davul vuruşu + yükselen çağrı (sol-do-mi-sol) + uzun, dolgun do majör akoru + zil + ışıltılar.
   * Soru içindeki "doğru" sesinden açıkça farklıdır.
   */
  zafer: () => {
    // açılış: davul + yükselen hışırtı
    tone(160, 0, 0.26, 'sine', 0.5, 48)
    noise(0, 0.3, 0.05, 900)
    // çağrı: sol - do - mi - sol
    ;[392, 523.25, 659.25, 783.99].forEach((f, i) => {
      parlak(f, i * 0.12, 0.15, 0.11)
      tone(f * 2, i * 0.12, 0.14, 'triangle', 0.07)
    })
    // doruk: davul + zil + uzun do majör akoru
    const T = 0.5
    tone(170, T, 0.34, 'sine', 0.55, 45)
    noise(T, 0.9, 0.07, 5200)
    ;[261.63, 523.25, 659.25, 783.99, 1046.5].forEach((f, i) => parlak(f, T + i * 0.012, 1.35, i === 0 ? 0.1 : 0.085, 3200))
    tone(130.81, T, 1.2, 'triangle', 0.16)
    // tepede çınlayan melodi: sol - do
    tone(1567.98, T + 0.02, 0.3, 'triangle', 0.09)
    tone(2093, T + 0.2, 0.9, 'triangle', 0.09)
    // ışıltılar
    ;[2637, 3136, 2093, 3520, 2794, 4186, 3136, 3951].forEach((f, i) => tone(f, T + 0.3 + i * 0.11, 0.26, 'sine', 0.045))
  },
  /** OYUN BİTTİ ama kazanılmadı (kaybetme / beraberlik): cezalandırmayan, sıcak bir kapanış ezgisi */
  bitis: () => {
    tone(140, 0, 0.22, 'sine', 0.3, 60)
    ;[659.25, 587.33, 523.25].forEach((f, i) => {
      parlak(f, i * 0.16, 0.2, 0.07, 1800)
      tone(f * 2, i * 0.16, 0.18, 'triangle', 0.05)
    })
    ;[261.63, 392, 523.25, 659.25].forEach((f) => parlak(f, 0.5, 0.9, 0.06, 2000))
    ;[1568, 2093].forEach((f, i) => tone(f, 0.62 + i * 0.14, 0.4, 'sine', 0.05))
  },
  unlock: () => {
    tone(392, 0, 0.12, 'triangle', 0.12)
    tone(587, 0.1, 0.3, 'triangle', 0.12)
  },
} as const

export type SoundName = keyof typeof SOUNDS

export function sfx(name: SoundName) {
  if (!useGame.getState().settings.sfx) return
  try {
    SOUNDS[name]()
    // telefonda küçük bir titreşim: kutlama elde de hissedilsin
    if (name === 'zafer') navigator.vibrate?.([35, 70, 35, 70, 140])
  } catch (e) {
    // ses kapalı cihazlarda sessizce geç; geliştirirken hatayı göster
    if (import.meta.env.DEV) console.warn('sfx', name, e)
  }
}
