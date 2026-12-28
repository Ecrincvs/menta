/**
 * GERÇEK HESAP + BULUT EŞİTLEME (Supabase) — e-posta/şifreyle giriş; ilerleme hesaba bağlı saklanır,
 * aynı e-postayla başka cihazdan girince kaldığı yerden devam eder.
 *
 * Yapılandırma: .env.local içinde VITE_SUPABASE_URL ve VITE_SUPABASE_ANON_KEY (bkz. docs/bulut/KURULUM.md).
 * İkisi de yoksa bulut kapalıdır: uygulama eskisi gibi yalnızca bu cihazdaki kayıtla çalışır.
 * Anon anahtar herkese açık olacak biçimde tasarlanmıştır; veriyi satır güvenliği (RLS) korur:
 * her hesap yalnızca kendi satırını okuyup yazabilir (docs/bulut/kurulum.sql).
 */
import { bulutVar } from './ayar'
import { birlestir, izle, type Iz } from './birlestir'
import { epostaDenetle, sifreDenetle, yerelHesaplariSil } from './yerelHesap'
import type { SupabaseClient } from '@supabase/supabase-js'
import { ilkKayit, misafirBitir, useGame } from '../state/store'
import { kayitli, suz } from '../state/yedek'
import { ODEME_ACIK } from '../odeme/ayar'
import { rolDenetle, rolOku, serbestMi, yerelRol, yerelRolYaz, type Rol } from './rolKilidi'

const URL_ = import.meta.env.VITE_SUPABASE_URL as string | undefined
const ANAHTAR = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined
export { bulutVar }

let istemci: Promise<SupabaseClient> | null = null
/** istemci ilk gerektiğinde yüklenir (açılış paketini büyütmez) */
const al = (): Promise<SupabaseClient> => (istemci ??= import('@supabase/supabase-js').then((m) => m.createClient(URL_!, ANAHTAR!)).catch((e) => {
  istemci = null // internet yokken yüklenemedi: sonraki denemede yeniden istenir
  throw e
}))
/** MentaBooks gibi diğer bölümler aynı oturumu kullanır (yalnızca bulutVar doğruyken çağır) */
export const bulutIstemci = al

export interface Sonuc {
  ok: boolean
  hata?: string
  /** hesap açıldı (ya da açık) ama e-postadaki onay bağlantısına dokunulmalı */
  onayGerek?: boolean
  /** sunucu yeni kod için bu kadar saniye bekletiyor (az önce gönderilen kod geçerlidir) */
  bekle?: number
  /** kod doğrulandı (oturum açık) ama hesabın şifresi henüz belirlenmedi: içeri almadan önce şifre sorulmalı */
  sifreGerek?: boolean
  /** hesabın türü bilinmiyor (eski hesap) ya da birden çok türle girebiliyor: kullanıcıya sorulmalı */
  rolGerek?: boolean
  /** oturum yok (süresi dolmuş / başka yerden çıkılmış): baştan giriş gerekir */
  oturumYok?: boolean
}

/** giriş sayfasının yarım kalan kod/şifre adımı (sayfa yenilense de geri gelir) */
export const BEKLEYEN_ANAHTAR = 'mk-kod-bekleyen'
/**
 * ÇIKIŞ KAYDI — “Hesaptan çık”a basıldığı an yazılır, yeni girişte silinir. Sunucudaki çıkış internet ister ve gecikebilir;
 * o sırada sayfa yenilenirse cihazda kalan eski oturum şifresiz içeri almasın.
 */
const CIKILDI = 'mk-cikildi'
function cikildiYaz(v: boolean) {
  try {
    if (v) localStorage.setItem(CIKILDI, '1')
    else localStorage.removeItem(CIKILDI)
  } catch {
    /* depolama kapalı */
  }
}
function cikildiMi(): boolean {
  try {
    return localStorage.getItem(CIKILDI) === '1'
  } catch {
    return false
  }
}
/**
 * BENİ HATIRLA — işaretsiz girişte oturum tarayıcı kapanınca biter (okuldaki ortak bilgisayar).
 * Çerez süresizdir: bütün sekmelerde ortaktır, tarayıcı kapanınca kendiliğinden silinir; çerez yoksa oturum kabul edilmez.
 */
const HATIRLAMA = 'mk-hatirlama'
export function hatirlaYaz(hatirla: boolean) {
  try {
    if (hatirla) localStorage.removeItem(HATIRLAMA)
    else localStorage.setItem(HATIRLAMA, '1')
    document.cookie = `${HATIRLAMA}=1; path=/; SameSite=Lax${hatirla ? '; max-age=0' : ''}`
  } catch {
    /* depolama kapalı */
  }
}
function hatirlamaBitti(): boolean {
  try {
    return localStorage.getItem(HATIRLAMA) === '1' && !document.cookie.includes(`${HATIRLAMA}=1`)
  } catch {
    return false
  }
}
/** kodla doğrulanmış ama şifresi belirlenmemiş oturum var mı */
function sifreBekleniyor(): boolean {
  try {
    return (JSON.parse(localStorage.getItem(BEKLEYEN_ANAHTAR) ?? 'null') as { adim?: string } | null)?.adim === 'sifreOlustur'
  } catch {
    return false
  }
}

