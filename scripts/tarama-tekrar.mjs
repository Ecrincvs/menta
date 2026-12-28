/**
 * Bütün konu tarama sorularında tekrar, yazım ve uygunsuz sözcük taraması (hafif, tarayıcı gerekmez): node scripts/tarama-tekrar.mjs [rapor.txt]
 * Tekrar: aynı ya da çok benzer soru (bütün ünitelerde); yazım: MEB kitaplarında ve programda hiç geçmeyen sözcükler listelenir, insan/ajan bakar.
 */
import fs from 'node:fs'
const kok = new URL('..', import.meta.url), D = new URL('src/tarama/sorular/', kok)
const kucuk = (s) => s.toLocaleLowerCase('tr'), soz = (s) => kucuk(s).replace(/’\p{L}+/gu, '').split(/[^\p{L}\p{N}]+/u).filter(Boolean)
const hepsi = []
for (const y of fs.readdirSync(D)) for (const f of fs.readdirSync(new URL(`${y}/`, D))) {
  const { TESTLER } = await import(new URL(`${y}/${f}`, D))
  TESTLER.forEach((t, i) => t.forEach(([konu, soru, sik, coz, ek], j) => {
    const ad = sik.map((x) => (typeof x === 'string' ? x : x.label ?? '')), m = ek && 'metin' in ek ? ek.metin : null
    hepsi.push({ yer: `${y} ${f.replace('.ts', '')} ${i + 1}.${j + 1}`, y, konu, soru, ad, coz, m, g: ek && !m ? JSON.stringify(ek) : '', metin: [soru, ...ad, coz, m?.title ?? '', m?.text ?? ''].join('\n') })
  }))
}
const out = []
// 1) tekrar
const kume = (h) => new Set([...soz(h.soru), ...h.ad.flatMap(soz), ...soz(h.g)])
const K = hepsi.map(kume), S = hepsi.map((h) => new Set([...soz(h.soru), ...soz(h.g)]))
const benzer = (a, b) => { let n = 0; for (const x of a) if (b.has(x)) n++; return n / (a.size + b.size - n || 1) }
const ayni = [], yakin = []
for (let i = 0; i < hepsi.length; i++) for (let j = i + 1; j < hepsi.length; j++) {
  const a = hepsi[i], b = hepsi[j]; if ((a.m?.title ?? '') !== (b.m?.title ?? '')) continue
  const boy = K[i].size / K[j].size; if (boy < 0.5 || boy > 2) continue
  const t = benzer(K[i], K[j]), dg = kucuk(a.ad[0]) === kucuk(b.ad[0]), s = benzer(S[i], S[j])
  if (a.soru === b.soru && dg && a.g === b.g) ayni.push([a, b, 1]); else if (t >= 0.72 || (dg && s >= 0.6 && S[i].size > 4)) yakin.push([a, b, Math.max(t, s)])
}
const yaz = (l) => l.sort((x, y) => y[2] - x[2]).map(([a, b, p]) => `${p.toFixed(2)} | ${a.yer} | ${a.soru.replace(/\n/g, ' / ')} → ${a.ad.join(' ; ')} ${a.g.slice(0, 120)}\n     | ${b.yer} | ${b.soru.replace(/\n/g, ' / ')} → ${b.ad.join(' ; ')} ${b.g.slice(0, 120)}`)
out.push(`## Aynı soru: ${ayni.length}`, ...yaz(ayni), `\n## Çok benzer: ${yakin.length}`, ...yaz(yakin))
// 2) metin başlığı/metni yinelenmesi (farklı ünitede)
const mt = new Map(); for (const h of hepsi) if (h.m) mt.set(h.m.title, (mt.get(h.m.title) ?? new Set()).add(h.yer.split(' ').slice(0, 2).join(' ')))
out.push('\n## Birden çok ünitede aynı başlıklı metin', ...[...mt].filter(([, u]) => u.size > 1).map(([t, u]) => `${t}: ${[...u].join(', ')}`))
// 3) uygunsuz sözcük (kök; bağlamına bakılır)
const KOTU = /(?<!\p{L})(seks\p{L}*|cinsel\p{L}*|porno\p{L}*|çıplak\p{L}*|müstehcen\p{L}*|penis\p{L}*|vajina\p{L}*|meme(?!leket)\p{L}*|kalça\p{L}*|popo\p{L}*|göt\p{L}*|bok\p{L}*|çiş\p{L}*|kaka\p{L}{0,2}|sik\p{L}*|am|amı\p{L}*|piç\p{L}*|orospu\p{L}*|fahişe\p{L}*|kahpe\p{L}*|ibne\p{L}*|yarak\p{L}*|yarrak\p{L}*|taşak\p{L}*|sevişm\p{L}*|öpüş\p{L}*|sevgili\p{L}*|flört\p{L}*|yatak\p{L}*|aptal\p{L}*|salak\p{L}*|gerizekal\p{L}*|manyak\p{L}*|geri zekal\p{L}*|budala\p{L}*|ahmak\p{L}*|lanet\p{L}*|kahrol\p{L}*|sigara\p{L}*|alkol\p{L}*|içki\p{L}*|bira(?!z)\p{L}*|şarap\p{L}*|rakı\p{L}*|uyuşturucu\p{L}*|kumar\p{L}*|silah\p{L}*|tabanca\p{L}*|bıçak\p{L}*|öldür\p{L}*|intihar\p{L}*|kan|kanlı|ceset\p{L}*|döv(?!iz|me)\p{L}*|tokat\p{L}*|terör\p{L}*|tecavüz\p{L}*|taciz\p{L}*|şişko\p{L}*|çirkin\p{L}*|zenci\p{L}*|çingene\p{L}*|gavur\p{L}*|kafir\p{L}*|sakat\p{L}*|deli|deliler)(?!\p{L})/giu
out.push('\n## Uygunsuz olabilecek sözcükler (bağlamıyla)'); for (const h of hepsi) for (const m of h.metin.matchAll(KOTU)) out.push(`${m[0]} | ${h.yer} | ${h.metin.slice(Math.max(0, m.index - 60), m.index + 60).replace(/\n/g, ' / ')}`)
// 4) kitaplarda hiç geçmeyen sözcükler
const bilinen = new Set(); for (const d of ['docs/meb-kitaplar/metin/', 'docs/meb/', 'docs/meb-kitaplar/analiz/']) for (const f of fs.readdirSync(new URL(d, kok))) for (const w of kucuk(fs.readFileSync(new URL(d + f, kok), 'utf8')).split(/[^\p{L}]+/u)) bilinen.add(w)
const say = new Map(); for (const h of hepsi) for (const w of new Set(kucuk(h.metin).replace(/__/g, '').split(/[^\p{L}]+/u))) if (w.length > 2 && !bilinen.has(w)) say.set(w, [...(say.get(w) ?? []), h.yer])
out.push(`\n## Kitaplarda geçmeyen sözcükler: ${say.size}`, ...[...say].sort((a, b) => a[0].localeCompare(b[0], 'tr')).map(([w, l]) => `${w} (${l.length}) ${l[0]}`))
// 5) biçim: çift boşluk, noktalama, yinelenen sözcük
out.push('\n## Biçim'); for (const h of hepsi) for (const [ad, r] of [['çift boşluk', / {2,}/], ['noktalamadan önce boşluk', / [,;:!?](?!\w)/], ['noktalamadan sonra boşluk yok', /[\p{Ll}][.,!?;][\p{Lu}]/u], ['yinelenen sözcük', /(?<![\p{L}’])(\p{L}{3,}) \1(?!\p{L})/iu], ['çift nokta', /[^.]\.\.(?!\.)/], ['latin dışı/yanlış harf', /[^\p{Script=Latin}\p{N}\p{P}\p{S}\s]/u]]) { const m = h.metin.match(r); if (m) out.push(`${ad} | ${h.yer} | ${h.metin.slice(Math.max(0, m.index - 30), m.index + 40).replace(/\n/g, ' / ')}`) }
fs.writeFileSync(process.argv[2] ?? 'tarama-rapor.txt', out.join('\n'))
console.log(`${hepsi.length} soru; aynı ${ayni.length}, benzer ${yakin.length}; kitaplarda geçmeyen ${say.size} sözcük`)
