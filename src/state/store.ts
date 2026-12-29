import type { Cocuk } from '../bulut/kardes'
import type { HaftaOzeti } from '../plan/haftaOzet'
import { haftaBasi, planIsle, type HaftaPlani } from '../plan/plan'
import { yarimYaz, type YarimTur } from '../games/yarimTur'
import { create } from 'zustand'
import { yerelOturumGecerli } from '../bulut/yerelHesap'
import { bulutVar } from '../bulut/ayar'
import type { Rol } from '../bulut/rolKilidi'
import type { Odev, OdevSonuc } from '../odev/odev'
import type { Rapor } from '../odev/rapor'
import type { Grup } from '../odev/tablo'
import { adBenzersiz, KARAKTERLER } from '../yarisma/motor'
import { createJSONStorage, persist } from 'zustand/middleware'
import type { Grade, SubjectId } from '../content/types'
import type { AvatarConfig } from '../characters/avatarTypes'
import { DEFAULT_AVATAR } from '../characters/avatarTypes'
import { updateSkill, type SkillStat } from '../learning/mastery'
import { newlyEarned } from '../rewards/badges'
import { kutuSonucu, kutuyaEkle, type KutuKaydi } from '../kutu/kural'
import type { TaramaKaydi, YarimTarama } from '../tarama/hesap'
import { DEFAULT_LIMITS, dayKey, trimUsage, type Limits } from './screenTime'

export type Screen =
  | { name: 'welcome' }
  /** sınıf seçilince açılacak yer: sonra = ekran, ders = o sınıfın ders yolu (ders o sınıfta yoksa ana sayfa) */
  | { name: 'grade'; sonra?: Screen; ders?: SubjectId }
  /** ana sayfa: eğitim paneli */
  /** MentaDers karşılama sayfası (uygulama bununla açılır) */
  | { name: 'giris'; /** şifre yenileme bağlantısıyla gelindi */ sifre?: boolean; /** açılışta gösterilecek not (ör. geçersiz e-posta bağlantısı) */ bilgi?: string; /** üyelik sayfası açık gelsin */ yeni?: boolean; /** girişten sonra abonelik sayfası açılsın */ yenile?: boolean }
  /** öğretmenin hazırladığı ödevi çözme */
  | { name: 'odev'; id: string }
  | { name: 'panel'; sekme?: 'ana' | 'dersler' | 'plan' | 'gorevler' | 'oyunlar' | 'kitaplar' | 'magazam' | 'abonelik' | 'lab' | 'testler' }
  /** Menta Lab deneyi (src/lab/experimentsData.ts) */
  | { name: 'deney'; id: string }
  /** Soru Kutusu: yanlış yapılan soruların benzerleri (src/kutu/); test: çözme ekranı, ders: yalnızca bu ders */
  | { name: 'soru-kutusu'; test?: boolean; ders?: SubjectId }
  /** Konu tarama testi (src/tarama/): yolun adasındaki no’lu test */
  | { name: 'tarama'; yol: string; ada: string; no: number }
  /** MentaBooks: kitap sayfası, öğretmen mağazası sayfası, yönetici paneli */
  | { name: 'kitap'; id: string }
  | { name: 'magaza'; id: string }
  | { name: 'yonetici' }
  /** uçan adalı keşif dünyası (menüde: Keşifler) */
  | { name: 'world' }
  /** serbest: yol haritasındaki "Serbest Oyunlar"dan gelindi → yalnızca oyun kartları gösterilir */
  | { name: 'subject'; subject: SubjectId; serbest?: boolean }
  | { name: 'game'; gameId: string }
  | { name: 'avatar' }
  | { name: 'parent'; /** sınıf koduyla katılma: şifreden sonra Ayarlar açılır */ sinif?: true }
  /** aile hesabıyla girişten sonra: çocuk mu, veli mi? */
  | { name: 'kim'; bilgi?: string }
  | { name: 'okuma-yazma' }
  | { name: 'harf'; letter: string }
  | { name: 'matematik-yolu' }
  | { name: 'tema'; tema: string }
  | { name: 'hayat-yolu' }
  | { name: 'hb-alan'; alan: string }
  | { name: 'yarisma'; kod?: string; /** arkadaşlarla oyna lobisi: 'lobi' ya da çağrılan arkadaşın adı */ arkadas?: string }
  | { name: 'yol'; yol: string }
  | { name: 'ada'; yol: string; ada: string }
  | { name: 'hazine'; tab?: 'rozet' | 'album' | 'sira' }
  /** dersten bağımsız mola oyunları (XOX, SOS) */
  | { name: 'mola'; oyun: 'xox' | 'sos' | 'birlestir' | 'solo' | 'satranc' | 'kizma' | 'dort'; /** rakip kaşif karakterinin adı (yoksa Fındık) */ rakip?: string }

