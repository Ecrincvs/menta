import { vary, type Gen } from './helpers'
import * as x from './g1extra'
import { harfEtkinlikleri, harfGen } from './harfEtkinlik'
import { TEMALAR } from './matYolu'
import { problemMix } from './problem1'
import { STAGES } from '../okumaYazma'
import { G1_MATEMATIK } from '../gamesG1'
import { anlamsizCumle, benzetme, boslukAc, buyukHarf, buyukKucuk, cumleKur, harfAvi1, harfHeceSay, heceBirlestir, heceTreni1, karisikHarf, kayipHarf, miMi, miniMetin, noktalama1, olaySirala, resimKelime, resimleTamamla, sesiBul } from './tr1'
import { cokAz, esiniBul, esitlik1, islem1, kacinci, konumKasifi, onlukBirlik, para1, ritmikOruntu, sayiAvcisi1, sekiller1, tahmin, temaDegerlendirme, terazi, uzunluk, veri1, yolBulmaca } from './mat1'
import { ALANLAR } from './hbYolu'
import { YOLLAR, yolUreticileri } from '../yollar'
import { anlamDedektifi, deyimAtasozu, heceTreni, kelimeHazinesi, noktalama, okumaHikayesi } from './turkce'
import { bolmePaylasma, carpmaYarisi, geometri, islemRobotu, kesirler, olasilik, para, saatZaman, sayiDedektifi } from './matematik'
import {
  canlilar, dijitalVatandas, dogaCevre, dunyamiz, ekonomi, elektrik, haritaYon, kuvvetMiknatis, madde, okulAile, ortakMiras, saglikliYasam, trafikGuvenlik, ulkem,
} from './diger'
import { EK_BAGLANTI, OYUN_YEDEK, ekli, oyunCesitle } from '../bankalar'
import { oyunTuru } from '../oyunTuru'
import { GAMES } from '../games'
import { ekSorular } from '../ek15'
import { turSayisi } from '../ek15/tur'
import { tekrarsiz } from '../tekrarsiz'
import { TORBA_EK } from '../torbaEk'
import { TORBA_EK1 } from '../torbaEk1'
import { TORBA_EK3 } from '../torbaEk3'
import { TORBA_EK4 } from '../torbaEk4'
import { torbalar } from './yolKit'
import type { Grade } from '../types'

/** Etkinlik kimliği → soru üreticisi (elma-toplama kendi bileşenini kullanır) */
export const GENERATORS: Record<string, Gen> = {
  // ---- 1. sınıf Türkçe (kitap sırası) ----
  'harf-avi': harfAvi1,
  'sesi-bul': sesiBul,
  'buyuk-kucuk': buyukKucuk,
  'hece-birlestir': heceBirlestir,
  'hece-treni': heceTreni1,
  'kayip-harf': kayipHarf,
  'resim-kelime': resimKelime,
  'karisik-harf': karisikHarf,
  'cumle-kur': cumleKur,
  'resimle-tamamla': resimleTamamla,
  'noktalama-1': noktalama1,
  'mini-metin': miniMetin,
  'harf-hece-say': harfHeceSay,
  'bosluk-ac': boslukAc,
  'olay-sirala': olaySirala,
  'buyuk-harf': buyukHarf,
  benzetme,
  'mi-mi': miMi,
  'anlamsiz-cumle': anlamsizCumle,
  'okuma-hikayesi-1': (rng, _g, l, h) => okumaHikayesi(rng, 1, l, h),
  // ---- 1. sınıf Matematik (kitap sırası) ----
  'm1-konum': konumKasifi,
  'm1-yol': yolBulmaca,
  'm1-esini-bul': esiniBul,
  'm1-sayi-avcisi': sayiAvcisi1,
  'm1-onluk-birlik': onlukBirlik,
  'm1-kacinci': kacinci,
  'm1-cok-az': cokAz,
  'm1-ritmik': ritmikOruntu,
  'm1-tahmin': tahmin,
  'm1-uzunluk': uzunluk,
  'm1-terazi': terazi,
  'm1-islem': islem1,
  'm1-esitlik': esitlik1,
  'm1-para': para1,
  'm1-sekiller': sekiller1,
  'm1-veri': veri1,
  'm1-problem': problemMix,
  // ---- 2–4. sınıf ----
  'hece-treni-2': heceTreni,
  'okuma-hikayesi': okumaHikayesi,
  'kelime-hazinesi': kelimeHazinesi,
  noktalama,
  'deyim-atasozu': deyimAtasozu,
  'anlam-dedektifi': anlamDedektifi,
  'sayi-dedektifi': sayiDedektifi,
  'islem-robotu': islemRobotu,
  'carpma-yarisi': carpmaYarisi,
  'bolme-paylasma': bolmePaylasma,
  geometri,
  'saat-zaman': saatZaman,
  kesirler,
  para,
  olasilik,
  'trafik-guvenlik': trafikGuvenlik,
  'saglikli-yasam': saglikliYasam,
  ulkem,
  'doga-cevre': dogaCevre,
  'okul-aile': okulAile,
  canlilar,
  madde,
  'kuvvet-miknatis': kuvvetMiknatis,
  elektrik,
  dunyamiz,
  'harita-yon': haritaYon,
  ekonomi,
  'ortak-miras': ortakMiras,
  'dijital-vatandas': dijitalVatandas,
}

