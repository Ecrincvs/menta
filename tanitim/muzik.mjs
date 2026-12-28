// Arka plan müziği: koddan sentezlenir (özgün, lisans gerektirmez).  node tanitim/muzik.mjs <saniye>
// Hafif, modern, enerjik: yumuşak akor yatağı + arpej + bas + hafif vuruş. 100 vuruş/dk, Do majör (I–V–vi–IV).
import fs from 'node:fs'
const SURE = Number(process.argv[2] ?? 120), HZ = 44100, N = Math.round(SURE * HZ)
const L = new Float32Array(N), R = new Float32Array(N)
const vurus = 60 / 100, olcu = vurus * 4
const nota = (n) => 440 * Math.pow(2, (n - 69) / 12)
const AKORLAR = [[60, 64, 67, 72], [55, 59, 62, 67], [57, 60, 64, 69], [53, 57, 60, 65]] // C G Am F
const ekle = (t0, sure, f) => {
  const a = Math.max(0, Math.round(t0 * HZ)), b = Math.min(N, Math.round((t0 + sure) * HZ))
  for (let i = a; i < b; i++) { const [l, r] = f((i - a) / HZ); L[i] += l; R[i] += r }
}
let tohum = 7
const rast = () => ((tohum = (tohum * 16807) % 2147483647) / 2147483647) * 2 - 1
for (let o = 0; o * olcu < SURE; o++) {
  const t0 = o * olcu, akor = AKORLAR[o % 4], dolu = o >= 2 // ilk iki ölçü yalnızca yatak + arpej
  // akor yatağı
  for (const n of akor.slice(0, 3)) {
    const f = nota(n)
    ekle(t0, olcu + 0.3, (t) => {
      const z = Math.min(1, t / 0.5) * Math.min(1, (olcu + 0.3 - t) / 0.5)
      const s = (Math.sin(2 * Math.PI * f * t) + 0.35 * Math.sin(2 * Math.PI * f * 2 * t + 0.4)) * 0.045 * z
      return [s, s]
    })
  }
  // bas
  const fb = nota(akor[0] - 24)
  for (const v of dolu ? [0, 1.5, 2, 3.5] : [0]) ekle(t0 + v * vurus, vurus * 0.9, (t) => { const s = Math.sin(2 * Math.PI * fb * t) * Math.exp(-t * 3) * 0.2; return [s, s] })
  // arpej (sekizlikler)
  const desen = [0, 2, 1, 3, 2, 1, 3, 2]
  for (let k = 0; k < 8; k++) {
    const f = nota(akor[desen[k]] + 12), sag = k % 2 ? 0.7 : 0.3
    ekle(t0 + k * vurus / 2, 0.5, (t) => {
      const s = (Math.sin(2 * Math.PI * f * t) + 0.3 * Math.sin(2 * Math.PI * f * 3 * t)) * Math.exp(-t * 9) * 0.085
      return [s * (1 - sag) * 2, s * sag * 2]
    })
  }
  if (!dolu) continue
  // vuruş: yumuşak davul + alkışımsı tıkırtı + zil
  for (let v = 0; v < 4; v++) {
    ekle(t0 + v * vurus, 0.25, (t) => { const s = Math.sin(2 * Math.PI * (48 + 70 * Math.exp(-t * 28)) * t) * Math.exp(-t * 14) * 0.3; return [s, s] })
    if (v % 2) ekle(t0 + v * vurus, 0.12, (t) => { const s = rast() * Math.exp(-t * 40) * 0.07; return [s, s] })
    ekle(t0 + (v + 0.5) * vurus, 0.05, (t) => { const s = rast() * Math.exp(-t * 90) * 0.035; return [s * 0.6, s] })
  }
}
// giriş/çıkış solması ve WAV yazımı
const buf = Buffer.alloc(44 + N * 4)
buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22)
buf.writeUInt32LE(HZ, 24); buf.writeUInt32LE(HZ * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40)
for (let i = 0; i < N; i++) {
  const t = i / HZ, z = Math.min(1, t / 1.5) * Math.min(1, (SURE - t) / 3)
  buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, L[i] * z)) * 32767), 44 + i * 4)
  buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, R[i] * z)) * 32767), 46 + i * 4)
}
fs.writeFileSync('tanitim/cikti/muzik.wav', buf)
console.log('müzik:', SURE, 'sn')
