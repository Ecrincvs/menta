/**
 * GİRİŞ GÜVENLİĞİ — e-posta ve şifre denetimi + hesap sunucusu bağlı değilken bu cihazdaki hesap kaydı.
 *
 * Sunucu yokken eskiden biçimi uyan her e-posta ve her şifre içeri alınıyordu. Artık:
 *  - "Giriş Yap" yalnızca bu cihazda daha önce "Hesap Oluştur" ile açılmış hesabı, doğru şifreyle kabul eder;
 *  - şifre düz yazıyla saklanmaz (tuzlu özet), e-posta da saklanmaz (yalnızca izi);
 *  - art arda yanlış denemede giriş bir süre kilitlenir.
 * Bir e-postanın GERÇEKTEN var olduğu ancak hesap sunucusunun onay e-postasıyla doğrulanır (Supabase → Confirm email).
 */
import { epostaIzi } from './rolKilidi'

export type Denetim = { ok: true } | { ok: false; hata: string }

const YAZIM: Record<string, string> = {
  'gmial.com': 'gmail.com', 'gmai.com': 'gmail.com', 'gmal.com': 'gmail.com', 'gmail.co': 'gmail.com', 'gmail.con': 'gmail.com', 'gmail.cm': 'gmail.com', 'gamil.com': 'gmail.com', 'gnail.com': 'gmail.com',
  'hotmial.com': 'hotmail.com', 'hotmai.com': 'hotmail.com', 'hotmail.con': 'hotmail.com', 'hotmal.com': 'hotmail.com',
  'outlok.com': 'outlook.com', 'outlook.con': 'outlook.com', 'yaho.com': 'yahoo.com', 'yahoo.con': 'yahoo.com', 'icloud.con': 'icloud.com',
}
/** kimseye ait olmayan, deneme için ayrılmış ya da geçici adres veren alan adları */
const YASAK_ALAN = new Set(['example.com', 'example.org', 'example.net', 'test.com', 'localhost.com', 'mailinator.com', 'guerrillamail.com', '10minutemail.com', 'tempmail.com', 'temp-mail.org', 'yopmail.com', 'trashmail.com', 'sharklasers.com', 'getnada.com', 'throwawaymail.com'])
const YASAK_UZANTI = new Set(['test', 'example', 'invalid', 'localhost', 'local'])

/** Saf: e-posta adresi biçimce geçerli mi? (Gerçekten var olduğunu yalnızca onay e-postası kanıtlar.) */
export function epostaDenetle(ham: string): Denetim {
  const e = ham.trim().toLowerCase()
  const kotu = (hata = 'Geçerli bir e-posta adresi yaz (örnek: ad@gmail.com).'): Denetim => ({ ok: false, hata })
  if (!e) return kotu('E-posta adresini yaz.')
  if (e.length > 254 || /\s/.test(e)) return kotu()
  const parca = e.split('@')
  if (parca.length !== 2) return kotu()
  const [ad, alan] = parca
  if (!ad || ad.length > 64 || !/^[a-z0-9._%+-]+$/.test(ad) || ad.startsWith('.') || ad.endsWith('.') || ad.includes('..')) return kotu()
  const etiketler = alan.split('.')
  if (etiketler.length < 2 || etiketler.some((t) => !/^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/.test(t))) return kotu()
  const uzanti = etiketler[etiketler.length - 1]
  if (!/^[a-z]{2,24}$/.test(uzanti) || YASAK_UZANTI.has(uzanti)) return kotu()
  if (YAZIM[alan]) return kotu(`E-posta adresinde yazım hatası olabilir: “${ad}@${YAZIM[alan]}” mı demek istedin?`)
  if (YASAK_ALAN.has(alan)) return kotu('Bu e-posta adresi kullanılamaz. Kendi e-posta adresini yaz.')
  return { ok: true }
}