export type Quality = 'low' | 'medium' | 'high'

export interface Settings {
  voice: boolean
  sfx: boolean
  calm: boolean
  quality: Quality
  /** true: prosedürel 3D dünya, false: boyanmış dünya (varsa) */
  world3d: boolean
}

export interface GameResult {
  best: number
  plays: number
  lastAccuracy: number
}

export interface SessionLog {
  gameId: string
  date: string
  stars: number
  accuracy: number
  seconds: number
}

interface PersistedState {
  nickname: string
  grade: Grade | null
  avatar: AvatarConfig
  stars: number
  coins: number
  xp: number
  gameResults: Record<string, GameResult>
  skills: Record<string, SkillStat>
  sessions: SessionLog[]
  /** Soru Kutusu: ilk denemede yanlış yapılan sorular (en çok 60) ve kutudan öğrenilip çıkan soru sayısı */
  soruKutusu: KutuKaydi[]
  kutuOgrenilen: number
  /** Konu tarama testleri (src/tarama/): test kimliği → son sonuç; yarım kalan testler; zayıf konuların etkinlikleri → doğru oranı (çalışma planına girer) */
  taramalar: Record<string, TaramaKaydi>
  taramaYarim: Record<string, YarimTarama>
  zayif: Record<string, number>
  /** yarım kalan etkinlikler: etkinlik kimliği → kaldığı yer (en çok 12) */
  yarim: Record<string, YarimTur>
  treasures: { day: string; found: string[] }
  settings: Settings
  /** 1. sınıf ilk okuma yazma: öğrenilen son harfin sırası (src/content/letters.ts) */
  letterIdx: number
  /** altınla alınanlar: 'st:<çıkartma>', 'pet:<id>', 'bg:<id>' */
  owned: string[]
  /** kazanılan rozetler → tarih */
  badges: Record<string, string>
  treasureCount: number
  /** haftalık çalışma planları (son 6 hafta; src/plan/plan.ts) */
  planlar: HaftaPlani[]
  /** ödülü alınan görevler: `<görev>:<gün ya da hafta başı>` (son 80) */
  gorevOdul: string[]
  /** arkadaş olunan kaşif karakterleri (ad) — gerçek kişi değildir, veri cihazda kalır */
  arkadaslar: string[]
  /** GELEN arkadaşlık istekleri: sana istek gönderen kaşif karakterleri (ad) — kabul ya da reddedilene kadar kutuda bekler */
  gelenIstekler: string[]
  /** isteklerin en son yenilendiği gün (YYYY-AA-GG): günde bir kez yeni istek gelir */
  istekGunu: string
  /** reddedilen kaşifler: bir süre yeniden istek göndermez (son 12) */
  istekRed: string[]
  /** arkadaş karnesi: kaşif adı → ona karşı galibiyet / mağlubiyet / beraberlik */
  karne: Record<string, { g: number; m: number; b: number }>
  /** üst üste kazanılan oyun sayısı ve en iyi seri */
  galipSeri: number
  enIyiSeri: number
  /** rövanş isteyen kaşifler (son yenildiğin arkadaşlar) */
  rovans: string[]
  /** hesabın türü: öğretmen ödev hazırlar, öğrenci ödevlerini görür, veli yalnızca Ebeveyn Paneli'ni kullanır */
  rol: Rol
  /** giriş yapılan bulut hesabının kimliği (yoksa null: ilerleme yalnızca bu cihazda) */
  hesap: string | null
  /** bu cihazda oynayan çocuk: null = hesabın ilk çocuğu, değilse kardeşin kimliği (src/bulut/kardes.ts) */
  cocuk: string | null
  /** veliye giden haftalık e-postanın sayıları: hafta başı → özet (son iki hafta; src/plan/haftaOzet.ts) */
  haftaOzet: Record<string, HaftaOzeti>
  /** bu cihazda giriş yapılmış mı: sayfa yenilenince giriş sayfasına dönülmez ("Hesaptan çık" ile kapanır) */
  oturum: boolean
  /** bu cihazdaki ödevler (öğretmenin hazırladıkları ve öğrenciye gelenler) */
  odevler: Odev[]
  /** çözülen ödevlerin sonuçları: ödev kimliği → sonuç */
  odevSonuc: Record<string, OdevSonuc>
  /** öğretmenin öğrenci listesi (adlar; yalnızca bu cihazda) */
  ogrenciListesi: string[]
  /** öğretmenin kurduğu gruplar (örn. 4-A): ad + üye adları */
  gruplar: Grup[]
  /** öğretmene gelen ilerleme raporları: küçük harfli takma ad → rapor */
  raporlar: Record<string, Rapor>
  /** turnuva ilerlemesi: `${kategori}-${sınıf}` → geçilen aşama sayısı (0–3) */
  turnuva: Record<string, number>
  /** gün → oynanan saniye (son 14 gün) */
  usage: Record<string, number>
  /** ebeveynin bugün verdiği ek süre; uyku: uyku saati kilidinin açık kalacağı an (ms) */
  extra: { day: string; min: number; uyku?: number }
  /** ebeveyn sınırları (ebeveyn panelinden) */
  limits: Limits
}