// çeşitlilik: seçmeli soruların arasına eşleştirme, cevap yazma ve hafıza soruları (öğretici etkileşim)
const V: Record<string, [Gen[], number?]> = {
  'm1-sayi-avcisi': [[x.sayYaz, x.sayiGrupEsle]],
  'm1-onluk-birlik': [[x.onlukEsle, x.blokYaz]],
  'm1-cok-az': [[x.farkYaz]],
  'm1-ritmik': [[x.ritmikYaz]],
  'm1-uzunluk': [[x.atasYaz]],
  'm1-islem': [[x.islemEsle, x.islemYaz, x.islemHafiza], 0.5],
  'm1-esitlik': [[x.bilinmeyenYaz]],
  'm1-para': [[x.paraEsle, x.paraToplamYaz]],
  'm1-sekiller': [[x.sekilHafiza, x.nesneSekilEsle, x.koseYaz], 0.5],
  'm1-veri': [[x.grafikYaz]],
  'harf-avi': [[x.harfHafiza], 0.3],
  'buyuk-kucuk': [[x.buyukKucukEsle, x.harfHafiza], 0.5],
  'resim-kelime': [[x.resimKelimeEsle, x.resimKelimeHafiza], 0.5],
  'kayip-harf': [[x.kayipHarfYaz], 0.5],
  'hece-treni': [[x.heceEsle], 0.35],
  'harf-hece-say': [[x.heceSayYaz], 0.5],
}
for (const [id, [extras, p]] of Object.entries(V)) GENERATORS[id] = vary(GENERATORS[id], extras, p ?? 0.4)

// ek soru bankaları (src/content/bankalar): sınıfa özel, kitaplardan hazırlanmış sorular serbest oyunlara ve yarışmaya katılır
for (const [id, [ders, konu, p]] of Object.entries(EK_BAGLANTI)) if (GENERATORS[id]) GENERATORS[id] = ekli(GENERATORS[id], ders, konu, p)

// tema değerlendirmeleri: o temanın bölümlerini karıştırır
for (const g of G1_MATEMATIK) if (g.mix) GENERATORS[g.id] = temaDegerlendirme(g.mix.map((id) => GENERATORS[id]))

// Okuma Yazma Yolu: her harf durağı
// Matematik Yolu: 7 tema adası (my-<tema>-<tür>)
for (const t of TEMALAR) for (const a of t.acts) GENERATORS[`my-${t.id}-${a.kind}`] = a.gen // 1. sınıf matematik oyunları kendi türünde (balon, hafıza, eşleştirme)
// Hayat Bilgisi Yolu: 6 öğrenme alanı adası (hb-<alan>-<tür>)
for (const t of ALANLAR) {
  let sira = 0
  for (const a of t.acts) GENERATORS[`hb-${t.id}-${a.kind}`] = a.oyun ? oyunCesitle(a.gen, 'hayat', 1, t.no, oyunTuru('hb', t.no, sira++)) : a.gen
}
// 2. sınıf kitap yolları (tr2-, my2-, hb2-)
for (const [id, gen] of yolUreticileri()) GENERATORS[id] = gen
// Okuma Yazma Yolu: her harf için etkinlikler + harf oyunu (oy-<harf>-<tür>)
for (const st of STAGES) for (const k of harfEtkinlikleri(st.letter)) GENERATORS[`oy-${st.letter}-${k}`] = harfGen(st.letter, k)