const KOLAY = new Set(['12345678', '123456789', '1234567890', '11111111', '00000000', 'password', 'password1', 'qwerty123', 'qwertyui', 'abc12345', 'sifre123', 'şifre123', '12341234', 'asdasd123', 'asdfgh123', 'iloveyou1'])
/** Saf: yeni hesap şifresi yeterince güçlü mü? (en az 8 karakter, harf + rakam, bilinen kolay şifre değil, e-postanın kendisi değil) */
export function sifreDenetle(sifre: string, eposta = ''): Denetim {
  if (sifre.length < 8) return { ok: false, hata: 'Şifre en az 8 karakter olmalı.' }
  if (sifre.length > 72) return { ok: false, hata: 'Şifre en çok 72 karakter olabilir.' }
  if (!/\p{L}/u.test(sifre) || !/\d/.test(sifre)) return { ok: false, hata: 'Şifrede en az bir harf ve bir rakam olmalı.' }
  const k = sifre.toLowerCase()
  const ad = eposta.trim().toLowerCase().split('@')[0]
  if (KOLAY.has(k) || /^(.)\1+$/.test(k) || (ad.length >= 4 && k.includes(ad))) return { ok: false, hata: 'Bu şifre çok kolay tahmin edilir. Başka bir şifre seç.' }
  return { ok: true }
}

/* ------------------------------------------------------------------ bu cihazdaki hesap kaydı */
const ANAHTAR = 'mk-yerel-hesap'
const DENEME = 'mk-giris-deneme'
type Kayit = { tuz: string; ozet: string }
const oku = <T>(anahtar: string): Record<string, T> => {
  try {
    return JSON.parse(localStorage.getItem(anahtar) ?? '{}')
  } catch {
    return {}
  }
}
const yaz = (anahtar: string, v: unknown) => {
  try {
    localStorage.setItem(anahtar, JSON.stringify(v))
    return true
  } catch {
    return false
  }
}
const onalti = (b: Uint8Array) => Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('')

/** tuzlu şifre özeti: güvenli bağlamda PBKDF2-SHA256; değilse (okul ağında http) yinelemeli özet */
export async function sifreOzeti(sifre: string, tuz: string): Promise<string> {
  const subtle = globalThis.crypto?.subtle
  if (subtle) {
    const enc = new TextEncoder()
    const anahtar = await subtle.importKey('raw', enc.encode(sifre), 'PBKDF2', false, ['deriveBits'])
    const bit = await subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(tuz), iterations: 150_000 }, anahtar, 256)
    return 's:' + onalti(new Uint8Array(bit))
  }
  let h = `${tuz}|${sifre}`
  for (let i = 0; i < 2000; i++) h = epostaIzi(`${h}|${tuz}|${i}`) + epostaIzi(`${i}|${sifre}|${h}`)
  return 'f:' + h
}
export const yeniTuz = () => {
  const b = new Uint8Array(16)
  if (globalThis.crypto?.getRandomValues) globalThis.crypto.getRandomValues(b)
  else for (let i = 0; i < b.length; i++) b[i] = Math.floor(Math.random() * 256)
  return onalti(b)
}

export const yerelHesapVar = (eposta: string) => !!oku<Kayit>(ANAHTAR)[epostaIzi(eposta)]

/** bu cihazda yeni hesap aç */
export async function yerelKayit(eposta: string, sifre: string): Promise<Denetim> {
  const e = epostaDenetle(eposta)
  if (!e.ok) return e
  const s = sifreDenetle(sifre, eposta)
  if (!s.ok) return s
  const iz = epostaIzi(eposta)
  const hepsi = oku<Kayit>(ANAHTAR)
  if (hepsi[iz]) return { ok: false, hata: 'Bu e-postayla zaten bir hesap var. “Üye Girişi”nden gir.' }
  const tuz = yeniTuz()
  if (!yaz(ANAHTAR, { ...hepsi, [iz]: { tuz, ozet: await sifreOzeti(sifre, tuz) } })) return { ok: false, hata: 'Bu cihazda kayıt saklanamıyor (gizli sekme olabilir). Hesap açılamadı.' }
  return { ok: true }
}