interface State extends PersistedState {
  screen: Screen
  history: Screen[]
  /** bağlantıyla gelen ödev/rapor için ekranda gösterilen kısa bildirim (kalıcı değil) */
  bildirim: string | null
  bildir: (m: string | null) => void
  /** takma ad başka bir hesabın çıktı: yeni ad seçtirilir (kalıcı değil) */
  adSor: { ad: string; oneri: string[] } | null
  /** hesaptaki çocuklar; null: bilinmiyor ya da sunucuda kurulmadı (kalıcı değil) */
  cocuklar: Cocuk[] | null
  /** ortasında kesilmeyecek iş sayısı (test, ödev, yarışma): süre kilidi bunlar bitince açılır (bkz. sureKilidi.ts) */
  sureBekle: number
  go: (s: Screen) => void
  back: () => void
  home: () => void
  setGrade: (g: Grade) => void
  setAvatar: (a: AvatarConfig) => void
  setNickname: (n: string) => void
  recordAttempt: (skill: string, correct: boolean) => void
  kutuyaAt: (k: Pick<KutuKaydi, 'gameId' | 'grade' | 'level' | 'q'>) => void
  /** yarım kalan testi saklar; null siler */
  taramaTut: (id: string, y: YarimTarama | null) => void
  /** test bitti: sonuç, zayıf konular ve oturum kaydı; ödül yalnız en iyi sonuç yükselince verilir */
  taramaBitir: (id: string, kayit: TaramaKaydi, zayif: Record<string, number>, yildiz: number, cicek: number) => void
  /** kutudaki soru çözüldü; öğrenilip kutudan çıktıysa true */
  kutuCevap: (id: string, dogru: boolean) => boolean
  /** yarım kalan etkinliği saklar; null: siler */
  yarimTut: (gameId: string, y: YarimTur | null) => void
  finishGame: (r: { gameId: string; stars: number; accuracy: number; seconds: number; coins: number; xp: number }) => void
  findTreasure: (id: string, coins: number) => boolean
  setSetting: <K extends keyof Settings>(k: K, v: Settings[K]) => void
  setLetterIdx: (i: number) => void
  resetProgress: () => void
  /** altınla satın al (yalnızca kazanılmış altın) — yetmezse false */
  buy: (key: string, price: number) => boolean
  /** tamamlanan görevin çiçek ödülünü bir kez verir */
  gorevOdulAl: (anahtar: string, cicek: number) => void
  planlarYaz: (l: HaftaPlani[]) => void
  arkadasDegistir: (ad: string, ekle: boolean) => void
  /** günde bir kez: arkadaş olmayan kaşiflerden yeni istek(ler) kutuya düşer */
  istekleriYenile: (adlar: string[], gun: string) => void
  /** biten oyunu karneye işle: kaşif başına sonuç + genel sonuç (seri için) */
  macSonucu: (kayitlar: [string, 'g' | 'm' | 'b'][], genel: 'g' | 'm' | 'b') => void
  rovansKapat: (ad: string) => void
  /** gelen isteği kabul et (arkadaş olur) ya da reddet */
  istekYanitla: (ad: string, kabul: boolean) => void
  setRol: (r: Rol) => void
  odevEkle: (o: Odev) => void
  odevSil: (id: string) => void
  odevSonucYaz: (id: string, r: OdevSonuc) => void
  /** sınıftan gelen ödevlerle birlikte bütün liste (yeniden eskiye) */
  odevlerYaz: (l: Odev[]) => void
  ogrenciListesiYaz: (l: string[]) => void
  gruplarYaz: (g: Grup[]) => void
  /** raporu kaydeder; öğrenci listede yoksa ekler */
  raporEkle: (r: Rapor) => void
  raporSil: (anahtar: string) => void
  /** silent: kutlama göstermeden ver (ilk açılışta eski ilerlemeden gelen rozetler) */
  checkBadges: (silent?: boolean) => void
  /** gösterilmeyi bekleyen yeni rozetler (kalıcı değil) */
  badgeQueue: string[]
  /** oyun bitince rakip kaşifin kısa tepkisi (kalıcı değil; sabit cümleler) */
  tepki: { ad: string; avatar: string; metin: string; seri: number } | null
  popBadge: () => void
  /** misafir girişi: hiçbir ilerleme kaydedilmez (kalıcı değil; bkz. misafirBasla) */
  misafir: boolean
  addUsage: (sec: number) => void
  /** uyku: uyku saati kilidini bu kadar dakika açar; günlük süre de bittiyse o da uzar */
  grantExtra: (min: number, uyku?: boolean) => void
  setLimits: (p: Partial<Limits>) => void
  turnuvaIlerle: (key: string, asama: number) => void
  /** binaya giriş geçişi: ekranı kaplayan ışık rengi (dünya kaybolurken boşluk görünmesin; kalıcı değil) */
  veil: string | null
  setVeil: (c: string | null) => void
}