/** "you can only request this after 27 seconds" → 27 */
export function beklemeSuresi(e: unknown): number | undefined {
  const m = typeof e === 'object' && e && 'message' in e ? String((e as { message: unknown }).message).match(/after (\d+) seconds?/i) : null
  return m ? Number(m[1]) : undefined
}

/** sitenin herkese açık adresi: e-postadaki bağlantılar buraya döner (.env içinde VITE_SITE_URL ile değiştirilebilir) */
export const SITE_ADRESI = ((import.meta.env.VITE_SITE_URL as string | undefined) || 'https://mentaders.com/').replace(/\/?$/, '/')

/** sunucu hata iletilerini çocuğun/velinin anlayacağı Türkçeye çevirir */
export function hataYazi(e: unknown): string {
  const m = (e instanceof Error ? e.message : typeof e === 'object' && e && 'message' in e ? String((e as { message: unknown }).message) : String(e)).toLowerCase()
  // önce sunucunun hata kodu (metinden güvenilir): https://supabase.com/docs/guides/auth/debugging/error-codes
  const kod = typeof e === 'object' && e && 'code' in e ? String((e as { code: unknown }).code ?? '') : ''
  const KODLAR: Record<string, string> = {
    invalid_credentials: 'E-posta ya da şifre yanlış.',
    email_not_confirmed: 'E-postan henüz onaylanmamış. E-postana gelen 6 haneli kodu yaz.',
    user_already_exists: 'Bu e-postayla zaten bir hesap var. “Üye Girişi”nden gir.',
    email_exists: 'Bu e-postayla zaten bir hesap var. “Üye Girişi”nden gir.',
    weak_password: 'Bu şifre çok zayıf. Harf ve rakam karışık, en az 8 karakterlik bir şifre seç.',
    same_password: 'Yeni şifren eskisinden farklı olmalı.',
    otp_expired: 'Kod yanlış ya da süresi dolmuş. Kodu kontrol et ya da “Kodu tekrar gönder”e dokun.',
    otp_disabled: 'Kodla giriş şu an kapalı. Lütfen bize yaz: dersmenta@gmail.com',
    over_email_send_rate_limit: 'Kodu az önce gönderdik. E-postana (gereksiz klasörüne de) bak; gelmediyse sayaç bitince “Kodu tekrar gönder”e dokun.',
    over_request_rate_limit: 'Çok fazla deneme yapıldı. Biraz bekleyip yeniden dene.',
    email_address_invalid: 'E-posta adresi geçerli görünmüyor.',
    email_address_not_authorized: 'Bu adrese şu an e-posta gönderilemiyor. Lütfen bize yaz: dersmenta@gmail.com',
    signup_disabled: 'Yeni hesap açma şu an kapalı.',
    user_not_found: 'Bu e-postayla bir hesap bulunamadı. “Hemen Üye Ol”a dokun.',
    session_not_found: 'Oturumun sona ermiş. Yeniden giriş yap.',
  }
  if (KODLAR[kod]) return KODLAR[kod]
  if (m.includes('invalid login')) return 'E-posta ya da şifre yanlış.'
  if (m.includes('already registered') || m.includes('already been registered')) return 'Bu e-postayla zaten bir hesap var. “Üye Girişi”nden gir.'
  if (m.includes('not confirmed')) return 'E-postan henüz onaylanmamış. E-postana gelen 6 haneli kodu yaz.'
  if (m.includes('password') && m.includes('characters') && m.includes('at least 6')) return 'Şifre en az 6 karakter olmalı.'
  if (m.includes('password') && (m.includes('least') || m.includes('weak') || m.includes('short') || m.includes('should contain'))) return 'Bu şifre çok zayıf. Harf ve rakam karışık, en az 8 karakterlik bir şifre seç.'
  if (m.includes('valid email') || m.includes('invalid email') || m.includes('invalid format')) return 'E-posta adresi geçerli görünmüyor.'
  if (m.includes('rate limit') || m.includes('too many') || m.includes('security purposes')) return 'Çok fazla deneme yapıldı. Biraz bekleyip yeniden dene.'
  if (m.includes('expired') || m.includes('invalid') && (m.includes('otp') || m.includes('token'))) return 'Kod yanlış ya da süresi dolmuş. Kodu kontrol et ya da “Kodu tekrar gönder”e dokun.'
  if (m.includes('sending') && m.includes('email')) return 'Onay e-postası şu an gönderilemedi. Biraz sonra yeniden dene; düzelmezse bize yaz: dersmenta@gmail.com'
  if (m.includes('fetch') || m.includes('network') || m.includes('load failed')) return 'İnternete bağlanılamadı. Bağlantını kontrol et.'
  // tanınmayan hata: nedenini bulabilmek için kısa kodu göster ve konsola yaz
  console.warn('[hesap] tanınmayan hata', kod, m)
  const iz = (kod || m.replace(/[^a-z0-9 ]/g, '').trim().split(/\s+/).slice(0, 4).join('_')).slice(0, 40)
  return `İşlem yapılamadı. Biraz sonra yeniden dene.${iz ? ` (${iz})` : ''}`
}

