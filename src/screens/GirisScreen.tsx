/**
 * GİRİŞ — giriş yapılmamışken açılan ekran. Önde tanıtım sayfası durur (tanitim/TanitimSayfasi.tsx, 2026-12-24); “Giriş Yap” küçük giriş
 * penceresini (Kart) açar, “Ücretsiz Başla” dört üyelik türünün sayfasını (UyelikSayfasi.tsx). Eski tek ekranlık giriş: menta-yedek/giris-2026-12-24.
 * Veli ve çocuk aynı e-postayı kullanır (aile hesabı): girişten sonra “Kim giriyor?” (KimScreen.tsx). Öğretmen ana sayfasına girer.
 */
import { lazy, Suspense, useEffect, useState, type CSSProperties, type ReactNode, useRef } from 'react'
import { say } from '../olcum/say'
import { girisEkrani, misafirBasla, misafirBitir, useGame, type Screen } from '../state/store'
import { GIZLILIK_TARIHI, GizlilikMetni } from '../components/Gizlilik'
import { Modal } from '../components/SettingsDialog'
import { rolDenetle, yerelRol, yerelRolYaz, type Rol } from '../bulut/rolKilidi'
import { bagKodu, ekiUygula, sinifaKatil, turRolu, type Ek, type Tur } from '../bulut/uyelik'
import { adBos } from '../bulut/takmaAd'
import { AdOnerileri } from '../components/AdSecimi'
import type { Grade } from '../content/types'
import { ODEME_ACIK } from '../odeme/ayar'
import { UyelikSayfasi, type MenuHedef } from './UyelikSayfasi'
import { epostaDenetle, sifreDenetle, yerelGiris, yerelKayit, yerelOturumYaz } from '../bulut/yerelHesap'
import { BEKLEYEN_ANAHTAR, bulutVar, cikisYap, girisYap, hatirlaYaz, kayitOl, kodlaOnayla, kodTemizle, onayYenidenGonder, sifreKoduyla, sifreOlustur, sifreSifirla, sifresizOturumuKapat, simdiGonder, yeniSifreKaydet } from '../bulut/hesap'
import { TanitimSayfasi } from './tanitim/TanitimSayfasi'
import { sfx } from '../audio/sfx'

const INK = 'var(--g-1f1a4d,#1f1a4d)'
const MOR = 'var(--g-6a4fd8,#6a4fd8)'
const SOFT = 'var(--g-3f416e,#3f416e)'
/** giriş ekranının mavi tonları (proje sahibi 2026-12-23, deneme); üyelik sayfası bu değişkenleri almaz, mor kalır. Eski hâl için `...MAVI` kaldırılır, `mavi/arka` → `arka` */
const MAVI = { '--g-1f1a4d': '#0f2a52', '--g-3f416e': '#34507a', '--g-4a4d78': '#3c5f8f', '--g-5b3fd6': '#1f6fe0', '--g-5d6088': '#50698f', '--g-6a3fd0': '#175cc4', '--g-6a45d0': '#1b64d3', '--g-6a4fd8': '#1f6fe0', '--g-7a4fd0': '#1c64cf', '--g-7b5fe0': '#3f8af0', '--g-8a63e6': '#3f8ff5', '--g-9d88ec': '#7db2f5', '--g-cdbbf6': '#a9cdf9', '--g-d3c9f1': '#bcd6f6', '--g-d5d0ea': '#c3d8f1', '--g-dcd9fd': '#cfe5fd', '--g-ddd0f8': '#bcd8fb', '--g-ddd4f3': '#cfe1f7', '--g-e4d9fc': '#d3e6ff', '--g-ebe6fb': '#e3efff', '--g-ece4fd': '#e1eeff', '--g-eee5fd': '#d9eaff', '--g-efe8fd': '#dfedff', '--g-f1edfb': '#e8f2ff', '--g-golge': 'rgba(31,111,224,0.32)' } as CSSProperties

/* ---------------------------------------------------------------- küçük çizimler */
const Ikon = ({ d, boy = 22, renk = MOR, kalin = 2 }: { d: string; boy?: number; renk?: string; kalin?: number }) => (
  <svg width={boy} height={boy} viewBox="0 0 24 24" fill="none" style={{ stroke: renk }} strokeWidth={kalin} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={d} />
  </svg>
)
const D = {
  kitap: 'M3 5.5c3-1.2 6-1.2 9 .5 3-1.7 6-1.7 9-.5v13c-3-1.2-6-1.2-9 .5-3-1.7-6-1.7-9-.5zM12 6v13',
  posta: 'M3 6h18v12H3zM3 7l9 6 9-6',
  kilit: 'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3',
  goz: 'M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6zM12 9.500a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM4 4l16 16',
  cihaz: 'M3 5h13v9H3zM7 18h5M9.5 14v4M18 9h3v10h-3z',
  sonsuz: 'M7.5 9a3 3 0 1 0 0 6c2.5 0 6.5-6 9-6a3 3 0 1 1 0 6c-2.5 0-6.5-6-9-6z',
  kisiler: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 19c.5-3 2.8-4.5 6-4.500s5.5 1.5 6 4.500M16.5 10.500a2.5 2.5 0 1 0 0-5M18 14.800c1.8.5 2.8 1.8 3 4.2',
  kisiArti: 'M9.500 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM3 20c.4-3.600 2.900-5.500 6.500-5.500s6.100 1.900 6.500 5.500zM19 8v6M16 11h6',
  kalkan: 'M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6zM9 12l2.2 2.200L15 10',
}
function Girdi({ ikon, olcek, children }: { ikon: string; olcek: number; children: ReactNode }) {
  return (
    <label className="flex items-center border-[1.5px] border-[color:var(--g-d5d0ea,#d5d0ea)] bg-white focus-within:border-[color:var(--g-7b5fe0,#7b5fe0)]" style={{ height: 44 * olcek, borderRadius: 14 * olcek, fontSize: Math.max(16, 15 * olcek) /* 16’dan küçükse iPhone sayfayı yakınlaştırır */, paddingInline: 16 * olcek, gap: 12 * olcek }}>
      <Ikon d={ikon} boy={20 * olcek} renk="var(--g-4a4d78,#4a4d78)" kalin={1.8} />
      {children}
    </label>
  )
}