const today = () => new Date().toISOString().slice(0, 10)

/** hiç kullanılmamış kayıt (yeni hesap, başka aileye geçiş) */
export const ilkKayit = (): Record<string, unknown> => ({ ...initial })
const initial: PersistedState = {
  nickname: 'Kaşif',
  grade: null,
  avatar: DEFAULT_AVATAR,
  stars: 0,
  coins: 0,
  xp: 0,
  gameResults: {},
  skills: {},
  sessions: [],
  soruKutusu: [],
  kutuOgrenilen: 0,
  yarim: {},
  taramalar: {},
  taramaYarim: {},
  zayif: {},
  treasures: { day: today(), found: [] },
  letterIdx: 11,
  owned: [],
  badges: {},
  treasureCount: 0,
  gorevOdul: [],
  planlar: [],
  arkadaslar: [],
  gelenIstekler: [],
  istekGunu: '',
  istekRed: [],
  karne: {},
  galipSeri: 0,
  enIyiSeri: 0,
  rovans: [],
  rol: 'ogrenci',
  hesap: null,
  cocuk: null,
  haftaOzet: {},
  oturum: false,
  odevler: [],
  odevSonuc: {},
  ogrenciListesi: [],
  gruplar: [],
  raporlar: {},
  turnuva: {},
  usage: {},
  extra: { day: '', min: 0 },
  limits: DEFAULT_LIMITS,
  settings: {
    voice: true,
    sfx: true,
    calm: typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches,
    quality: 'high',
    world3d: false,
  },
}

