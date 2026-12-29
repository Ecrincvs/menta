/**
 * Yazılmış yeni testleri ünite dosyasının sonuna ekler: node scripts/tarama-ekle.mjs <yol> <ada> <parça.txt>
 * Parça: (varsa) metin sabitleri, sonra tek başına `// TESTLER` satırı, sonra `  [` … `  ],` test blokları.
 */
import fs from 'node:fs'
const [yol, ada, parca] = process.argv.slice(2), d = new URL(`../src/tarama/sorular/${yol}/${ada}.ts`, import.meta.url)
const s = fs.readFileSync(d, 'utf8').replace(/\r\n/g, '\n').trimEnd(), [sabit, blok] = fs.readFileSync(parca, 'utf8').replace(/\r\n/g, '\n').split(/^\/\/ TESTLER\s*$/m)
const { TESTLER } = await import(d), bas = 'export const TESTLER'
if (TESTLER.length !== 4) throw new Error(`dosyada ${TESTLER.length} test var; düzeltmeyi doğrudan ünite dosyasında yap`)
if (!blok || !s.endsWith('\n]') || s.split(bas).length !== 2) throw new Error('parça ya da dosya biçimi beklenen gibi değil')
fs.writeFileSync(d, `${s.replace(bas, () => `${sabit.trim() ? `${sabit.trim()}\n\n` : ''}${bas}`).slice(0, -2)}\n${blok.replace(/^\n+|\s+$/g, '')}\n]\n`)
const y = await import(`${d}?yeni`).catch((e) => { fs.writeFileSync(d, `${s}\n`); throw new Error(`parça bozuk, dosya eski hâline döndü: ${e.message}`) })
console.log(`${yol} ${ada}: ${y.TESTLER.length} test (${y.TESTLER.map((t) => t.length).join(', ')} soru)`)
