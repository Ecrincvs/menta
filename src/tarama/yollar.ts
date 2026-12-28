/** Testi olabilen bütün yollar: kitap yolları + 1. sınıfın kendi ekranlı yolları (mat1, hb1) */
import { ALANLAR } from '../content/generators/hbYolu'
import { TEMALAR } from '../content/generators/matYolu'
import type { Grade, SubjectId } from '../content/types'
import { YOLLAR } from '../content/yollar'
import { testSayisi } from './kayit'

export interface TestAdasi { id: string; no: number; title: string; color: string; dark: string; icon: string }
/** onek: yolun etkinlik kimliklerinin ön eki (`<onek>-<ada>-<kind>`) */
export interface TestYolu { id: string; sinif: Grade; ders: SubjectId; onek: string; birim: string; adalar: TestAdasi[] }

/** 1. sınıf okuma yazma dönemi: kitaptaki 5 harf grubu (testler resimli; şıklarda yalnız o gruba kadar öğrenilen harfler geçer) */
export const HARF_GRUPLARI: TestAdasi[] = [
  { id: 'g1', no: 1, title: 'a n e t i l', color: '#ff9a2e', dark: '#d8670b', icon: 'abc' },
  { id: 'g2', no: 2, title: 'o k u r ı m', color: '#2ec4c9', dark: '#149aa0', icon: 'abc' },
  { id: 'g3', no: 3, title: 'ü s ö y d z', color: '#9b6ef3', dark: '#6b43c4', icon: 'abc' },
  { id: 'g4', no: 4, title: 'ç b g c ş', color: '#5bc236', dark: '#3a8f1d', icon: 'abc' },
  { id: 'g5', no: 5, title: 'p h v ğ f j', color: '#e8463c', dark: '#b8302c', icon: 'abc' },
]

export const TEST_YOLLARI: TestYolu[] = [
  { id: 'oy1', sinif: 1, ders: 'turkce', onek: 'oy', birim: 'Harf Grubu', adalar: HARF_GRUPLARI },
  { id: 'mat1', sinif: 1, ders: 'matematik', onek: 'my', birim: 'Tema', adalar: TEMALAR },
  { id: 'hb1', sinif: 1, ders: 'hayat', onek: 'hb', birim: 'Öğrenme Alanı', adalar: ALANLAR },
  ...YOLLAR,
]
export const testYolu = (id: string) => TEST_YOLLARI.find((y) => y.id === id)
/** konunun çalıştırdığı etkinlik; harf gruplarında `etk` harfi de taşır ("a-dinle" → "oy-a-dinle") */
export const etkinlikKimligi = (yol: TestYolu, ada: string, etk: string) => (yol.id === 'oy1' ? `oy-${etk}` : `${yol.onek}-${ada}-${etk}`)
/** sınıfın dersleri ve testi yazılmış üniteleri (menüdeki Testler sayfası) */
export const sinifinTestleri = (sinif: Grade) =>
  (['turkce', 'matematik', 'hayat', 'fen', 'tarih'] as SubjectId[]).flatMap((ders) =>
    TEST_YOLLARI.filter((y) => y.sinif === sinif && y.ders === ders).map((yol) => ({ yol, adalar: yol.adalar.filter((a) => testSayisi(yol.id, a.id) > 0) })))