/* Misafirken cihazdaki kayda dokunulmaz: yalnızca ebeveynin süre ayarı ve bugünkü kullanım süresi işlenir
   (misafir girişi ekran süresi sınırını aşma yolu olmasın). İlerleme yazılmaz. */
let misafirde = false
const MISAFIRDE_YAZILAN = ['usage', 'extra', 'limits'] as const
function kayitYaz(ad: string, metin: string): void {
  if (misafirde) {
    const eski = JSON.parse(localStorage.getItem(ad) ?? 'null') as { state?: Record<string, unknown> } | null
    if (!eski?.state) return
    const yeni = (JSON.parse(metin) as { state: Record<string, unknown> }).state
    for (const k of MISAFIRDE_YAZILAN) eski.state[k] = yeni[k]
    metin = JSON.stringify(eski)
  }
  try {
    localStorage.setItem(ad, metin)
  } catch (e) {
    console.warn('[kayit] cihaza yazılamadı', e) // depolama dolu: oyun sürer, sonraki değişiklikte yeniden denenir
  }
}

/** en çok 40 ödev; görselli ödevler yer kaplar: tarayıcı kaydı (≈5 MB) dolmasın diye toplam 3,5 MB'ı aşınca en eskiler bırakılır */
/** önce çözülmüş ödevler (en eskiden), ancak yetmezse çözülmemişler bırakılır; en yeni ödev hep kalır */
export const odevSigdir = (hepsi: Odev[], sonuc: Record<string, unknown> = {}) => {
  const l = [...hepsi]
  const boy = new Map(l.map((o) => [o.id, JSON.stringify(o).length]))
  let toplam = [...boy.values()].reduce((a, b) => a + b, 0)
  while (l.length > 1 && (l.length > 40 || toplam > 3_500_000)) {
    let i = l.length - 1
    while (i > 0 && !(l[i].id in sonuc)) i--
    const [atilan] = l.splice(i > 0 ? i : l.length - 1, 1)
    toplam -= boy.get(atilan.id) ?? 0
  }
  return l
}
export const useGame = create<State>()(
  persist(
    (set, get) => ({
      ...initial,
      screen: { name: 'welcome' },
      history: [],
      misafir: false,
      bildirim: null,
      adSor: null,
      cocuklar: null,
      sureBekle: 0,
      bildir: (m) => set({ bildirim: m }),
      badgeQueue: [],
      tepki: null,
      veil: null,
      setVeil: (c) => set({ veil: c }),
      go: (s) => set((st) => ({ history: [...st.history, st.screen].slice(-20), screen: s })),
      back: () =>
        set((st) => {
          const h = [...st.history]
          const prev = h.pop() ?? { name: 'panel' as const }
          return { screen: prev, history: h }
        }),
      home: () => set({ screen: { name: 'panel' }, history: [] }),
      setGrade: (g) => set({ grade: g }),
      setAvatar: (a) => set({ avatar: a }),
      // ad benzersiz olmalı: bir kaşif karakteriyle aynıysa sonuna sayı eklenir (sıralamada ve aramada karışmasın)
      setNickname: (n) => set({ nickname: adBenzersiz(n.slice(0, 16), KARAKTERLER.map((k) => k.ad)).slice(0, 16) }),
      recordAttempt: (skill, correct) =>
        set((st) => ({ skills: { ...st.skills, [skill]: updateSkill(st.skills[skill], correct) } })),
      kutuyaAt: (k) => set((st) => (st.rol !== 'ogrenci' ? {} : { soruKutusu: kutuyaEkle(st.soruKutusu, k) })),
      kutuCevap: (id, dogru) => {
        const { kutu, ogrenildi } = kutuSonucu(get().soruKutusu, id, dogru)
        set((st) => ({ soruKutusu: kutu, kutuOgrenilen: st.kutuOgrenilen + (ogrenildi ? 1 : 0) }))
        return ogrenildi
      },
      taramaTut: (id, y) => set((st) => {
        const { [id]: _, ...kalan } = st.taramaYarim
        return { taramaYarim: y ? { ...kalan, [id]: y } : kalan }
      }),
      taramaBitir: (id, kayit, zayif, yildiz, cicek) => {
        const { [id]: _, ...taramaYarim } = get().taramaYarim
        const n = Object.values(kayit.konular).reduce((a, [, x]) => a + x, 0)
        set((st) => ({
          taramalar: { ...st.taramalar, [id]: kayit },
          taramaYarim,
          zayif,
          stars: st.stars + yildiz,
          coins: st.coins + cicek,
          sessions: [...st.sessions, { gameId: `tarama:${id}`, date: kayit.tarih, stars: yildiz, accuracy: kayit.dogru / n, seconds: kayit.sn }].slice(-100),
        }))
        get().checkBadges()
      },
      yarimTut: (id, y) => set((st) => (y || st.yarim[id] ? { yarim: yarimYaz(st.yarim, id, y) } : {})),
      finishGame: ({ gameId, stars, accuracy, seconds, coins, xp }) => {
        set((st) => {
          const prev = st.gameResults[gameId]
          return {
            stars: st.stars + stars,
            coins: st.coins + coins,
            xp: st.xp + xp,
            gameResults: {
              ...st.gameResults,
              [gameId]: { best: Math.max(prev?.best ?? 0, stars), plays: (prev?.plays ?? 0) + 1, lastAccuracy: accuracy },
            },
            sessions: [...st.sessions, { gameId, date: new Date().toISOString(), stars, accuracy, seconds }].slice(-100),
            planlar: planIsle(st.planlar, gameId, haftaBasi()),
            // testte zayıf çıkan konu etkinliğinde düzelince zayıflıktan çıkar
            ...(accuracy >= 0.8 && gameId in st.zayif ? { zayif: Object.fromEntries(Object.entries(st.zayif).filter(([k]) => k !== gameId)) } : {}),
          }
        })
        get().checkBadges()
      },
      findTreasure: (id, coins) => {
        const st = get()
        const t = st.treasures.day === today() ? st.treasures : { day: today(), found: [] }
        if (t.found.includes(id)) return false
        set({ treasures: { day: t.day, found: [...t.found, id] }, coins: st.coins + coins, treasureCount: st.treasureCount + 1 })
        get().checkBadges()
        return true
      },
      setSetting: (k, v) => set((st) => ({ settings: { ...st.settings, [k]: v } })),
      setLetterIdx: (i) => {
        set({ letterIdx: i })
        get().checkBadges()
      },
      setRol: (r) => set({ rol: r }),
      // aynı kimlikli ödev yeniden gelirse yerine yazılır (bağlantıya iki kez dokunma); en çok 40 ödev tutulur
      odevEkle: (o) =>
        set((st) => {
          return { odevler: odevSigdir([o, ...st.odevler.filter((x) => x.id !== o.id)], st.odevSonuc) }
        }),
      odevlerYaz: (l) => set((st) => ({ odevler: odevSigdir(l, st.odevSonuc) })),
      odevSil: (id) => set((st) => ({ odevler: st.odevler.filter((x) => x.id !== id) })),
      odevSonucYaz: (id, r) => set((st) => ({ odevSonuc: { ...st.odevSonuc, [id]: r } })),
      ogrenciListesiYaz: (l) => set({ ogrenciListesi: l.slice(0, 60) }),
      gruplarYaz: (g) => set({ gruplar: g.slice(0, 12) }),
      raporEkle: (r) =>
        set((st) => {
          const k = r.ad.toLocaleLowerCase('tr').trim()
          const var_ = st.ogrenciListesi.some((x) => x.toLocaleLowerCase('tr').trim() === k)
          return { raporlar: { ...st.raporlar, [k]: r }, ogrenciListesi: var_ ? st.ogrenciListesi : [...st.ogrenciListesi, r.ad].slice(0, 60) }
        }),
      raporSil: (k) => set((st) => ({ raporlar: Object.fromEntries(Object.entries(st.raporlar).filter(([a]) => a !== k)) })),
      arkadasDegistir: (ad, ekle) => set((st) => ({ arkadaslar: ekle ? [...new Set([...st.arkadaslar, ad])] : st.arkadaslar.filter((x) => x !== ad), gelenIstekler: st.gelenIstekler.filter((x) => x !== ad) })),
      istekleriYenile: (adlar, gun) => set((st) => ({ istekGunu: gun, gelenIstekler: [...new Set([...st.gelenIstekler, ...adlar])].filter((x) => !st.arkadaslar.includes(x)).slice(0, 6) })),
      macSonucu: (kayitlar, genel) =>
        set((st) => {
          const karne = { ...st.karne }
          let rovans = st.rovans
          for (const [ad, s] of kayitlar) {
            const k = karne[ad] ?? { g: 0, m: 0, b: 0 }
            karne[ad] = { ...k, [s]: k[s] + 1 }
            if (s === 'm' && st.arkadaslar.includes(ad)) rovans = [...rovans.filter((x) => x !== ad), ad].slice(-4)
            if (s === 'g') rovans = rovans.filter((x) => x !== ad)
          }
          const galipSeri = genel === 'g' ? st.galipSeri + 1 : genel === 'm' ? 0 : st.galipSeri
          return { karne, rovans, galipSeri, enIyiSeri: Math.max(st.enIyiSeri, galipSeri) }
        }),
      rovansKapat: (ad) => set((st) => ({ rovans: st.rovans.filter((x) => x !== ad) })),
      istekYanitla: (ad, kabul) =>
        set((st) => ({
          gelenIstekler: st.gelenIstekler.filter((x) => x !== ad),
          arkadaslar: kabul ? [...new Set([...st.arkadaslar, ad])] : st.arkadaslar,
          istekRed: kabul ? st.istekRed : [...st.istekRed.filter((x) => x !== ad), ad].slice(-12),
        })),
      planlarYaz: (planlar) => set({ planlar }),
      gorevOdulAl: (anahtar, cicek) => {
        const st = get()
        if (st.gorevOdul.includes(anahtar)) return
        set({ coins: st.coins + cicek, gorevOdul: [...st.gorevOdul, anahtar].slice(-80) })
      },
      buy: (key, price) => {
        const st = get()
        if (st.owned.includes(key)) return true
        if (st.coins < price) return false
        set({ coins: st.coins - price, owned: [...st.owned, key] })
        get().checkBadges()
        return true
      },
      checkBadges: (silent = false) => {
        const st = get()
        const won = newlyEarned(
          { grade: st.grade, stars: st.stars, letterIdx: st.letterIdx, sessions: st.sessions, gameResults: st.gameResults, owned: st.owned, treasureCount: st.treasureCount },
          st.badges,
        )
        if (!won.length) return
        const date = new Date().toISOString()
        set({
          badges: { ...st.badges, ...Object.fromEntries(won.map((b) => [b.id, date])) },
          coins: st.coins + won.reduce((a, b) => a + b.reward, 0),
          badgeQueue: silent ? st.badgeQueue : [...st.badgeQueue, ...won.map((b) => b.id)],
        })
      },
      popBadge: () => set((st) => ({ badgeQueue: st.badgeQueue.slice(1) })),
      addUsage: (sec) =>
        set((st) => {
          const d = dayKey()
          return { usage: trimUsage({ ...st.usage, [d]: (st.usage[d] ?? 0) + sec }, d) }
        }),
      grantExtra: (min, uyku) =>
        set((st) => {
          const d = dayKey()
          const eski = st.extra.day === d ? st.extra.min : 0
          if (!uyku) return { extra: { ...st.extra, day: d, min: eski + min } }
          const kalan = st.limits.dailyMin > 0 ? st.limits.dailyMin + eski - (st.usage[d] ?? 0) / 60 : Infinity
          return { extra: { day: d, min: eski + Math.max(0, Math.ceil(min - kalan)), uyku: Date.now() + min * 60_000 } }
        }),
      setLimits: (p) => set((st) => ({ limits: { ...st.limits, ...p } })),
      turnuvaIlerle: (key, asama) => set((st) => ({ turnuva: { ...st.turnuva, [key]: Math.max(st.turnuva[key] ?? 0, asama) } })),
      // sıfırlama yalnız ilerlemeyi siler: hesap, takma ad, resim, ayarlar, ebeveyn sınırları, bugünkü süre ve verilen ödevler kalır
      resetProgress: () =>
        set((st) => ({
          ...initial, hesap: st.hesap, cocuk: st.cocuk, oturum: st.oturum, rol: st.rol, nickname: st.nickname, avatar: st.avatar, settings: st.settings, limits: st.limits, usage: st.usage, extra: st.extra,
          odevler: st.odevler, ogrenciListesi: st.ogrenciListesi, gruplar: st.gruplar, raporlar: st.raporlar, screen: { name: 'grade' }, history: [], badgeQueue: [],
        })),
    }),
    {
      name: 'minik-kasifler-v1',
      storage: createJSONStorage(() => {
        const depo = localStorage
        return { getItem: (ad) => depo.getItem(ad), setItem: kayitYaz, removeItem: (ad) => depo.removeItem(ad) }
      }),
      // yalnızca veri alanlarını sakla (ekran/geçmiş kalıcı değil)
      partialize: (st) => {
        const out: Record<string, unknown> = {}
        for (const k of Object.keys(initial)) out[k] = (st as unknown as Record<string, unknown>)[k]
        return out as unknown as PersistedState
      },
    },
  ),
)

