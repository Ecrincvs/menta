/** Ortak oyun motorunun soru modeli (tüm dersler, tüm sınıflar) */

export type ShapeKind = 'ucgen' | 'kare' | 'dikdortgen' | 'cember' | 'daire' | 'besgen' | 'altigen' | 'sekizgen'
export type SolidKind = 'kup' | 'kure' | 'silindir' | 'kare-prizma' | 'dikdortgen-prizma' | 'ucgen-prizma'

export type Visual =
  | { kind: 'image'; img: string; size?: number }
  | { kind: 'images'; imgs: string[] }
  | { kind: 'objects'; img: string; count: number }
  | { kind: 'compare'; left: { img: string; count: number }; right: { img: string; count: number } }
  | { kind: 'groups'; img: string; groups: number; per: number }
  | { kind: 'share'; img: string; total: number; plates: number }
  | { kind: 'clock'; h: number; m: number }
  | { kind: 'digital'; h: number; m: number }
  | { kind: 'fraction'; n: number; d: number; shape: 'pie' | 'bar' }
  | { kind: 'shape'; shape: ShapeKind; color?: string; scale?: number }
  /** konum: özne, referans nesneye göre nerede (MAT.1.3.1) */
  | { kind: 'position'; subject: string; ref: string; rel: Relation; third?: string }
  /** kareli zemin + ok yönergesi (MAT.1.3.1) */
  | { kind: 'grid'; cols: number; rows: number; start: [number, number]; items: { img: string; at: [number, number] }[]; path?: [number, number][] }
  /** sıra: dizideki nesneler, biri vurgulu (MAT.1.1.3) */
  | { kind: 'row'; imgs: string[]; highlight?: number; arrow?: 'ltr' | 'rtl' }
  /** uzunluk çubukları (MAT.1.1.8) */
  | { kind: 'lengths'; items: { color: string; len: number; label?: string }[]; unit?: { img: string; count: number[] } }
  /** eşit kollu terazi (MAT.1.1.8, MAT.1.2.3) */
  | { kind: 'balance'; left: { img?: string; text?: string; count?: number }; right: { img?: string; text?: string; count?: number }; tilt: -1 | 0 | 1 }
  /** resim/şekil örüntüsü, '?' boşluk */
  | { kind: 'pattern'; items: (string | null)[] }
  /** nesne grafiği (MAT.1.4.1) */
  | { kind: 'pictograph'; rows: { label: string; img: string; count: number }[] }
  /** çetele tablosu (MAT.1.4.1) */
  | { kind: 'tally'; rows: { label: string; img?: string; count: number }[] }
  /** alt alta işlem */
  | { kind: 'column'; a: number; b: number; op: '+' | '−' }
  | { kind: 'solid'; solid: SolidKind }
  | { kind: 'angle'; deg: number }
  | { kind: 'blocks'; hundreds: number; tens: number; ones: number }
  | { kind: 'money'; items: number[] } // TL kâğıt (≥1) veya kuruş (<1 → 0.25 vb.)
  | { kind: 'word'; img?: string; word: string; hide: number[] }
  | { kind: 'sequence'; items: (number | string)[] }
  | { kind: 'equation'; text: string }
  /** tablo: ilk satır başlıktır (konu tarama testleri) */
  | { kind: 'tablo'; satirlar: string[][] }
  /** sayı doğrusu: iki ucu yazılı, aradaki işaretler oklu ya da harfli */
  | { kind: 'sayi-dogrusu'; bas: number; son: number; adim: number; isaretler: { yer: number; harf?: string }[] }
  /** şekil örüntüsünün adımları; null = boş adım. Nesne resmi ya da renkli daire/kare */
  | { kind: 'adimlar'; sayilar: (number | null)[]; img?: string; sekil?: 'daire' | 'kare' }

export type Relation = 'ustunde' | 'altinda' | 'icinde' | 'disinda' | 'onunde' | 'arkasinda' | 'saginda' | 'solunda' | 'yaninda' | 'arasinda'

export interface Option {
  label?: string
  img?: string
  visual?: Visual
}

