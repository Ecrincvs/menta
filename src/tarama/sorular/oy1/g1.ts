/** 1. sınıf Türkçe, ilk okuma yazma · 1. harf grubu: a n e t i l. Özgün sorular; konu ve düzey: docs/meb/turkce-1-4.txt */
import type { Satir, TaramaKonusu } from '../../kit'

export const KONULAR: Record<string, TaramaKonusu> = {
  ses: { ad: 'a, n, e, t, i, l seslerini tanıma', meb: ['T.D.1.2.a'], etk: 'a-dinle' },
  yer: { ad: 'Sözcüğün son sesini bulma', meb: ['T.D.1.2.a'], etk: 'n-nerede' },
  harf: { ad: 'Küçük ve büyük harfleri tanıma', meb: ['T.O.1.1.a'], etk: 'e-avi' },
  hece: { ad: 'Heceleri okuma', meb: ['T.O.1.1.a'], etk: 't-hece' },
  kayip: { ad: 'Eksik harfi bulma', meb: ['T.O.1.1.a', 'T.Y.1.3.b'], etk: 'i-kayip' },
  sozcuk: { ad: 'Heceleri birleştirme', meb: ['T.O.1.1.a', 'T.Y.1.3.b'], etk: 'l-tren' },
  resim: { ad: 'Sözcüğü resmiyle eşleştirme', meb: ['T.O.1.1.a'], etk: 'l-resim' },
}