/** açılışta gösterilecek ekran: ana sayfa (sınıf seçilmediyse sınıf seçimi) */
export const evEkrani = (): Screen => {
  const s = useGame.getState()
  return s.grade !== null ? { name: 'panel' } : { name: 'grade' }
}
/** e-posta ve şifreyle girişten sonra: aile hesabında “Kim giriyor?”, öğretmende ana sayfa */
export const girisEkrani = (): Screen => (useGame.getState().rol === 'ogrenci' ? { name: 'kim' } : evEkrani())

/** Hesapsız deneme: boş bir ilerlemeyle başlar. Cihazdaki kayıt olduğu gibi durur; çıkınca ya da sayfa yenilenince geri gelir. */
export function misafirBasla(sonra?: Screen, ders?: SubjectId): void {
  misafirde = true
  const { limits, usage, extra, settings } = useGame.getState()
  useGame.setState({ ...initial, limits, usage, extra, settings, nickname: 'Misafir', oturum: true, misafir: true, screen: { name: 'grade', sonra, ders }, history: [], badgeQueue: [] })
}
/** Misafirin yaptıklarını atar, cihazdaki kaydı geri yükler (ekranı değiştirmez) */
export function misafirBitir(): void {
  if (!misafirde) return
  // süre alanları misafirken de cihaza yazılır: varsayılana dönerlerse ailenin süre sınırı silinirdi
  const { limits, usage, extra } = useGame.getState()
  useGame.setState({ ...initial, limits, usage, extra, misafir: false, history: [], badgeQueue: [] })
  misafirde = false
  void useGame.persist.rehydrate() // localStorage eşzamanlı okunur
}