interface Base {
  prompt: string
  /** seslendirilecek metin (yoksa prompt) */
  spoken?: string
  explain: string
  hint?: string
  /** sorunun sorduğu öğeler (yazılmazsa sorudan çıkarılır): turda bir daha sorulmaz, bkz. content/tekrarsiz.ts */
  oge?: string[]
}

export interface ChoiceQ extends Base {
  type: 'choice'
  visual?: Visual
  options: Option[]
  answer: number
  layout?: 'tiles' | 'bubbles' | 'wide' | 'kosu' | 'kanat' | 'zipla' | 'harf' | 'firlat' | 'labirent' | 'solucan'
  /** okuma metni (Okuma Hikâyesi) */
  passage?: { title: string; text: string; img?: string; /** dinleme metni: yazı gösterilmez, sesli okunur */ dinle?: boolean }
}

export interface OrderQ extends Base {
  type: 'order'
  img?: string
  /** sıralanacak nesnelerin görseli (ör. boylarına göre dizilecek kalemler) */
  visual?: Visual
  /** doğru sıra */
  pieces: string[]
  /** çeldirici parçalar */
  extra?: string[]
  /** parçalar arası birleştirici: hece için '', kelime için ' ' */
  joiner: string
  /** görsel tema */
  style?: 'train' | 'chain'
}

export interface SortQ extends Base {
  type: 'sort'
  bins: { id: string; label: string; img?: string; color: string }[]
  items: { label: string; img?: string; bin: string }[]
}

/** Eşleştirme: sol sütundaki her öğeyi sağdaki eşiyle eşleştir */
export interface MatchQ extends Base {
  type: 'match'
  pairs: { left: Option; right: Option }[]
}

/** Soru–cevap: çocuk cevabı kendisi üretir (sayı tuş takımı ya da harf klavyesi) */
export interface InputQ extends Base {
  type: 'input'
  visual?: Visual
  answer: string
  /** 'digits' = 0–9; dizi = gösterilecek harf tuşları */
  keys: 'digits' | string[]
  /** cevabın yanında görünen birim (ör. "TL", "tane") */
  unit?: string
}

/** Hafıza oyunu: kartları çevir, eşleri bul */
export interface MemoryQ extends Base {
  type: 'memory'
  pairs: { a: Option; b: Option }[]
}

/** Harfi yaz: parmakla iz sürme (T.Y.1.3.b) */
export interface TraceQ extends Base {
  type: 'trace'
  letter: string
}

/** Balon Patlat (harf oyunu): yükselen balonlardan hedef harfi/heceyi içerenleri patlat */
export interface PopQ extends Base {
  type: 'pop'
  /** hedef harf (balon etiketi bunu içeriyorsa doğru) */
  target: string
  items: string[]
  /** kaç doğru balon patlatılınca biter */
  need: number
  /** doğru balon etiketleri (verilirse hedef-içerme kuralı yerine bu liste kullanılır; ör. sonucu 10 olan işlemler) */
  hits?: string[]
  /** balon üstünde gösterilecek simge (etiket → nesne görseli) */
  imgs?: Record<string, string>
}

/** Kelime Avı (harf oyunu): tabloda yatay/dikey saklanan kelimeleri bul */
export interface SearchQ extends Base {
  type: 'search'
  grid: string[][]
  words: string[]
  /** kelimelerin hücreleri [satır, sütun] */
  placed: { word: string; cells: [number, number][] }[]
}

/** Model Kur (fen): çizimdeki yuvalara doğru etiketleri yerleştir */
export interface ModelQ extends Base {
  type: 'model'
  /** çizim kimliği (src/games/quiz/modeller.tsx) */
  sahne: string
  /** yuva kimliği → doğru etiket */
  yuvalar: { id: string; dogru: string }[]
  /** gösterilecek etiketler (doğrular + çeldiriciler) */
  etiketler: string[]
}

export type Question = ChoiceQ | OrderQ | SortQ | MatchQ | InputQ | MemoryQ | TraceQ | PopQ | SearchQ | ModelQ

/** Etkinlik başındaki kısa konu anlatımı (kitaptaki ÖĞRENELİM kutusu gibi) */
export interface Lesson {
  text: string
  points?: string[]
  visual?: Visual
}