/** 6 haneli kod girişi: görünür 6 kutu + üstünde tek (saydam) alan; yapıştırma ve telefonun "koddan doldur" önerisi çalışır */
function KodKutusu({ deger, degis, olcek, onTamam }: { deger: string; degis: (k: string) => void; olcek: number; onTamam?: (k: string) => void }) {
  const [odak, setOdak] = useState(false)
  const f = (n: number) => n * olcek
  return (
    <div className="relative mx-auto flex justify-center" style={{ gap: f(8), width: '100%' }}>
      {Array.from({ length: 6 }, (_, i) => {
        const aktif = odak && (i === deger.length || (deger.length === 6 && i === 5))
        return (
          <span key={i} aria-hidden className="mk-display grid place-items-center bg-white transition" style={{ width: `min(${f(46)}px, 14.5%)`, aspectRatio: '46 / 56', borderRadius: f(14), fontSize: f(26), border: `2.5px solid ${aktif ? MOR : deger[i] ? 'var(--g-9d88ec,#9d88ec)' : 'var(--g-d5d0ea,#d5d0ea)'}`, boxShadow: aktif ? '0 0 0 4px rgba(106,79,216,0.18)' : `0 ${f(4)}px 0 var(--g-ebe6fb,#ebe6fb)`, color: INK }}>
            {deger[i] ?? ''}
          </span>
        )
      })}
      <input
        value={deger}
        onChange={(e) => {
          const k = kodTemizle(e.target.value).slice(0, 6)
          degis(k)
          if (k.length === 6) onTamam?.(k)
        }}
        onFocus={() => setOdak(true)}
        onBlur={() => setOdak(false)}
        inputMode="numeric"
        autoComplete="one-time-code"
        aria-label="E-postana gelen 6 haneli kod"
        autoFocus
        className="absolute inset-0 h-full w-full cursor-text opacity-0"
        style={{ fontSize: 16 /* iOS yakınlaştırmasın */ }}
      />
    </div>
  )
}

/* bekleyen kod adımı: sayfa yenilense de kod ekranı geri gelir (kod yalnızca elle yazılır, e-postada bağlantı yoktur) */
/* sifreOlustur: kod doğrulandı, hesaba şifre konmadan içeri alınmaz */
type Adim = 'form' | 'kod' | 'unuttum' | 'yeniSifre' | 'sifreOlustur'
const BEKLEYEN = BEKLEYEN_ANAHTAR
type Bekleyen = { eposta: string; adim: 'kod' | 'yeniSifre' | 'sifreOlustur'; ad?: string; /** üyelik türü ve hesap açılınca kurulacak bağ */ tur?: Tur; ek?: Ek; /** son gönderim anı */ t: number }
function bekleyenOku(): Bekleyen | null {
  try {
    const b = JSON.parse(localStorage.getItem(BEKLEYEN) ?? 'null') as Bekleyen | null
    // şifre oluşturma adımı süresiz bekler: kodla açılan oturum şifresiz içeri almasın
    return b && (b.adim === 'sifreOlustur' || Date.now() - b.t < 60 * 60 * 1000) ? b : null
  } catch {
    return null
  }
}
function bekleyenYaz(b: Bekleyen | null) {
  try {
    if (b) localStorage.setItem(BEKLEYEN, JSON.stringify(b))
    else localStorage.removeItem(BEKLEYEN)
  } catch {
    /* depolama kapalı */
  }
}
/** sunucu aynı adrese yeni kodu en erken bir dakika sonra yollar: sayaç ondan önce bitmez */
const BEKLEME_SN = 61