/** Misafirlikten çıkar, üyelik sayfasına götürür */
export function misafirdenCik(bilgi?: string) {
  misafirBitir()
  useGame.setState({ oturum: false, screen: { name: 'giris', yeni: true, bilgi }, history: [] })
}

// açılış: kayıtlı sınıf varsa doğrudan ana sayfa (eğitim paneli), yoksa sınıf seçimi (eski adalı karşılama ekranı atlanır)
{
  // hesap sunucusu bağlı değilken: açık görünen oturum bu cihazda açılmış gerçek bir hesaba ait değilse geçersizdir
  // (eski sürümde doğrulanmadan açılmış oturumlar yeniden giriş ister; ilerleme silinmez)
  if (!bulutVar && useGame.getState().oturum && !yerelOturumGecerli()) useGame.setState({ oturum: false })
  // kısa süre denenen ayrı veli hesabı artık aile hesabıdır
  if ((useGame.getState().rol as string) === 'veli') useGame.setState({ rol: 'ogrenci' })
  const s0 = useGame.getState()
  useGame.setState({ screen: s0.oturum ? evEkrani() : { name: 'giris' } })
}

// yalnızca geliştirme: uçtan uca testler durumu doğrudan ayarlayabilsin (üretim derlemesinde yok)
if (import.meta.env.DEV && typeof window !== 'undefined') (window as unknown as { __mkStore: typeof useGame }).__mkStore = useGame