const SINIR = 5
/** kilit süresi: 5. yanlıştan sonra 1 dk, sonraki her yanlışta iki katı (en çok 30 dk) */
export const kilitSuresi = (yanlis: number) => (yanlis < SINIR ? 0 : Math.min(30 * 60_000, 60_000 * 2 ** (yanlis - SINIR)))

/** bu cihazdaki hesaba giriş: hesap yoksa ya da şifre yanlışsa girilmez */
export async function yerelGiris(eposta: string, sifre: string, simdi = Date.now()): Promise<Denetim> {
  const e = epostaDenetle(eposta)
  if (!e.ok) return e
  // hesabın var olup olmadığı belli edilmez
  return izleGiris(epostaIzi(eposta), sifre, simdi, 'E-posta ya da şifre yanlış. Hesabın yoksa “Hemen Üye Ol”a dokun.')
}
/** bu cihazda açık olan hesabın şifresi doğru mu? (veli şifresi unutulunca) */
export async function yerelSifreDogru(sifre: string): Promise<Denetim> {
  let iz: string | null = null
  try {
    iz = localStorage.getItem(OTURUM)
  } catch {
    /* depolama kapalı */
  }
  return iz ? izleGiris(iz, sifre, Date.now(), 'Hesap şifresi yanlış.') : { ok: false, hata: 'Önce hesabınızla giriş yapın.' }
}
async function izleGiris(iz: string, sifre: string, simdi: number, yanlisYazi: string): Promise<Denetim> {
  const denemeler = oku<{ yanlis: number; son: number }>(DENEME)
  const d = denemeler[iz] ?? { yanlis: 0, son: 0 }
  const kalan = d.son + kilitSuresi(d.yanlis) - simdi
  if (kalan > 0) return { ok: false, hata: `Çok fazla yanlış deneme yapıldı. ${Math.ceil(kalan / 60_000)} dakika sonra yeniden dene.` }
  const kayit = oku<Kayit>(ANAHTAR)[iz]
  const dogru = !!kayit && (await sifreOzeti(sifre, kayit.tuz)) === kayit.ozet
  if (!dogru) {
    yaz(DENEME, { ...denemeler, [iz]: { yanlis: d.yanlis + 1, son: simdi } })
    return { ok: false, hata: yanlisYazi }
  }
  if (denemeler[iz]) {
    delete denemeler[iz]
    yaz(DENEME, denemeler)
  }
  return { ok: true }
}

/** hesap silinince bu cihazdaki giriş kayıtları da silinir */
export function yerelHesaplariSil() {
  try {
    localStorage.removeItem(ANAHTAR)
    localStorage.removeItem(DENEME)
    localStorage.removeItem('mk-yerel-oturum')
    localStorage.removeItem('mk-veli-deneme')
  } catch {
    /* depolama kapalı */
  }
}

/* ---- bu cihazdaki açık oturum: hangi hesabın (izinin) girdiği ---- */
const OTURUM = 'mk-yerel-oturum'
export function yerelOturumYaz(eposta: string) {
  try {
    localStorage.setItem(OTURUM, epostaIzi(eposta))
  } catch {
    /* depolama kapalı */
  }
}
export function yerelOturumKapat() {
  try {
    localStorage.removeItem(OTURUM)
  } catch {
    /* depolama kapalı */
  }
}
/** açık görünen oturum gerçekten bu cihazda açılmış bir hesaba mı ait? (eski, doğrulanmamış oturumlar geçersizdir) */
export function yerelOturumGecerli(): boolean {
  try {
    const iz = localStorage.getItem(OTURUM)
    return !!iz && !!oku<Kayit>(ANAHTAR)[iz]
  } catch {
    return false
  }
}
