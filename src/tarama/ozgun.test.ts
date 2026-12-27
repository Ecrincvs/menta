/** ÖZGÜNLÜK: soruların hiçbirinde MEB ders kitaplarıyla ortak, art arda 6 sözcüklük dizi olmamalı. */
import { expect, it } from 'vitest'
import { uniteYukle, UNITELER } from './kayit'

const N = 6
const KITAP = import.meta.glob('../../docs/meb-kitaplar/metin/*.txt', { query: '?raw', import: 'default' }) as Record<string, () => Promise<string>>
const sozcukler = (s: string) => s.toLocaleLowerCase('tr').replace(/-\s*\n\s*/g, '').split(/[^\p{L}\p{N}]+/u).filter(Boolean)
const diziler = (s: string) => { const w = sozcukler(s); return w.slice(0, Math.max(0, w.length - N + 1)).map((_, i) => w.slice(i, i + N)).filter((d) => d.some((x) => /\p{L}{2}/u.test(x))).map((d) => d.join(' ')) } // salt sayı dizisi (10, 20, 30…) sayılmaz

it('kitap metinleri bulunuyor', () => expect(Object.keys(KITAP).length).toBeGreaterThan(20))
it('kitaplardan alınmış söz dizisi yok', async () => {
  const bizim = new Map<string, string>()
  for (const [yol, ada] of UNITELER)
      for (const t of (await uniteYukle(yol, ada))!.testler)
        for (const { q } of t) for (const x of [q.prompt, q.explain, q.passage?.title ?? '', q.passage?.text ?? '', ...q.options.map((o) => o.label!)]) for (const d of diziler(x)) bizim.set(d, `${yol}-${ada}: ${x}`)
  const ortak = new Set<string>()
  for (const oku of Object.values(KITAP)) for (const d of diziler(await oku())) if (bizim.has(d)) ortak.add(`“${d}” ← ${bizim.get(d)}`)
  expect([...ortak]).toEqual([])
}, 60000)