/* ---------------------------------------------------------------- eşitleme */
let aktif: string | null = null
let zaman: ReturnType<typeof setTimeout> | undefined
/** yalnız oynama süresi değiştiyse kayıt beş saniyede bir değil, üç dakikada bir gönderilir */
let sureZaman: ReturnType<typeof setTimeout> | undefined
const SURE_ARA = 180_000
/** gönderilmeyi bekleyen ilk değişikliğin anı: oyun sürerken arka arkaya gelen değişiklikler gönderimi sonsuza dek ertelemesin */
let bekleyenAn = 0
let sonGonderilen = ''
/** buluttaki satırın bildiğimiz son değişiklik anı; null = satır henüz yok */
let sonGuncel: string | null = null
let dinleniyor = false
/** her giriş/çıkışta artar: beklerken hesap değiştiyse eski isteğin sonucu kullanılmaz */
let nesil = 0
/**
 * SON ORTAK HÂL — buluttaki kaydın bu cihazın bildiği son hâlinin izi, cihazda saklanır. İnternetsiz oynanan ilerleme,
 * uygulama kapanıp açılsa da bununla ayırt edilir ve buluttakinin altında kaybolmaz.
 */
const ORTAK = 'mk-son-esitleme'
function ortakYaz(uid: string, veri: Record<string, unknown>) {
  try {
    localStorage.setItem(ORTAK, JSON.stringify({ uid, iz: izle(veri) }))
  } catch {
    /* depolama dolu ya da kapalı */
  }
}
function ortakOku(uid: string): Iz {
  try {
    const o = JSON.parse(localStorage.getItem(ORTAK) ?? 'null') as { uid?: string; iz?: Iz } | null
    return o?.uid === uid && o.iz ? o.iz : {}
  } catch {
    return {}
  }
}
const ayniAn = (a: string | null, b: string | null) => (a && b ? Date.parse(a) === Date.parse(b) : a === b)

/** açık çocuk: null = hesabın ilk çocuğu (ilerleme tablosu), değilse kardeşin kimliği (kardesler tablosu; bkz. kardes.ts) */
let aktifCocuk: string | null = null
const yer = (cocuk: string | null) => (cocuk ? { tablo: 'kardesler', alan: 'id' } : { tablo: 'ilerleme', alan: 'user_id' })
const izAdi = (uid: string, cocuk: string | null) => (cocuk ? `${uid}/${cocuk}` : uid)

/** buluttaki kaydı bu cihaza yükler; kayıt yoksa false. Bu cihazda değişip henüz gönderilmemiş alanlar kaybolmaz */
async function cek(uid: string, cocuk = aktifCocuk): Promise<boolean> {
  const benim = nesil
  const b = await al()
  const { data, error } = await b.from(yer(cocuk).tablo).select('veri,guncel').eq(yer(cocuk).alan, cocuk ?? uid).maybeSingle()
  if (error) throw error
  if (benim !== nesil) throw new Error('hesap değişti')
  const gelen = data?.veri as Record<string, unknown> | undefined
  if (!data || !gelen || typeof gelen !== 'object' || !Object.keys(gelen).length) return false
  // cihazdaki kayıt başka hesabın ya da kardeşinse hiçbir alanı buna taşınmaz: boş kayıttan başlanır
  const bizim = useGame.getState().hesap === uid && useGame.getState().cocuk === cocuk
  const yerel: Record<string, unknown> = bizim ? { ...ilkKayit(), ...kayitli() } : ilkKayit()
  const uzak = suz(gelen, yerel, true)
  const temel = bizim ? ortakOku(izAdi(uid, cocuk)) : {}
  sonGuncel = data.guncel as string
  // iki cihazın yeni ortak hâli buluttaki kayıttır; bizde ondan farklı kalan alanlar sıradaki gönderimde yazılır
  sonGonderilen = JSON.stringify({ ...yerel, ...uzak, hesap: uid, cocuk })
  const { rol, oturum } = useGame.getState()
  useGame.setState({ ...(bizim ? {} : { ...yerel, rol, oturum, badgeQueue: [], adSor: null }), ...birlestir(temel, yerel, uzak), hesap: uid, cocuk } as never)
  ortakYaz(izAdi(uid, cocuk), uzak)
  return true
}

