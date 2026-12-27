/**
 * Ek soru yazım kiti — sorular satır satır, düz metin olarak yazılır; her satır tek soruluk bir üretici olur.
 *   sec  : soru|doğru|yanlış;yanlış;yanlış|açıklama|simge?
 *   dy   : +doğru ifade|açıklama   ya da   -yanlış ifade|açıklama
 *   sira : soru|adım > adım > adım|açıklama|simge?
 *   cumle: Doğru cümle.            (sözcükler karışık gelir)
 *   hece : ke-le-bek
 *   sepet: kutu adı|simge|renk|öğe;öğe;öğe satırları   ·   esle: sol|sağ satırları (her soruda başka çiftler gelir)
 *   oku / dinle: başlık|simge|metin + sec satırları
 *   isaret / yazim: noktalı cümleler → "Hangi işaret?" ve "Hangi cümle doğru yazılmış?" soruları
 */
import { order, type Gen } from '../generators/helpers'
import { ch, mkChoice, mt, ord, srt, tf, type P, type Q } from '../generators/yolKit'

const satirlar = (t: string) => t.split('\n').map((s) => s.trim()).filter(Boolean)
function coz(s: string): Q {
  const [q, a, w, ex, img] = s.split('|').map((x) => x.trim())
  if (!q || !a || !w || !ex) throw new Error(`ek15 satırı eksik: ${s}`)
  return { q, a, w: w.split(';').map((x) => x.trim()), ex, img: img || undefined }
}
export const sec = (t: string): Gen[] => satirlar(t).map((s) => ch([coz(s)]))

export const dy = (t: string, simge?: string): Gen[] =>
  satirlar(t).map((s) => {
    const [ifade, ex] = s.slice(1).split('|').map((x) => x.trim())
    if (!/^[+-]/.test(s) || !ex) throw new Error(`ek15 doğru/yanlış satırı hatalı: ${s}`)
    return tf([[ifade, s[0] === '+', ex]], simge)
  })

export const sira = (t: string): Gen[] =>
  satirlar(t).map((s) => {
    const [q, adim, ex, img] = s.split('|').map((x) => x.trim())
    if (!adim || !ex) throw new Error(`ek15 sıralama satırı eksik: ${s}`)
    return ord([{ q, s: adim.split('>').map((x) => x.trim()), ex, img: img || undefined }])
  })

export const cumle = (t: string): Gen[] =>
  satirlar(t).map((s) => () => order({ prompt: 'Sözcükleri sırala, cümle kur.', explain: `Doğru cümle: “${s}”`, pieces: s.split(' '), joiner: ' ', style: 'train', img: 'train' }))

export const hece = (t: string): Gen[] =>
  satirlar(t).map((s) => () => order({ prompt: 'Heceleri sırala, sözcüğü bul.', explain: `${s}: “${s.replaceAll('-', '')}”`, pieces: s.split('-'), joiner: '', style: 'train' }))

const metinli = (dinle: boolean) => (bas: string, sorular: string): Gen[] => {
  const [t, img, text] = bas.split('|').map((x) => x.trim())
  return satirlar(sorular).map((s): Gen => {
    const q = coz(s)
    return (rng, _g, l) => ({ ...mkChoice(rng, q, l), passage: { title: t, text, img, ...(dinle ? { dinle: true } : {}) } })
  })
}
export const oku = metinli(false)
export const dinle = metinli(true)

const ISARET: Record<string, [string, string]> = {
  '.': ['Nokta (.)', 'Bildiren cümlenin sonuna nokta konur.'],
  '?': ['Soru işareti (?)', 'Soru soran cümlenin sonuna soru işareti konur.'],
  '!': ['Ünlem işareti (!)', 'Sevinç, şaşkınlık ya da uyarı bildiren cümlenin sonuna ünlem işareti konur.'],
}
export const isaret = (t: string): Gen[] =>
  satirlar(t).map((s) => {
    const son = s.slice(-1)
    const [a, ex] = ISARET[son]
    return ch([{ q: `“${s.slice(0, -1)} …” Cümlenin sonuna hangi işaret gelir?`, a, w: Object.values(ISARET).map((x) => x[0]).filter((x) => x !== a), ex }])
  })
export const yazim = (t: string): Gen[] =>
  satirlar(t).map((s) => {
    const kucuk = s[0].toLocaleLowerCase('tr-TR') + s.slice(1)
    const govde = s.slice(0, -1)
    const ters = s.endsWith('?') ? '.' : '?'
    return ch([{ q: 'Hangi cümle doğru yazılmış?', a: s, w: [kucuk, govde + ters, kucuk.slice(0, -1) + ters], ex: `Cümle büyük harfle başlar, sonuna uygun işaret konur: ${s}` }])
  })

export const sepet = (soru: string, ex: string, t: string): Gen[] => {
  const k = satirlar(t).map((s) => s.split('|').map((x) => x.trim()))
  return [srt(soru, ex, k.map(([label, img, color], i) => ({ id: `k${i}`, label, img, color })), k.flatMap((x, i) => x[3].split(';').map((label) => ({ label: label.trim(), bin: `k${i}` }))), 5)]
}
export const esle = (soru: string, ex: string, t: string, n = 4): Gen[] => [mt(soru, ex, satirlar(t).map((s) => s.split('|').map((x) => x.trim()) as P), n)]
/** soru ekinin ayrı yazımı: "Bahar geldi mi?" */
export const soruEki = (t: string): Gen[] =>
  satirlar(t).map((s) => {
    const m = s.match(/^(.*) (m[ıiuü]\S*)\?$/)
    if (!m) throw new Error(`ek15 soru eki satırı hatalı: ${s}`)
    return ch([{ q: `Hangisi doğru yazılmış? (${m[1]} … ${m[2]})`, a: s, w: [`${m[1]}${m[2]}?`, `${m[1]}${m[2]}.`, `${m[1]} ${m[2]}.`], ex: 'Soru eki ayrı yazılır, cümlenin sonuna soru işareti konur.' }])
  })
/** kesme işareti: "Ali|nin|topu kırmızı." → Ali’nin topu kırmızı. ("…" adın yeri; başta değilse "Müzeyi …|Konya|da|gezdik.") */
export const kesme = (t: string): Gen[] =>
  satirlar(t).map((s) => {
    const [on, ad, ek, son] = s.split('|').map((x) => x.trim())
    const yap = (x: string) => [on, x, son].filter(Boolean).join(' ')
    const a = yap(`${ad}’${ek}`)
    return ch([{ q: `Kesme işareti nerede? (${ad} + ${ek})`, a, w: [yap(`${ad}${ek}`), yap(`${ad}-${ek}`), yap(`${ad.toLocaleLowerCase('tr-TR')}’${ek}`)], ex: `Özel ada gelen ek kesme işaretiyle ayrılır: ${ad}’${ek}.` }])
  })