// 1. sınıf Türkçe temaları yolunun ada oyunları: temadaki etkinlikleri tekrarlamak yerine
// aynı sınıfın farklı türdeki Türkçe oyunlarından (hece, kelime, cümle) sorar
OYUN_YEDEK.turkce1 = ['hece-treni', 'kayip-harf', 'resim-kelime', 'karisik-harf', 'resimle-tamamla', 'harf-hece-say', 'bosluk-ac', 'benzetme', 'anlamsiz-cumle', 'hece-birlestir']
  .map((id) => GENERATORS[id])
  .filter(Boolean)

// 2–3. sınıf Matematik yollarının ada oyunları: adanın konusuna uyan serbest (sayıyla üretilen) oyunlardan sorar.
// Bu üreticiler sınıf sınırlarına uyar (bkz. learning.test.ts). Veri temasının (6) serbest karşılığı yok, o yüzden yok.
const MAT_OYUN: Record<string, string[]> = {
  'matematik2-1': ['geometri'],
  'matematik2-2': ['sayi-dedektifi'],
  'matematik2-3': ['islem-robotu', 'carpma-yarisi', 'bolme-paylasma'],
  'matematik2-4': ['saat-zaman', 'para'],
  'matematik2-5': ['geometri'],
  'matematik3-1': ['sayi-dedektifi'],
  'matematik3-3': ['islem-robotu', 'carpma-yarisi', 'bolme-paylasma'],
  'matematik3-4': ['geometri'],
  'matematik3-5': ['geometri'],
}
for (const [k, ids] of Object.entries(MAT_OYUN)) OYUN_YEDEK[k] = ids.map((id) => GENERATORS[id]).filter(Boolean)

// turda tekrar yok (bütün sınıflar) + 2. sınıfta etkinliğe yazılmış ek sorular; kendi sorusu biten etkinliğin turu kısalır (ek15/turUzunluk.ts); yalnız karışık ada oyunu ve harf etkinliği (komşusu aynı harfi çalıştırır) komşusundan sorar
const ada = (id: string) => id.match(/^(?:oy|my|hb|ty1|[a-z]+[2-4])-[^-]+-/)?.[0]
const HAM = { ...GENERATORS }
for (const [id, metin] of [...Object.entries(TORBA_EK), ...Object.entries(TORBA_EK1), ...Object.entries(TORBA_EK3), ...Object.entries(TORBA_EK4)]) {
  const t = HAM[id] && torbalar.get(HAM[id])
  if (!t) throw new Error(`torbaEk: ${id} torbalı bir etkinlik değil`)
  t.ekle(metin.split('\n').map((s) => s.trim()).filter(Boolean))
}
const OYUNLAR = new Set(YOLLAR.flatMap((y) => y.adalar.flatMap((t) => t.acts.filter((a) => a.oyun).map((a) => `${y.onek}-${t.id}-${a.kind}`))))
const oyunMu = (id: string) => OYUNLAR.has(id) || /-oyun\d?$/.test(id)
const ADA: Record<string, string[]> = {}
for (const id of Object.keys(HAM)) { const a = ada(id); if (a && !oyunMu(id)) (ADA[a] ??= []).push(id) }
for (const g of GAMES) {
  const gen = HAM[g.id], a = ada(g.id)
  if (!gen) continue
  GENERATORS[g.id] = tekrarsiz(gen, { toplam: (s) => turSayisi(g.id, gen, s as Grade, g.total ?? 6), ekler: (s) => ekSorular(g.id, s), oyun: oyunMu(g.id), komsular: a && (oyunMu(g.id) || a.startsWith('oy-')) ? () => (ADA[a] ?? []).filter((x) => x !== g.id).map((x) => HAM[x]) : undefined })
}