/**
 * Değişiklikleri buluta yazar. Yazma koşulludur: satır, bizim bildiğimiz son hâlindeyse güncellenir.
 * Başka bir cihaz arada daha yeni bir kayıt yazdıysa onun üstüne YAZILMAZ; o kayıt alınır, bu cihazın değişiklikleriyle
 * birleştirilir (birlestir.ts) ve yeniden gönderilir.
 */
export async function simdiGonder(): Promise<void> {
  try {
    await gonder(0)
  } catch {
    /* çevrimdışı: değişiklikler cihazda durur, sonraki denemede gider */
  }
}
async function gonder(deneme: number): Promise<void> {
  clearTimeout(zaman)
  clearTimeout(sureZaman)
  sureZaman = undefined
  bekleyenAn = 0
  const uid = aktif, cocuk = aktifCocuk, benim = nesil
  if (!uid) return
  const veri = kayitli()
  const metin = JSON.stringify(veri)
  if (metin === sonGonderilen) return
  const b = await al()
  if (benim !== nesil) return
  const yeni = new Date().toISOString()
  if (sonGuncel === null) {
    const { error } = await b.from('ilerleme').upsert({ user_id: uid, veri, guncel: yeni })
    if (error || benim !== nesil) return
  } else {
    const { data, error } = await b.from(yer(cocuk).tablo).update({ veri, guncel: yeni }).eq(yer(cocuk).alan, cocuk ?? uid).eq('guncel', sonGuncel).select(yer(cocuk).alan)
    if (error || benim !== nesil) return
    if (!data || data.length === 0) {
      // birleşen kayıt yeniden gönderilir; yine çakışırsa sonraki değişiklikte denenir
      if ((await cek(uid)) && deneme < 3) await gonder(deneme + 1)
      return
    }
  }
  sonGuncel = yeni
  sonGonderilen = metin
  ortakYaz(izAdi(uid, cocuk), veri)
}

/** öne gelince: başka cihazda ilerleme olduysa onu al */
async function yenilikVarMi(): Promise<void> {
  const uid = aktif, cocuk = aktifCocuk, benim = nesil
  if (!uid) return
  try {
    const b = await al()
    const { data } = await b.from(yer(cocuk).tablo).select('guncel').eq(yer(cocuk).alan, cocuk ?? uid).maybeSingle()
    if (data && benim === nesil && !ayniAn(data.guncel as string, sonGuncel)) await cek(uid)
  } catch {
    /* çevrimdışı: sonraki denemede */
  }
}

/**
 * Girişten sonra: hesabın buluttaki kaydı varsa bu cihaza yüklenir. Yoksa (yeni hesap) bu cihazdaki
 * hesapsız ilerleme hesaba aktarılır; cihazdaki ilerleme BAŞKA bir hesaba aitse sıfırdan başlanır.
 */
async function esitle(uid: string, takmaAd?: string): Promise<void> {
  aktif = null
  const benim = ++nesil
  sonGuncel = null
  misafirBitir() // misafirin yaptıkları hesaba karışmaz
  const st = useGame.getState()
  aktifCocuk = st.hesap === uid ? st.cocuk : null
  let geldi = await cek(uid)
  if (!geldi && aktifCocuk) {
    // bu cihazda açık olan kardeş başka cihazdan silinmiş: ilk çocuğa dönülür
    aktifCocuk = null
    geldi = await cek(uid)
  }
  if (!geldi) {
    // cihazdaki ilerleme başka ailenin: yeni hesap boş başlar
    if (st.hesap && st.hesap !== uid) useGame.setState({ ...ilkKayit(), rol: st.rol, settings: st.settings, oturum: st.oturum, badgeQueue: [] })
    useGame.setState({ hesap: uid })
    // kayıtta yazılan takma ad (onay bağlantısıyla dönüldüğünde form artık yoktur)
    if (takmaAd) useGame.getState().setNickname(takmaAd)
    sonGonderilen = ''
  }
  if (benim !== nesil) return
  aktif = uid
  if (!dinleniyor) {
    dinleniyor = true
    // son değişiklikten 4 sn sonra, en geç 20 saniyede bir toplu gönder; sekme arka plana geçerken bekletmeden gönder
    const alanlar = Object.keys(ilkKayit()) as (keyof ReturnType<typeof useGame.getState>)[]
    useGame.subscribe((s, o) => {
      if (!aktif) return
      const degisen = alanlar.filter((k) => s[k] !== o[k])
      if (!degisen.length) return
      if (degisen.every((k) => k === 'usage')) {
        sureZaman ??= setTimeout(() => void simdiGonder(), SURE_ARA)
        return
      }
      clearTimeout(zaman)
      bekleyenAn ||= Date.now()
      zaman = setTimeout(() => void simdiGonder(), Math.max(0, Math.min(4000, bekleyenAn + 20_000 - Date.now())))
    })
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') void simdiGonder()
      else void yenilikVarMi()
    })
    window.addEventListener('focus', () => void yenilikVarMi())
    window.addEventListener('online', () => void simdiGonder())
  }
  await simdiGonder()
  if (benim === nesil) void adiSahiplen()
}