/* ---------------------------------------------------------------- giriş kartı (iki yerleşimde de aynı) */
/** tur verilirse üyelik formu, yoksa giriş paneli; dar: dik ekrandaki kısa ve geniş hâli */
function Kart({ olcek = 1, dar = false, tur, yenile, sinifla, uyeOl, hesabimVar }: { /** Sınıf Üyeliği formundan: hesabı olan aile girişe geçer */ hesabimVar?: () => void; /** giriş penceresinden üyelik sayfasına */ uyeOl?: () => void; /** girişten sonra sınıf koduyla katılınır */ sinifla?: boolean; olcek?: number; dar?: boolean; tur?: Tur; /** girişten sonra abonelik sayfası açılır */ yenile?: boolean }) {
  const setNickname = useGame((s) => s.setNickname)
  const sekme = tur ? 'yeni' : 'giris'
  const [gizlilik, setGizlilik] = useState(false)
  /** üyelik: Gizlilik ve KVKK metni onayı (baştan işaretsiz; onaysız hesap açılmaz) */
  const [onay, setOnay] = useState(false)
  useEffect(() => misafirBitir(), []) // giriş sayfasına dönen misafirin yaptıkları silinir
  const [ilk] = useState(() => (bulutVar ? bekleyenOku() : null))
  const [adim, setAdimHam] = useState<Adim>(ilk?.adim ?? 'form')
  const [kod, setKod] = useState('')
  /** son kod gönderimi: "Kodu tekrar gönder" kısa süre kilitli kalır */
  const [gonderim, setGonderim] = useState(() => (ilk ? ilk.t : 0))
  const [simdi, setSimdi] = useState(() => Date.now())
  const [ad, setAd] = useState(ilk?.ad ?? '')
  /* üyelik formunun ek alanları */
  const [sinif, setSinif] = useState<Grade | null>(ilk?.ek?.sinif ?? null)
  /** yazılan takma ad alınmışsa boştaki adlar */
  const [oneri, setOneri] = useState<string[]>([])
  const kodlu = tur === 'sinif' || !!sinifla || (!tur && !!ilk?.ek?.kod) // sayfa yenilense de yazılan sınıf kodu unutulmaz
  const [sinifKodu, setSinifKodu] = useState(ilk?.ek?.kod ?? '')
  const ekRef = useRef<Ek | undefined>(ilk?.ek)
  const rol: Rol = tur ? turRolu(tur) : 'ogrenci'
  const aile = !!tur && rol === 'ogrenci'
  /** hesabın türü bilinmiyor: giriş panelinde sorulur */
  const [rolSor, setRolSor] = useState(false)
  const [eposta, setEposta] = useState(ilk?.eposta ?? '')
  const [sifre, setSifre] = useState('')
  const [goster, setGoster] = useState(false)
  const [hatirla, setHatirla] = useState(true)
  const [not, setNot] = useState(() => { const s = useGame.getState().screen; return s.name === 'giris' ? (s.bilgi ?? '') : '' })
  const [mesgul, setMesgul] = useState(false)
  const kalan = Math.max(0, BEKLEME_SN - Math.floor((simdi - gonderim) / 1000))
  useEffect(() => {
    if (adim === 'form' || adim === 'unuttum' || adim === 'sifreOlustur' || kalan === 0) return
    const t = setInterval(() => setSimdi(Date.now()), 1000)
    return () => clearInterval(t)
  }, [adim, kalan])
  /** bekle: yeni kod istenebilmesi için kalan saniye (0 = hemen istenebilir) */
  const setAdim = (a: Adim, bilgi = '', bekle = BEKLEME_SN) => {
    setAdimHam(a)
    setKod('')
    setNot(bilgi)
    if (a === 'kod' || a === 'yeniSifre' || a === 'sifreOlustur') {
      const t = Date.now()
      const g = t - (BEKLEME_SN - bekle) * 1000
      setGonderim(g)
      setSimdi(t)
      bekleyenYaz({ eposta: eposta.trim(), adim: a, ad: ad.trim() || undefined, tur, ek: ekRef.current, t: g })
    } else bekleyenYaz(null)
  }
  /** şifre yenileme bağlantısıyla gelindi: yalnızca yeni şifre sorulur */
  const sifreYenile = useGame((s) => s.screen.name === 'giris' && s.screen.sifre === true)
  const f = (n: number) => n * olcek
  const ONAY_EKSIK = 'Devam etmek için Gizlilik ve KVKK metnini okuyup kutuyu işaretle' + (aile ? 'yin.' : '.')
  const AD_EKSIK = rol === 'ogrenci' ? 'Çocuğun takma adını yazın.' : 'Görünecek adını yaz.'

  const devam = async (yeniAd?: string) => {
    sfx('whoosh')
    hatirlaYaz(!!tur || hatirla)
    if (kodlu && useGame.getState().rol === 'ogretmen') {
      // sınıfa öğrenci hesabı katılır: öğretmen sessizce panele düşmesin
      void cikisYap()
      return setAdim('form', 'Bu bir öğretmen hesabı. Sınıfa katılmak için çocuğun aile hesabıyla giriş yapın; yoksa başka bir e-postayla üye olun.')
    }
    if (yeniAd) setNickname(yeniAd)
    if (tur) ekiUygula(ekRef.current) // üyelik formunda seçilen sınıf
    if (yeniAd) void simdiGonder() // yeni hesabın takma adı beklemeden buluta yazılsın
    const kodu = ekRef.current?.kod
    if (kodlu && !kodu) return useGame.setState({ oturum: true, screen: { name: 'kim', bilgi: 'Giriş yapıldı ama sınıf kodu yazılmadı. Kodu çocuğun ana sayfasında Ödevlerim → Sınıfa katıl bölümünde yazabilirsiniz.' }, history: [] })
    if (kodlu && kodu) {
      setMesgul(true)
      const k = await sinifaKatil(kodu)
      setMesgul(false)
      const bilgi = k.ok ? `“${k.ad}” sınıfına katıldın. Ödevlerin ana sayfana gelecek.` : `Giriş yapıldı ama sınıfa katılamadın. ${k.hata} Kodu çocuğun ana sayfasında Ödevlerim → Sınıfa katıl bölümünde yeniden yazabilirsiniz.`
      return useGame.setState({ oturum: true, screen: { name: 'kim', bilgi }, history: [] })
    }
    const ev: Screen = yenile && ODEME_ACIK && useGame.getState().rol !== 'ogretmen' ? { name: 'panel', sekme: 'abonelik' } : girisEkrani()
    useGame.setState({ oturum: true, screen: ev, history: [] })
  }
  const gir = async (secilen: Rol | null = null) => {
    if (kodlu && !mesgul) {
      if (sinifKodu.length < 6) return setNot('Öğretmenin verdiği 6 haneli sınıf kodunu yazın.')
      ekRef.current = { ...ekRef.current, kod: sinifKodu }
    }
    if (tur && !mesgul) {
      if (!ad.trim()) return setNot(AD_EKSIK)
      if (aile) {
        if (!sinif && !kodlu) return setNot('Çocuğun sınıfını seçin.')
        ekRef.current = { sinif: sinif ?? undefined, kod: ekRef.current?.kod }
      }
    }
    // bulut kapalıysa (yapılandırılmamış): e-posta/şifre kullanılmaz, uygulama bu cihazdaki kayıtla açılır
    if (!bulutVar) {
      // hesap sunucusu bağlanana kadar bilgiler doğrulanamaz; yine de boş geçilmesin
      if (mesgul) return
      const e0 = epostaDenetle(eposta)
      if (!e0.ok) return setNot(e0.hata)
      if (sekme === 'yeni' && !ad.trim()) return setNot(AD_EKSIK)
      if (tur && !onay) return setNot(ONAY_EKSIK)
      // rol kilidi (bu cihazdaki kayıtla): bir e-posta tek türde hesaptır
      const r0 = tur ? rol : (yerelRol(eposta) ?? 'ogrenci')
      const d = rolDenetle(eposta, yerelRol(eposta), r0)
      if (!d.ok) return setNot(d.hata)
      // yalnızca bu cihazda açılmış hesap, doğru şifreyle girebilir (şifre tuzlu özet olarak saklanır)
      setMesgul(true)
      setNot('') // önceki denemenin uyarısı kalmasın
      const h = sekme === 'yeni' ? await yerelKayit(eposta, sifre) : await yerelGiris(eposta, sifre)
      setMesgul(false)
      if (!h.ok) return setNot(h.hata)
      yerelRolYaz(eposta, r0)
      yerelOturumYaz(eposta)
      useGame.setState({ rol: r0 })
      return void devam(tur ? ad.trim() : undefined)
    }
    if (mesgul) return
    // hesap açarken şifre burada sorulmaz: kod doğrulandıktan sonra "Şifreni oluştur" adımında belirlenir
    if (sifreYenile) {
      const s = sifreDenetle(sifre, eposta)
      if (!s.ok) return setNot(s.hata)
    } else if (sekme === 'giris' && sifre.length < 6) return setNot('Şifreni yaz.')
    if (sifreYenile) {
      setMesgul(true)
      const r = await yeniSifreKaydet(sifre)
      setMesgul(false)
      return r.ok ? void devam() : setNot(r.hata ?? '')
    }
    const e1 = epostaDenetle(eposta)
    if (!e1.ok) return setNot(e1.hata)
    if (sekme === 'yeni' && !ad.trim()) return setNot(AD_EKSIK)
    if (tur && !onay) return setNot(ONAY_EKSIK)
    setMesgul(true)
    setNot('')
    if (aile) {
      // her çocuğun takma adı farklıdır: alınmışsa boştaki adlar önerilir
      const a = await adBos(ad)
      setOneri(a.ok ? [] : a.oneri)
      if (!a.ok) {
        setMesgul(false)
        return setNot(a.hata)
      }
    }
    const r = sekme === 'yeni' ? await kayitOl(eposta, rol, ad, GIZLILIK_TARIHI) : await girisYap(eposta, sifre, secilen)
    if (r.rolGerek) {
      setMesgul(false)
      return setRolSor(true)
    }
    if (r.onayGerek && sekme === 'giris') {
      // onaylanmamış hesapla giriş: yeni kod gönderilir, kod ekranı açılır
      // kod az önce gönderildiyse sunucu yenisini bir dakika bekletir: kod ekranı yine açılır, eski kod geçerlidir
      const g = await onayYenidenGonder(eposta)
      setMesgul(false)
      return setAdim('kod', g.ok ? 'Hesabın henüz onaylanmamış. E-postana yeni bir kod gönderdik.' : `Hesabın henüz onaylanmamış. ${g.hata ?? ''}`, g.ok ? BEKLEME_SN : (g.bekle ?? 0))
    }
    setMesgul(false)
    // aynı adrese az önce kod gitti: formda takılmasın, o kodu yazabileceği ekran açılsın
    if (!r.ok && sekme === 'yeni' && r.bekle) return setAdim('kod', r.hata, r.bekle)
    if (r.sifreGerek) {
      setSifre('')
      return setAdim('sifreOlustur')
    }
    if (!r.ok) return setNot(r.hata ?? '')
    if (r.onayGerek) {
      setSifre('')
      return setAdim('kod')
    }
    void devam(sekme === 'yeni' ? ad.trim() : undefined)
  }
  /** kayıt kodunu doğrular (6 hane dolunca kendiliğinden de çağrılır) */
  const kodDogrula = async (k = kod) => {
    if (mesgul) return
    if (kodTemizle(k).length < 6) return setNot('E-postana gelen 6 haneli kodu yaz.')
    setMesgul(true)
    setNot('')
    // kod doğruysa her zaman önce şifre oluşturulur, sonra içeri girilir
    const r = await kodlaOnayla(eposta, k)
    setMesgul(false)
    if (r.sifreGerek) {
      setSifre('')
      return setAdim('sifreOlustur', r.hata ?? '')
    }
    if (!r.ok) {
      setKod('')
      return setNot(r.hata ?? '')
    }
    bekleyenYaz(null)
    void devam(ad.trim() || undefined)
  }
  /** şifremi unuttum: kod gönder */
  const unuttum = async () => {
    sfx('tap')
    if (!bulutVar) return setNot('Şifre yenileme henüz bağlı değil.')
    if (kodlu && sinifKodu.length === 6) ekRef.current = { ...ekRef.current, kod: sinifKodu } // şifre yenilenince sınıfa yine katılınsın
    if (adim === 'form') return setAdim('unuttum')
    const e = epostaDenetle(eposta)
    if (!e.ok) return setNot(e.hata)
    if (mesgul) return
    setMesgul(true)
    const r = await sifreSifirla(eposta)
    setMesgul(false)
    if (!r.ok && !r.bekle) return setNot(r.hata ?? '')
    setSifre('')
    setAdim('yeniSifre', r.ok ? '' : r.hata, r.ok ? BEKLEME_SN : r.bekle)
  }
  /** kod + yeni şifre */
  const sifreKaydet = async () => {
    if (mesgul) return
    if (kodTemizle(kod).length < 6) return setNot('E-postana gelen 6 haneli kodu yaz.')
    const s = sifreDenetle(sifre, eposta)
    if (!s.ok) return setNot(s.hata)
    setMesgul(true)
    setNot('')
    const r = await sifreKoduyla(eposta, kod, sifre, null)
    setMesgul(false)
    if (r.sifreGerek) return setAdim('sifreOlustur', r.hata ?? '')
    if (!r.ok) return setNot(r.hata ?? '')
    bekleyenYaz(null)
    void devam()
  }
  /** kod doğrulandıktan sonra şifre oluştur */
  const sifreyiOlustur = async () => {
    if (mesgul) return
    const s = sifreDenetle(sifre, eposta)
    if (!s.ok) return setNot(s.hata)
    setMesgul(true)
    setNot('')
    const r = await sifreOlustur(eposta, sifre, null)
    setMesgul(false)
    if (r.oturumYok) return setAdim('form', r.hata ?? '')
    if (!r.ok) return setNot(r.hata ?? '')
    bekleyenYaz(null)
    void devam(ad.trim() || undefined)
  }
  const tekrarGonder = async () => {
    sfx('tap')
    if (mesgul || kalan > 0) return
    setMesgul(true)
    setNot('')
    // Hesap bu arada onaylandıysa sunucu yeni kod YOLLAMAZ ama yine "tamam" der. Şifre biliniyorsa önce giriş
    // denenir: onaylı hesap doğrudan içeri girer, onaysız hesaba yeni kod gider.
    if (adim === 'kod' && sifre.length >= 6) {
      const g = await girisYap(eposta, sifre)
      if (g.ok) {
        setMesgul(false)
        bekleyenYaz(null)
        return void devam(ad.trim() || undefined)
      }
    }
    const r = adim === 'yeniSifre' ? await sifreSifirla(eposta) : await onayYenidenGonder(eposta)
    setMesgul(false)
    if (!r.ok) return r.bekle ? setAdim(adim, r.hata, r.bekle) : setNot(r.hata ?? '')
    setAdim(adim, adim === 'kod' && sifre.length < 6
      ? 'Yeni kod istendi, en son gelen kodu yaz. Kod gelmezse hesabın onaylanmış olabilir: geri dönüp “Üye Girişi”ni dene.'
      : 'Yeni kod gönderildi. Gereksiz klasörüne de bak ve en son gelen kodu yaz.')
  }
  const giris = 'min-w-0 flex-1 bg-transparent font-semibold outline-none placeholder:font-medium placeholder:text-[color:var(--g-5d6088,#5d6088)]'
  const notKutusu = not && (
    <p role="status" className="rounded-[12px] bg-[color:var(--g-f1edfb,#f1edfb)] px-3 py-2 text-center font-semibold" style={{ fontSize: f(13), color: INK }}>
      {not}
    </p>
  )
  const anaDugme = (yazi: string) => (
    <button type="submit" disabled={mesgul} className={`font-bold ${tur ? 'text-white shadow-[0_8px_18px_rgba(106,79,216,0.35)]' : 'text-[#3a1600] shadow-[0_8px_18px_rgba(225,105,20,0.38)]'} transition active:scale-[0.985] disabled:opacity-60`} style={{ height: f(46), borderRadius: f(23), fontSize: f(16.5), background: tur ? MOR : 'linear-gradient(180deg,#fb9440,#ee7418)' /* tilkinin turuncusu */ }}>
      {mesgul ? 'Bekle…' : yazi}
    </button>
  )
  const sifreAlani = (yer: string, eski = false) => (
    <Girdi ikon={D.kilit} olcek={olcek}>
      <input type={goster ? 'text' : 'password'} value={sifre} onChange={(e) => setSifre(e.target.value)} placeholder={yer} aria-label={yer} autoComplete={eski ? 'current-password' : 'new-password'} className={giris} />
      <button type="button" onClick={() => setGoster((g) => !g)} aria-label={goster ? 'Şifreyi gizle' : 'Şifreyi göster'} aria-pressed={goster} className="-mr-3 grid h-11 w-11 shrink-0 place-items-center">
        <Ikon d={D.goz} boy={f(21)} renk="var(--g-4a4d78,#4a4d78)" kalin={1.8} />
      </button>
    </Girdi>
  )

  /* kod adımları: kayıt kodu · şifremi unuttum (e-posta) · kod + yeni şifre */
  if (adim !== 'form' && !sifreYenile)
    return (
      <section className="flex w-full flex-col bg-white/90 text-center shadow-[0_20px_50px_rgba(80,60,150,0.16)]" style={{ borderRadius: tur ? 0 : f(32), padding: `${f(26)}px ${f(26)}px ${f(26)}px`, color: INK }} aria-label={adim === 'kod' ? 'E-posta doğrulama' : adim === 'sifreOlustur' ? 'Şifre oluşturma' : 'Şifre yenileme'}>
        <span aria-hidden className="mx-auto grid place-items-center rounded-full bg-[color:var(--g-f1edfb,#f1edfb)]" style={{ width: f(58), height: f(58), marginBottom: f(10) }}>
          <Ikon d={adim === 'kod' ? D.posta : D.kilit} boy={f(30)} />
        </span>
        <h2 className="mk-display leading-tight" style={{ fontSize: f(24) }}>
          {adim === 'kod' ? 'E-postanı kontrol et' : adim === 'unuttum' ? 'Şifreni mi unuttun?' : adim === 'sifreOlustur' ? 'Şifreni oluştur' : 'Yeni şifreni belirle'} <span aria-hidden>{adim === 'kod' ? '📬' : '🔐'}</span>
        </h2>
        <p className="font-medium" style={{ fontSize: f(14.5), lineHeight: 1.45, marginTop: f(6), marginBottom: f(18), color: SOFT }}>
          {adim === 'unuttum' ? (
            'E-posta adresini yaz, sana 6 haneli bir kod gönderelim.'
          ) : adim === 'sifreOlustur' ? (
            <>
              <b className="break-all" style={{ color: INK }}>{eposta}</b> doğrulandı. Girmeden önce hesabın için bir şifre belirle (en az 8 karakter, harf ve rakam).{aile && ' Ebeveyn Paneli’ne de bu hesapla girilir.'}
            </>
          ) : (
            <>
              <b className="break-all" style={{ color: INK }}>{eposta}</b> adresine 6 haneli bir kod gönderdik. {adim === 'kod' ? 'Kodu aşağıya yaz.' : 'Kodu ve yeni şifreni yaz.'}
            </>
          )}
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            void (adim === 'kod' ? kodDogrula() : adim === 'unuttum' ? unuttum() : adim === 'sifreOlustur' ? sifreyiOlustur() : sifreKaydet())
          }}
          className="flex flex-col"
          style={{ gap: f(14) }}
        >
          {adim === 'unuttum' ? (
            <Girdi ikon={D.posta} olcek={olcek}>
              <input type="email" value={eposta} onChange={(e) => setEposta(e.target.value)} placeholder="E-posta adresi" aria-label="E-posta adresi" autoComplete="email" autoFocus className={giris} />
            </Girdi>
          ) : adim === 'sifreOlustur' ? null : (
            <KodKutusu deger={kod} degis={setKod} olcek={olcek} onTamam={adim === 'kod' ? (k) => void kodDogrula(k) : undefined} />
          )}
          {adim === 'yeniSifre' && sifreAlani('Yeni şifren')}
          {adim === 'sifreOlustur' && sifreAlani('Yeni şifren')}
          {(adim === 'kod' || adim === 'yeniSifre') && (
            <p className="mx-auto w-max rounded-full bg-[color:var(--g-f1edfb,#f1edfb)] font-medium" style={{ fontSize: f(13), padding: `${f(5)}px ${f(14)}px`, color: INK }}>
              ⏱ Kod <b>10 dakika</b> geçerlidir · Gereksiz klasörüne de bak
            </p>
          )}
          {anaDugme(adim === 'kod' ? 'Kodu Doğrula' : adim === 'unuttum' ? 'Kod Gönder' : adim === 'sifreOlustur' ? 'Şifreyi Oluştur' : 'Şifreyi Kaydet')}
          {notKutusu}
          {(adim === 'kod' || adim === 'yeniSifre') && (
            <button type="button" onClick={() => void tekrarGonder()} disabled={mesgul || kalan > 0} className="mx-auto font-semibold disabled:opacity-60" style={{ fontSize: f(14.5), color: MOR, minHeight: 36 }}>
              {kalan > 0 ? `Kodu tekrar gönder (${kalan} sn)` : 'Kodu tekrar gönder'}
            </button>
          )}
          <button type="button" onClick={() => { sfx('tap'); if (adim === 'sifreOlustur') void sifresizOturumuKapat(); setAdim('form') }} className="mx-auto font-semibold underline" style={{ fontSize: f(13), color: SOFT, minHeight: 32 }}>
            {adim === 'kod' ? 'E-postayı değiştir / geri dön' : 'Girişe geri dön'}
          </button>
        </form>
      </section>
    )

  const misafir = (
    <button type="button" onClick={() => { if (mesgul) return; sfx('whoosh'); misafirBasla() }} className="flex items-center justify-center border-[1.5px] border-[color:var(--g-ddd0f8,#ddd0f8)] bg-[color:var(--g-efe8fd,#efe8fd)] font-bold transition active:scale-[0.985]" style={{ minHeight: f(46), borderRadius: f(23), gap: f(11), fontSize: f(16.5), color: 'var(--g-7a4fd0,#7a4fd0)' }}>
      <Ikon d={D.kisiArti} boy={f(23)} renk="var(--g-7a4fd0,#7a4fd0)" />
      Misafir olarak dene
    </button>
  )

  // eski ya da birden çok türle giren hesap: bir kez hangi panelin açılacağı sorulur
  if (rolSor)
    return (
      <section className="flex w-full flex-col bg-white/90 shadow-[0_20px_50px_rgba(80,60,150,0.16)]" style={{ borderRadius: f(32), padding: f(24), gap: f(10), color: INK }} aria-label="Hesap türü">
        <h2 className="mk-display text-center" style={{ fontSize: f(23), marginBottom: f(6) }}>Nasıl devam edeceksin?</h2>
        {([['ogrenci', 'Öğrenci / Veli'], ['ogretmen', 'Öğretmen']] as const).map(([id, yazi]) => (
          <button key={id} type="button" disabled={mesgul} onClick={() => { sfx('tap'); void gir(id) }} className="border-[1.5px] border-[color:var(--g-cdbbf6,#cdbbf6)] bg-white font-bold transition disabled:opacity-60" style={{ height: f(46), borderRadius: f(23), fontSize: f(16), color: MOR }}>{yazi}</button>
        ))}
        {notKutusu}
      </section>
    )

  return (
    <section className={`flex w-full flex-col ${tur ? 'bg-white/80' : 'bg-white/90 shadow-[0_20px_50px_rgba(80,60,150,0.16)]'}`} style={{ borderRadius: tur ? 0 : f(32), padding: dar ? `${f(14)}px ${f(20)}px ${f(9)}px` : `${f(22)}px ${f(26)}px ${f(16)}px`, color: INK }} aria-label={tur ? 'Üyelik formu' : 'Giriş yap'}>
      {!tur && <h2 className="mk-display leading-tight" style={{ fontSize: f(24), marginBottom: f(dar ? 9 : 13) }}>{sifreYenile ? 'Yeni şifreni belirle' : kodlu ? 'Sınıfa Katıl' : 'Üye Girişi'}</h2>}
      <form onSubmit={(e) => { e.preventDefault(); void gir() }} className="flex flex-col" style={{ gap: f(dar ? 9 : 12) }}>
        {hesabimVar && <p className="font-medium" style={{ fontSize: f(14.5), color: SOFT }}>MentaDers hesabın var mı? <button type="button" onClick={() => { sfx('tap'); hesabimVar() }} className="min-h-[44px] px-1 font-bold underline" style={{ color: MOR }}>Hesabınla katıl</button></p>}
        {kodlu && !sifreYenile && (
          <Girdi ikon={D.kitap} olcek={olcek}>
            <input value={sinifKodu} onChange={(e) => setSinifKodu(bagKodu(e.target.value, 6))} placeholder="Öğretmenin verdiği sınıf kodu" aria-label="Sınıf kodu" autoComplete="off" autoCapitalize="characters" spellCheck={false} className={giris} />
          </Girdi>
        )}
        {tur && (
          <Girdi ikon={D.kisiler} olcek={olcek}>
            <input value={ad} onChange={(e) => { setAd(e.target.value.slice(0, 16)); setOneri([]) }} placeholder={aile ? 'Çocuğun takma adı' : 'Görünecek adın'} aria-label={aile ? 'Çocuğun takma adı' : 'Görünecek ad'} autoComplete="off" className={giris} />
          </Girdi>
        )}
        <AdOnerileri oneri={oneri} sec={(o) => { setAd(o); setOneri([]); setNot('') }} />
        {aile && (
          <>
            {/* sınıf koduyla katılanın sınıfı öğretmenin sınıfından gelir */}
            {!kodlu && <div className="flex items-center justify-between" role="radiogroup" aria-label="Çocuğun sınıfı" style={{ gap: f(8) }}>
              {([1, 2, 3, 4] as const).map((g) => (
                <button key={g} type="button" role="radio" aria-checked={sinif === g} onClick={() => { sfx('tap'); setSinif(g) }} className="flex-1 whitespace-nowrap border-[1.5px] font-bold transition" style={{ height: f(46), borderRadius: f(16), fontSize: f(14.5), borderColor: sinif === g ? MOR : 'var(--g-d3c9f1,#d3c9f1)', background: sinif === g ? MOR : '#fff', color: sinif === g ? '#fff' : INK }}>{g}. sınıf</button>
              ))}
            </div>}
          </>
        )}
        {!sifreYenile && <Girdi ikon={D.posta} olcek={olcek}>
          <input type="email" value={eposta} onChange={(e) => setEposta(e.target.value)} placeholder={aile ? 'Velinin e-posta adresi' : 'E-posta adresi'} aria-label="E-posta adresi" autoComplete="email" className={giris} />
        </Girdi>}
        {/* üye olurken şifre, kod doğrulandıktan sonra sorulur (bulut kapalıyken cihaz hesabı için burada) */}
        {(!tur || !bulutVar) && sifreAlani(sifreYenile ? 'Yeni şifren' : 'Şifre', !tur && !sifreYenile)}
        {tur && bulutVar && (
          <p className="font-medium" style={{ fontSize: f(13), color: SOFT, marginTop: f(-4) }}>
            {aile ? 'E-postanıza 6 haneli bir kod göndereceğiz. Kodu yazdıktan sonra şifrenizi oluşturacaksınız.' : 'E-postana 6 haneli bir kod göndereceğiz. Kodu yazdıktan sonra şifreni oluşturacaksın.'}
          </p>
        )}
        {tur && (
          <label className="flex cursor-pointer items-start font-medium leading-snug" style={{ gap: f(10), fontSize: f(14), minHeight: f(44) }}>
            <input type="checkbox" checked={onay} onChange={(e) => { setOnay(e.target.checked); setNot('') }} aria-label="Gizlilik ve KVKK onayı" className="mt-px shrink-0 accent-[color:var(--g-6a4fd8,#6a4fd8)]" style={{ width: f(22), height: f(22) }} />
            <span>
              {aile && 'Çocuğun velisiyim. '}
              <button type="button" onClick={(e) => { e.preventDefault(); setGizlilik(true) }} className="font-bold underline" style={{ color: MOR }}>Gizlilik ve KVKK metnini</button> okudum, {aile ? 'çocuğumun bilgilerinin bu metne göre kullanılmasını onaylıyorum.' : 'onaylıyorum.'}
            </span>
          </label>
        )}
        {!tur && !sifreYenile && <div className="flex items-center justify-between" style={{ fontSize: f(14.5) }}>
          <label className="flex min-h-[44px] cursor-pointer items-center font-medium" style={{ gap: f(10) }}>
            <input type="checkbox" checked={hatirla} onChange={(e) => setHatirla(e.target.checked)} className="accent-[color:var(--g-6a4fd8,#6a4fd8)]" style={{ width: f(19), height: f(19) }} />
            Beni hatırla
          </label>
          <button type="button" onClick={() => void unuttum()} className="min-h-[44px] font-medium" style={{ color: MOR }}>
            Şifremi unuttum?
          </button>
        </div>}
        {anaDugme(sifreYenile ? 'Şifreyi Kaydet' : !tur ? (kodlu ? 'Giriş Yap ve Katıl' : 'Giriş Yap  →') : bulutVar ? 'Kod Gönder' : 'Üye Ol')}
        {!tur && !sifreYenile && !kodlu && (
          <>
            {!dar && <p aria-hidden className="flex items-center font-semibold" style={{ fontSize: f(13), gap: f(12), color: SOFT }}><span className="h-px flex-1 bg-[color:var(--g-ddd4f3,#ddd4f3)]" />veya<span className="h-px flex-1 bg-[color:var(--g-ddd4f3,#ddd4f3)]" /></p>}
            {misafir}
          </>
        )}
        {notKutusu}
        {uyeOl && !sifreYenile && <p className="text-center font-medium" style={{ fontSize: f(14.5), color: SOFT }}>Hesabın yok mu? <button type="button" onClick={() => { sfx('tap'); uyeOl() }} className="min-h-[44px] px-1 font-bold underline" style={{ color: MOR }}>Üye ol</button></p>}
        {/* hesap açmadan önce okunabilsin (üyelik formunda onay kutusunun içindedir) */}
        {!tur && <button type="button" onClick={() => setGizlilik(true)} className="mx-auto min-h-[44px] px-3 font-semibold underline" style={{ fontSize: f(13.5), color: MOR }}>
          Gizlilik ve KVKK
        </button>}
      </form>
      {gizlilik && (
        <Modal onClose={() => setGizlilik(false)} label="Gizlilik ve KVKK">
          <div className="flex max-h-[70dvh] flex-col gap-3">
            <div className="overflow-y-auto pr-1">
              <GizlilikMetni />
            </div>
            <button onClick={() => setGizlilik(false)} className="mk-display mx-auto min-h-[44px] rounded-full bg-[color:var(--g-5b3fd6,#5b3fd6)] px-8 text-[17px] text-white">
              Kapat
            </button>
          </div>
        </Modal>
      )}
    </section>
  )
}