export const TESTLER: Satir[][] = [
  [
    ['ses', 'Hangisinin adı “a” sesiyle başlar?', [{ label: 'Arı', img: 'bee' }, { label: 'İnek', img: 'cow' }, { label: 'Top', img: 'ball' }], 'Arı derken ilk çıkan ses “a” sesidir.'],
    ['ses', 'Resme bak. Adı hangi sesle başlar?', ['l', 't', 'n'], 'Resimde limon var. Limon “l” sesiyle başlar, “n” sesiyle biter.', { kind: 'image', img: 'lemon' }],
    ['yer', 'Hangisinin adı “n” sesiyle biter?', [{ label: 'Balon', img: 'balloon' }, { label: 'İnek', img: 'cow' }, { label: 'Elma', img: 'apple' }], 'Balon derken en son “n” sesi çıkar. İnek adında “n” sesi ortadadır.'],
    ['harf', '“e” harfinin büyüğü hangisidir?', ['E', 'A', 'L'], 'Küçük “e” harfinin büyüğü “E” diye yazılır.'],
    ['harf', '“T” harfinin küçüğü hangisidir?', ['t', 'l', 'i'], 'Büyük “T” harfinin küçüğü “t” harfidir. İkisi de aynı sesi gösterir.'],
    ['harf', 'Hangi sözcükte “i” harfi vardır?', ['nine', 'nane', 'anne'], 'Noktalı “i” harfi “nine” sözcüğünün ikinci harfidir.'],
    ['hece', 'Harfleri sırayla birleştir. Hangi hece olur?', ['la', 'al', 'le'], 'Önce “l”, sonra “a” okunur: “la”. Sıra değişirse “al” olur.', { kind: 'sequence', items: ['l', 'a'] }],
    ['kayip', 'Eksik harf hangisidir?', ['L', 'T', 'N'], 'Resimde el var. El derken en son “l” sesi çıkar. Büyük harfle “L” yazılır.', { kind: 'word', img: 'hand', word: 'el', hide: [1] }],
    ['sozcuk', 'Heceleri birleştir. Hangi sözcük olur?', ['nane', 'nene', 'anne'], 'Önce “na”, sonra “ne” okunur: “nane”.', { kind: 'sequence', items: ['na', 'ne'] }],
    ['resim', 'Resmin adı hangisidir?', ['at', 'et', 'al'], 'Resimde at var. “a” ile “t” yan yana gelir, “at” olur.', { kind: 'image', img: 'horse' }],
  ],
  [
    ['ses', 'Hangisinin adı “t” sesiyle başlar?', [{ label: 'Tavşan', img: 'rabbit' }, { label: 'At', img: 'horse' }, { label: 'Fil', img: 'elephant' }], 'Tavşan “t” sesiyle başlar. At adında “t” sesi sondadır.'],
    ['ses', 'Hangisinin adında “i” sesi vardır?', [{ label: 'Kedi', img: 'cat' }, { label: 'Arı', img: 'bee' }, { label: 'Balon', img: 'balloon' }], 'Kedi derken en son “i” sesi çıkar. Arı adının sonundaki ses “i” değildir.'],
    ['yer', 'Hangisinin adı “a” sesiyle biter?', [{ label: 'Elma', img: 'apple' }, { label: 'Aslan', img: 'lion' }, { label: 'Ekmek', img: 'bread' }], 'Elma derken en son “a” sesi çıkar. Aslan “a” ile başlar ama “n” ile biter.'],
    ['harf', '“n” harfinin büyüğü hangisidir?', ['N', 'L', 'T'], 'Küçük “n” harfinin büyüğü “N” diye yazılır.'],
    ['harf', 'Hangisi aynı harfin büyüğü ve küçüğüdür?', ['İ i', 'L t', 'E a'], '“İ” ile “i” aynı harftir. Büyüğünde de küçüğünde de nokta vardır.'],
    ['hece', 'Resmin adı hangi heceyle başlar?', ['el', 'al', 'le'], 'Resimde elma var. Elma derken önce “el” hecesini söyleriz.', { kind: 'image', img: 'apple' }],
    ['hece', 'Harfleri sırayla birleştir. Hangi hece olur?', ['te', 'et', 'ta'], 'Önce “t”, sonra “e” okunur: “te”.', { kind: 'sequence', items: ['t', 'e'] }],
    ['kayip', 'Eksik harf hangisidir?', ['e', 'a', 'i'], 'Boş yere “e” gelince “alet” sözcüğü tamamlanır.', { kind: 'sequence', items: ['a', 'l', '?', 't'] }],
    ['sozcuk', 'Heceleri birleştir. Hangi sözcük olur?', ['anne', 'ana', 'nene'], 'Önce “an”, sonra “ne” okunur: “anne”. İki “n” yan yana gelir.', { kind: 'sequence', items: ['an', 'ne'] }],
    ['resim', '“el” hangi resimdir?', [{ label: 'El', img: 'hand' }, { label: 'Burun', img: 'nose' }, { label: 'Kulak', img: 'ear' }], '“e” ile “l” birleşince “el” okunur. Beş parmaklı resim eldir.'],
  ],
  [
    ['ses', 'Hangisinin adında “l” sesi vardır?', [{ label: 'Kalem', img: 'pencil' }, { label: 'Ayı', img: 'bear' }, { label: 'Top', img: 'ball' }], 'Kalem derken ortada “l” sesi duyulur. Ayı ve top adlarında “l” yoktur.'],
    ['ses', 'Resme bak. Adı hangi sesle başlar?', ['i', 'e', 'n'], 'Resimde inek var. İnek adında üç ses de geçer ama ilk ses “i” sesidir.', { kind: 'image', img: 'cow' }],
    ['yer', 'Hangisinin adı “t” sesiyle biter?', [{ label: 'Robot', img: 'robot' }, { label: 'Kitap', img: 'book' }, { label: 'Tavşan', img: 'rabbit' }], 'Robot derken en son “t” sesi çıkar. Tavşan “t” ile başlar, kitap adında ise “t” ortadadır.'],
    ['yer', 'Hangisinin adı resimle aynı sesle biter?', [{ label: 'Limon', img: 'lemon' }, { label: 'Top', img: 'ball' }, { label: 'Elma', img: 'apple' }], 'Resimde tren var. Tren de limon da “n” sesiyle biter.', { kind: 'image', img: 'train' }],
    ['harf', '“nine” sözcüğünde kaç tane “n” vardır?', ['2', '1', '3'], 'Harflere tek tek bak: n, i, n, e. “n” harfi iki kez yazılmıştır.'],
    ['hece', 'Hangi hece resmin adında vardır?', ['ti', 'te', 'ta'], 'Resimde tişört var. Tişört “ti” hecesiyle başlar.', { kind: 'image', img: 'tshirt' }],
    ['kayip', 'Eksik harf hangisidir?', ['i', 'e', 't'], 'Boş yere “i” gelince “aile” sözcüğü tamamlanır.', { kind: 'sequence', items: ['a', '?', 'l', 'e'] }],
    ['sozcuk', 'Heceler karışmış. Düzeltince hangi sözcük olur?', ['tane', 'nane', 'anten'], '“ta” hecesi başa, “ne” hecesi sona gelir: “tane”.', { kind: 'sequence', items: ['ne', 'ta'] }],
    ['sozcuk', 'Sözcük “anten” olacak. Hangi hece eksik?', ['ten', 'tan', 'net'], '“an” hecesinden sonra “ten” gelir: “anten”.', { kind: 'sequence', items: ['an', '?'] }],
    ['resim', '“lale” hangi resimdir?', [{ label: 'Lale', img: 'tulip' }, { label: 'Elma', img: 'apple' }, { label: 'Limon', img: 'lemon' }], '“la” ile “le” birleşince “lale” okunur. Lale bir çiçektir.'],
  ],
  [
    ['ses', 'Hangisinin adı öbürlerinden farklı sesle başlar?', [{ label: 'Ekmek', img: 'bread' }, { label: 'Ağaç', img: 'tree' }, { label: 'Ayı', img: 'bear' }], 'Ağaç ve ayı “a” sesiyle başlar. Ekmek ise “e” sesiyle başlar.'],
    ['ses', 'Hangisinin adında hem “a” hem “n” vardır?', [{ label: 'Anahtar', img: 'key' }, { label: 'Limon', img: 'lemon' }, { label: 'Araba', img: 'car' }], 'Anahtar adında iki ses de vardır. Limon adında “a”, araba adında “n” yoktur.'],
    ['yer', 'Hangisinin adı “l” sesiyle biter?', [{ label: 'Fil', img: 'elephant' }, { label: 'Lale', img: 'tulip' }, { label: 'Kalem', img: 'pencil' }], 'Fil derken en son “l” sesi çıkar. Lale “l” ile başlar, kalem adında “l” ortadadır.'],
    ['harf', 'Hangi ad “e” harfinin büyüğüyle başlar?', ['Ela', 'Ali', 'Nil'], '“e” harfinin büyüğü “E” harfidir. “Ela” adı bu harfle başlar.'],
    ['hece', '“an” hecesini tersten oku. Hangi hece olur?', ['na', 'en', 'ne'], 'Harflerin yeri değişir: önce “n”, sonra “a” okunur. “na” olur.'],
    ['hece', 'Hangi hece resmin adında vardır?', ['li', 'le', 'la'], 'Resimde balina var. Balina adının ortasında “li” hecesi vardır.', { kind: 'image', img: 'whale' }],
    ['kayip', 'Eksik harfler sırayla hangisidir?', ['A, E', 'E, A', 'A, İ'], 'Resimde lale var. İlk boşluğa “A”, ikinci boşluğa “E” yazılır.', { kind: 'word', img: 'tulip', word: 'lale', hide: [1, 3] }],
    ['sozcuk', 'Resimlerin ilk seslerini birleştir. Hangi sözcük olur?', ['alet', 'atlet', 'aile'], 'Araba, limon, elma, top. İlk sesler sırayla a, l, e, t olur: “alet”.', { kind: 'images', imgs: ['car', 'lemon', 'apple', 'ball'] }],
    ['sozcuk', 'Boş yere hangi hece gelirse sözcük olur?', ['at', 'ta', 'an'], '“at” ile “let” birleşince “atlet” olur. Öbür heceler “let” ile sözcük kurmaz.', { kind: 'sequence', items: ['?', 'let'] }],
    ['resim', 'Resimlerin adları sırayla hangisidir?', ['at, el', 'el, at', 'et, al'], 'İlk resim at, ikinci resim eldir. Sırayla “at, el” diye okunur.', { kind: 'images', imgs: ['horse', 'hand'] }],
  ],
]