/** aynı hesapta başka çocuğa geçer. Açık çocuğun kaydı önce gönderilir; gönderilemezse geçilmez ki ilerlemesi kaybolmasın */
export async function cocugaGec(cocuk: string | null): Promise<Sonuc> {
  if (useGame.getState().cocuk === cocuk) return { ok: true }
  const uid = aktif, YOK = { ok: false, hata: 'Geçiş için internet gerekiyor. Bağlantını kontrol edip yeniden dene.' }
  if (!uid) return YOK
  await simdiGonder()
  if (aktif !== uid || JSON.stringify(kayitli()) !== sonGonderilen) return YOK
  const eski = { cocuk: aktifCocuk, sonGuncel, sonGonderilen }
  aktif = null
  const benim = ++nesil
  try {
    if (!(await cek(uid, cocuk))) throw new Error('kayıt yok')
  } catch {
    if (benim === nesil) { sonGuncel = eski.sonGuncel; sonGonderilen = eski.sonGonderilen; aktif = uid }
    return YOK
  }
  if (benim !== nesil) return YOK
  aktifCocuk = cocuk
  aktif = uid
  void adiSahiplen()
  return { ok: true }
}

/** aile hesabının takma adını sunucuda ayırtır; ad başka hesabınsa yeni ad seçtirilir (bileşen: AdSecimi) */
async function adiSahiplen(): Promise<void> {
  const st = useGame.getState()
  if (st.rol === 'ogretmen' || st.nickname === ilkKayit().nickname) return
  const { adAyirt } = await import('./takmaAd')
  const r = await adAyirt(st.nickname)
  if (!r.ok && r.alinmis && aktif && useGame.getState().nickname === st.nickname) useGame.setState({ adSor: { ad: st.nickname, oneri: r.oneri } })
}

/* ---------------------------------------------------------------- hesap işlemleri */
/**
 * Onay ve şifre yenileme e-postalarındaki bağlantının döneceği adres.
 * E-posta çoğu zaman başka bir cihazda (velinin telefonu) açılır: bağlantı yalnızca herkese açık bir
 * https adresine dönebilir. Telefon uygulaması (Capacitor, adresi "localhost"), geliştirme sunucusu
 * (localhost) ve okuldaki sınıf sunucusu (yerel ağ IP'si) bu yüzden siteye yönlendirilir.
 * NOT: Supabase → Authentication → URL Configuration → Redirect URLs listesinde bu adres yoksa sunucu
 * bağlantıyı Site URL'ye çevirir (bkz. docs/bulut/KURULUM.md).
 */