const Paketler = import.meta.env.DEV && ODEME_ACIK ? lazy(() => import('./AbonelikSekmesi').then((m) => ({ default: m.AbonelikSekmesi }))) : null

export function GirisScreen() {
  const ekran = useGame((s) => s.screen)
  useEffect(() => misafirBitir(), []) // giriş sayfasına dönen misafirin yaptıkları silinir
  const [w, setW] = useState(window.innerWidth)
  useEffect(() => {
    const f = () => setW(window.innerWidth)
    window.addEventListener('resize', f)
    return () => window.removeEventListener('resize', f)
  }, [])
  // yarım kalan üyelik (kod/şifre adımı) kendi formunda açılır
  const [ilk] = useState(() => (bulutVar ? bekleyenOku() : null))
  const [uyelik, setUyelik] = useState(() => (ekran.name === 'giris' && !!ekran.yeni) || !!ilk?.tur)
  const [tur, setTur] = useState<Tur | null>(ilk?.tur ?? null)
  /** giriş penceresi; şifre yenileme, yarım kalan kod adımı ve gösterilecek not varsa kendiliğinden açılır */
  const [acik, setAcik] = useState(!!ilk && !ilk.tur)
  const zorunlu = ekran.name === 'giris' && !ekran.yeni && (!!ekran.sifre || !!ekran.bilgi)
  useEffect(() => { if (zorunlu) { setUyelik(false); setAcik(true) } }, [zorunlu])
  /** girişten ya da üyelikten sonra abonelik sayfası açılır */
  const [yenile, setYenile] = useState(false)
  const [sinifla, setSinifla] = useState(false)
  const [bilgi, setBilgi] = useState('')
  const vazgec = () => {
    // kod doğrulandı ama şifre konmadıysa açılmış oturum da kapanır: hesaba şifresiz girilmesin
    if (bulutVar && bekleyenOku()?.adim === 'sifreOlustur') void sifresizOturumuKapat()
    bekleyenYaz(null)
  }
  const uyeOl = (abone = false) => { say('uyelik-ac'); setAcik(false); setYenile(abone); setTur(null); setUyelik(true) }
  const giriseDon = (y = false, not = '') => { vazgec(); setUyelik(false); setTur(null); setAcik(true); setYenile(y); setSinifla(false); setBilgi(not) }
  const sinifGiris = () => { giriseDon(false, 'Sınıf kodunu ve aile hesabının bilgilerini yaz. Öğretmen hesabıyla katılınmaz.'); setSinifla(true) }
  const kapat = () => { sfx('tap'); vazgec(); setAcik(false); setYenile(false); setSinifla(false); setBilgi('') }
  const git = (hedef: MenuHedef) => {
    if (hedef === 'ana') { vazgec(); setUyelik(false); setTur(null); setYenile(false); return }
    if (hedef === 'gelisim') return giriseDon(false, 'Gelişim raporu Ebeveyn Paneli’nde. Hesabınızla giriş yapıp “Veli”yi seçin.')
    // hesapsız gezinti: sınıf seçilir, istenen bölüm açılır
    misafirBasla(hedef === 'oyunlar' || hedef === 'dersler' || hedef === 'lab' || hedef === 'testler' ? { name: 'panel', sekme: hedef } : { name: 'hazine', tab: 'rozet' })
  }
  if (uyelik)
    return (
      <UyelikSayfasi tur={tur} sec={(t) => { vazgec(); setTur(t) }} sinifGiris={sinifGiris} yenile={() => giriseDon(true, 'Üyeliğini yenilemek için hesabınla giriş yap.')} form={tur && <Kart key={tur} tur={tur} hesabimVar={tur === 'sinif' ? sinifGiris : undefined} yenile={yenile} olcek={w >= 860 ? 1.1 : 1} />} menu={w >= 1180 ? 'tam' : w >= 900 ? 'yazi' : null} git={git} giris={() => giriseDon(yenile)} bilgi={ekran.name === 'giris' && ekran.yeni ? ekran.bilgi : undefined} />
    )
  return (
    <>
      <TanitimSayfasi kapali={acik} girisYap={() => setAcik(true)} uyeOl={() => uyeOl()} git={git} dersAc={(d) => misafirBasla(undefined, d)} paketler={Paketler && <Suspense fallback={<div className="min-h-[600px]" />}><Paketler anaSayfa={() => uyeOl()} hesapAc={() => uyeOl(true)} /></Suspense>} />
      {acik && <GirisPenceresi kapat={kapat}>
        {bilgi && <p role="status" className="mb-2 rounded-[16px] bg-white px-4 py-2 text-center text-[16px] font-bold" style={{ color: INK }}>{bilgi}</p>}
        <div className="rounded-[37px] bg-white"><Kart key={`${yenile}${sinifla}${zorunlu}`} olcek={w >= 700 ? 1.15 : 1} dar={w < 480} yenile={yenile} sinifla={sinifla} uyeOl={() => { vazgec(); setSinifla(false); setBilgi(''); uyeOl(yenile) }} /></div>
      </GirisPenceresi>}
    </>
  )
}

function GirisPenceresi({ kapat, children }: { kapat: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const kapatRef = useRef(kapat)
  kapatRef.current = kapat
  useEffect(() => {
    const once = document.activeElement as HTMLElement | null
    ref.current?.focus()
    // Gizlilik penceresi öndeyse Esc giriş penceresini kapatmaz
    const tus = (e: KeyboardEvent) => { if (e.key === 'Escape' && !ref.current?.querySelector('[role=dialog]')) kapatRef.current() }
    window.addEventListener('keydown', tus)
    return () => { window.removeEventListener('keydown', tus); setTimeout(() => once?.isConnected && once.focus()) }
  }, [])
  return (
    <div className="absolute inset-0 z-40 overflow-y-auto bg-[#10204a]/55">
      <div className="flex min-h-full items-center justify-center p-3">
        <div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label="Giriş yap" className="mk-giris-kart w-full max-w-[460px] outline-none" style={{ ...MAVI, color: INK }}>
          <div className="mb-2 flex justify-end"><button onClick={kapat} className="min-h-[44px] rounded-full bg-white px-5 text-[16px] font-bold">Kapat</button></div>
          {children}
        </div>
      </div>
    </div>
  )
}