export function donusAdresi(): string {
  if ('Capacitor' in window || location.protocol !== 'https:') return SITE_ADRESI
  const h = location.hostname
  const yerel = h === 'localhost' || h.endsWith('.local') || /^(127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|\[?::1)/.test(h)
  return yerel ? SITE_ADRESI : location.origin + location.pathname
}

/** rol verilmezse hesabın kendi türü kullanılır; bilinmiyorsa { rolGerek } döner */
export async function girisYap(eposta: string, sifre: string, rol: Rol | null = null): Promise<Sonuc> {
  try {
    const e = epostaDenetle(eposta)
    if (!e.ok) return e
    const b = await al()
    const { data, error } = await b.auth.signInWithPassword({ email: eposta.trim(), password: sifre })
    if (error && /not confirmed/i.test(error.message)) return { ok: false, onayGerek: true, hata: 'E-postan henüz onaylanmamış. E-postana gelen 6 haneli kodu yaz.' }
    if (error || !data.user) return { ok: false, hata: hataYazi(error ?? 'x') }
    // e-postası onaylanmamış hesap içeri alınmaz
    if (!data.user.email_confirmed_at) {
      await b.auth.signOut()
      return { ok: false, onayGerek: true, hata: 'E-postan henüz onaylanmamış. E-postana gelen 6 haneli kodu yaz.' }
    }
    if (!rol && (serbestMi(eposta) || !rolOku(data.user.user_metadata?.rol ?? yerelRol(eposta)))) {
      await b.auth.signOut({ scope: 'local' })
      return { ok: false, rolGerek: true }
    }
    return await girisiTamamla(b, eposta, rol, data.user)
  } catch (e) {
    return { ok: false, hata: hataYazi(e) }
  }
}

/**
 * Hesap açar. Şifre formda sorulmaz: sunucuya kimsenin bilmediği geçici bir şifre gider, kullanıcı şifresini
 * e-posta kodunu doğruladıktan sonra "Şifreni oluştur" adımında belirler (kayıt sırası: e-posta → kod → şifre).
 */
export async function kayitOl(eposta: string, rol: Rol, takmaAd = '', /** onaylanan Gizlilik ve KVKK metninin tarihi */ metin = ''): Promise<Sonuc> {
  try {
    const e = epostaDenetle(eposta)
    if (!e.ok) return e
    const b = await al()
    const gecici = `${crypto.randomUUID()}Aa1!`
    const { data, error } = await b.auth.signUp({ email: eposta.trim(), password: gecici, options: { emailRedirectTo: donusAdresi(), data: { ...(serbestMi(eposta) ? {} : { rol }), ...(takmaAd.trim() ? { takma_ad: takmaAd.trim().slice(0, 16) } : {}), ...(metin ? { kvkk_onay: { metin, an: new Date().toISOString() } } : {}) } } })
    if (error || !data.user) return { ok: false, hata: hataYazi(error ?? 'x'), bekle: beklemeSuresi(error) }
    // onay açıkken kayıtlı e-posta için sunucu kimliksiz sahte kullanıcı döndürür
    if (data.user.identities && data.user.identities.length === 0) return { ok: false, hata: hataYazi('already registered') }
    void import('../olcum/say').then((m) => m.say('kod-gonder'))
    yerelRolYaz(eposta, rol)
    if (!data.session) return { ok: true, onayGerek: true }
    // sunucuda e-posta onayı kapalıysa oturum hemen açılır: yine de önce şifre oluşturulur
    return { ok: false, sifreGerek: true }
  } catch (e) {
    return { ok: false, hata: hataYazi(e) }
  }
}

/** kod girişi: yalnızca rakamlar (kopyalarken gelen boşluk/tire atılır) */
export const kodTemizle = (k: string) => k.replace(/\D/g, '').slice(0, 8)

/** girişten sonra ortak adımlar: rol kilidi + bulut eşitleme */
/** rol null: kod ekranında rol sorulmaz → hesabın kendi rolü kullanılır */
async function girisiTamamla(b: SupabaseClient, eposta: string, secilen: Rol | null, user: { id: string; user_metadata?: Record<string, unknown> }): Promise<Sonuc> {
  const kayitliRol = rolOku(user.user_metadata?.rol) ?? yerelRol(eposta)
  const rol: Rol = secilen ?? kayitliRol ?? useGame.getState().rol
  const d = rolDenetle(eposta, kayitliRol, rol)
  if (!d.ok) {
    await b.auth.signOut()
    return { ok: false, hata: d.hata }
  }
  if (!serbestMi(eposta) && user.user_metadata?.rol !== rol) await b.auth.updateUser({ data: { rol } })
  yerelRolYaz(eposta, rol)
  cikildiYaz(false)
  await esitle(user.id, user.user_metadata?.takma_ad as string | undefined)
  useGame.setState({ rol })
  return { ok: true }
}

/**
 * e-postaya gelen 6 haneli kodla hesabı onaylar. İçeri ALMAZ: başarılıysa { sifreGerek } döner,
 * kullanıcı önce şifresini oluşturur (sifreOlustur), sonra içeri girer.
 */
export async function kodlaOnayla(eposta: string, kod: string): Promise<Sonuc> {
  try {
    const token = kodTemizle(kod)
    if (token.length < 6) return { ok: false, hata: 'E-postana gelen 6 haneli kodu yaz.' }
    const b = await al()
    const { data, error } = await b.auth.verifyOtp({ email: eposta.trim(), token, type: 'email' })
    if (error || !data.user) return { ok: false, hata: hataYazi(error ?? 'invalid otp') }
    cikildiYaz(false)
    return { ok: false, sifreGerek: true }
  } catch (e) {
    return { ok: false, hata: hataYazi(e) }
  }
}

/** kodla doğrulanmış oturumda şifreyi belirler ve içeri alır */
export async function sifreOlustur(eposta: string, sifre: string, rol: Rol | null): Promise<Sonuc> {
  try {
    const s = sifreDenetle(sifre, eposta)
    if (!s.ok) return s
    const b = await al()
    if (!(await b.auth.getSession()).data.session) return { ok: false, oturumYok: true, hata: 'Oturumun sona ermiş. Yeniden giriş yap; hesabın onaylıysa şifreni “Şifremi unuttum” ile belirleyebilirsin.' }
    const { data, error } = await b.auth.updateUser({ password: sifre })
    if (error && !/same|different/i.test(error.message)) return { ok: false, hata: hataYazi(error) }
    const user = data.user ?? (await b.auth.getUser()).data.user
    if (!user) return { ok: false, hata: hataYazi({ code: 'session_not_found' }) }
    const r = await girisiTamamla(b, eposta, rol, user)
    if (r.ok) void import('../olcum/say').then((m) => m.say('uye-oldu'))
    return r
  } catch (e) {
    return { ok: false, hata: hataYazi(e) }
  }
}

/** şifre oluşturmadan vazgeçildi: kodla açılan oturum kapatılır */
export async function sifresizOturumuKapat(): Promise<void> {
  cikildiYaz(true)
  try {
    await (await al()).auth.signOut({ scope: 'local' })
  } catch {
    /* çevrimdışı */
  }
}

/** şifremi unuttum: kodu doğrular, yeni şifreyi kaydeder ve içeri alır */
export async function sifreKoduyla(eposta: string, kod: string, yeniSifre: string, rol: Rol | null): Promise<Sonuc> {
  try {
    const token = kodTemizle(kod)
    if (token.length < 6) return { ok: false, hata: 'E-postana gelen 6 haneli kodu yaz.' }
    const s = sifreDenetle(yeniSifre, eposta)
    if (!s.ok) return s
    const b = await al()
    const { data, error } = await b.auth.verifyOtp({ email: eposta.trim(), token, type: 'recovery' })
    if (error || !data.user) return { ok: false, hata: hataYazi(error ?? 'invalid otp') }
    const g = await b.auth.updateUser({ password: yeniSifre })
    // kod kullanıldı ve oturum açıldı: şifre kaydedilemediyse içeri alınmaz, şifre yeniden sorulur
    if (g.error) return { ok: false, sifreGerek: true, hata: /same|different/i.test(g.error.message) ? 'Yeni şifren eskisinden farklı olmalı.' : hataYazi(g.error) }
    return await girisiTamamla(b, eposta, rol, data.user)
  } catch (e) {
    return { ok: false, hata: hataYazi(e) }
  }
}

/** onay e-postası gelmediyse / süresi dolduysa yeniden gönderir */
export async function onayYenidenGonder(eposta: string): Promise<Sonuc> {
  try {
    const e = epostaDenetle(eposta)
    if (!e.ok) return e
    const b = await al()
    const { error } = await b.auth.resend({ type: 'signup', email: eposta.trim(), options: { emailRedirectTo: donusAdresi() } })
    return error ? { ok: false, hata: hataYazi(error), bekle: beklemeSuresi(error) } : { ok: true }
  } catch (e) {
    return { ok: false, hata: hataYazi(e) }
  }
}

export async function sifreSifirla(eposta: string): Promise<Sonuc> {
  try {
    const b = await al()
    const { error } = await b.auth.resetPasswordForEmail(eposta.trim(), { redirectTo: donusAdresi() })
    return error ? { ok: false, hata: hataYazi(error), bekle: beklemeSuresi(error) } : { ok: true }
  } catch (e) {
    return { ok: false, hata: hataYazi(e) }
  }
}

/** açık oturumun şifresi doğru mu? (veli ayarları ve satın alma için; oturum ve ilerleme değişmez) */
export async function sifreDogru(sifre: string): Promise<{ ok: true } | { ok: false; hata: string; yanlis?: boolean }> {
  try {
    const b = await al()
    const email = (await b.auth.getSession()).data.session?.user.email
    if (!email) return { ok: false, hata: hataYazi({ code: 'session_not_found' }) }
    const { error } = await b.auth.signInWithPassword({ email, password: sifre })
    if (!error) return { ok: true }
    const yanlis = (error as { code?: string }).code === 'invalid_credentials'
    return { ok: false, yanlis, hata: yanlis ? 'Hesap şifresi yanlış.' : hataYazi(error) }
  } catch (e) {
    return { ok: false, hata: hataYazi(e) }
  }
}

/** şifre yenileme bağlantısıyla gelindiğinde yeni şifreyi kaydeder */
export async function yeniSifreKaydet(sifre: string): Promise<Sonuc> {
  try {
    const b = await al()
    const { data, error } = await b.auth.updateUser({ password: sifre })
    if (error || !data.user) return { ok: false, hata: hataYazi(error ?? 'x') }
    cikildiYaz(false)
    await esitle(data.user.id)
    return { ok: true }
  } catch (e) {
    return { ok: false, hata: hataYazi(e) }
  }
}

/**
 * Hesabı kalıcı olarak siler: sunucudaki hesap + ilerleme (docs/bulut/kurulum.sql → hesabimi_sil) ve bu cihazdaki kayıt.
 * Sunucudaki silme başarısız olursa cihazdaki veriye dokunulmaz.
 */
export async function hesabiSil(): Promise<Sonuc> {
  try {
    if (bulutVar) {
      const b = await al()
      const { data } = await b.auth.getSession()
      if (data.session) {
        clearTimeout(zaman)
        // önce abonelik biter: silinmiş hesaptan ödeme alınmaya devam edilmesin (olmazsa hesap da silinmez)
        if (ODEME_ACIK) await (await import('../odeme/odeme')).aboneligiKapat()
        const { error } = await b.rpc('hesabimi_sil')
        if (error) return { ok: false, hata: /function|schema cache|not find/i.test(error.message) ? 'Hesap silme sunucuda henüz kurulmamış. Lütfen daha sonra yeniden dene.' : hataYazi(error) }
        aktif = null
        await b.auth.signOut().catch(() => {})
      }
    }
    aktif = null
    try {
      localStorage.removeItem('mk-rol-kilidi')
      yerelHesaplariSil()
    } catch {
      /* depolama kapalı */
    }
    nesil++
    localStorage.removeItem(ORTAK)
    useGame.setState({ ...ilkKayit(), settings: useGame.getState().settings, badgeQueue: [], screen: { name: 'giris' }, history: [] })
    return { ok: true }
  } catch (e) {
    return { ok: false, hata: hataYazi(e) }
  }
}

export async function cikisYap(): Promise<void> {
  if (!bulutVar) return
  cikildiYaz(true) // beklemeden: bundan sonra eski oturum bu cihazda geçersizdir
  try {
    // son ilerleme gönderilir; internet takılırsa çıkış en çok 4 sn bekler
    await Promise.race([simdiGonder().catch(() => {}), new Promise((t) => setTimeout(t, 4000))])
    if (!cikildiMi()) return // bu arada yeniden giriş yapıldı: yeni oturum kapatılmasın
    aktif = null
    nesil++
    await (await al()).auth.signOut({ scope: 'local' }) // oturumu cihazdan internet beklemeden siler
  } catch {
    if (cikildiMi()) aktif = null
  }
}

/**
 * Açılış: kayıtlı oturum varsa ilerlemeyi eşitler. Dönen değer:
 * 'acik' oturum var · 'sifre' şifre yenileme bağlantısıyla gelindi · 'yok' oturum yok / bulut kapalı ·
 * 'gecersiz' e-postadaki bağlantı kullanılmış ya da süresi dolmuş · 'sifreOlustur' kod doğrulandı, şifre bekleniyor ·
 * 'cevrimdisi' sunucuya ulaşılamadı: hesaptan çıkılmaz, bu cihazdaki kayıtla sürer (internet gelince yeniden denenir)
 */
let olayDinleniyor = false
export async function oturumuAc(sifreYenile: () => void): Promise<'acik' | 'sifre' | 'yok' | 'gecersiz' | 'sifreOlustur' | 'cevrimdisi'> {
  if (!bulutVar) return 'yok'
  try {
    // bağlantı hatalıysa (süresi dolmuş, iki kez dokunulmuş) sunucu adrese #error=... ekler
    const ek = new URLSearchParams(location.hash.slice(1) || location.search.slice(1))
    if (ek.get('error') || ek.get('error_code')) {
      history.replaceState(null, '', location.pathname)
      return 'gecersiz'
    }
    const kurtarma = /type=recovery/.test(location.hash)
    const b = await al()
    if (!olayDinleniyor) {
      olayDinleniyor = true
      b.auth.onAuthStateChange((olay) => {
        if (olay === 'PASSWORD_RECOVERY') sifreYenile()
      })
    }
    const { data, error } = await b.auth.getSession()
    if (kurtarma) return 'sifre'
    // hesaptan çıkılmış (ya da “Beni hatırla” işaretsizdi ve tarayıcı kapandı) ama eski oturum cihazda kalmış: içeri alınmaz, oturum silinir
    if (data.session && (cikildiMi() || hatirlamaBitti())) {
      await b.auth.signOut({ scope: 'local' })
      return 'yok'
    }
    if (!data.session) {
      // oturumun süresi dolmuş ama internet yokken yenilenemedi: çıkış sayılmaz
      if (error && !cikildiMi() && !hatirlamaBitti() && (error.name === 'AuthRetryableFetchError' || !navigator.onLine)) return 'cevrimdisi'
      if (sifreBekleniyor()) localStorage.removeItem(BEKLEYEN_ANAHTAR)
      return 'yok'
    }
    // kodla doğrulandı ama şifre henüz oluşturulmadı: giriş sayfasındaki "Şifreni oluştur" adımı tamamlanmadan içeri alınmaz
    if (sifreBekleniyor()) return 'sifreOlustur'
    await esitle(data.session.user.id, data.session.user.user_metadata?.takma_ad)
    // açık oturumda da rol hesabınkiyle aynı kalır (yönetici adresi dışında)
    const u = data.session.user
    const r = rolOku(u.user_metadata?.rol)
    if (r && !serbestMi(u.email ?? '')) useGame.setState({ rol: r })
    return 'acik'
  } catch {
    return cikildiMi() || hatirlamaBitti() ? 'yok' : 'cevrimdisi'
  }
}
