/**
 * GİRİŞ — MentaDers karşılama sayfası; referansla aynı yerleşim (docs/reference/mentaclass-giris-referans.png).
 * Geniş ekranda referansın ölçüleriyle (1220×941'lik sahne) kurulur ve ekrana oranlanır; dar ekranda (telefon/tablet)
 * aynı öğeler alt alta dizilir ve tilki resmi + arka plan yine görünür.
 * NOT: Hesap sunucusu yoktur. E-posta ve şifre hiçbir yere gönderilmez, kaydedilmez; "Giriş Yap" uygulamayı bu cihazdaki
 * kayıtla açar. Google/Apple ve "Şifremi unuttum" henüz bağlı değildir (dokununca bunu söyler).
 */
import { useEffect, useState, type CSSProperties, type ReactNode, useRef, useLayoutEffect } from 'react'
import { misafirBasla, misafirBitir, useGame } from '../state/store'
import { GIZLILIK_TARIHI, GizlilikMetni } from '../components/Gizlilik'
import { Modal } from '../components/SettingsDialog'
import { rolDenetle, yerelRol, yerelRolYaz } from '../bulut/rolKilidi'
import { epostaDenetle, sifreDenetle, yerelGiris, yerelKayit, yerelOturumYaz } from '../bulut/yerelHesap'
import { BEKLEYEN_ANAHTAR, bulutVar, girisYap, hatirlaYaz, kayitOl, kodlaOnayla, kodTemizle, onayYenidenGonder, sifreKoduyla, sifreOlustur, sifreSifirla, sifresizOturumuKapat, simdiGonder, yeniSifreKaydet } from '../bulut/hesap'
import { Logo } from '../components/Logo'
import { sfx } from '../audio/sfx'

const INK = '#1f1a4d'
const MOR = '#6a4fd8'
const SOFT = '#3f416e'
const ART = '/assets/art/giris'
const solmaz = (m: string): CSSProperties => ({ maskImage: m, WebkitMaskImage: m })

/* ---------------------------------------------------------------- küçük çizimler */
const Ikon = ({ d, boy = 22, renk = MOR, kalin = 2 }: { d: string; boy?: number; renk?: string; kalin?: number }) => (
  <svg width={boy} height={boy} viewBox="0 0 24 24" fill="none" stroke={renk} strokeWidth={kalin} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={d} />
  </svg>
)
const D = {
  kitap: 'M3 5.5c3-1.2 6-1.2 9 .5 3-1.7 6-1.7 9-.5v13c-3-1.2-6-1.2-9 .5-3-1.7-6-1.7-9-.5zM12 6v13',
  cubuk: 'M5 20v-6M12 20V9M19 20V4',
  kupa: 'M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.5 20h7',
  posta: 'M3 6h18v12H3zM3 7l9 6 9-6',
  kilit: 'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3',
  goz: 'M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6zM12 9.500a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM4 4l16 16',
  cihaz: 'M3 5h13v9H3zM7 18h5M9.5 14v4M18 9h3v10h-3z',
  sonsuz: 'M7.5 9a3 3 0 1 0 0 6c2.5 0 6.5-6 9-6a3 3 0 1 1 0 6c-2.5 0-6.5-6-9-6z',
  kisiler: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 19c.5-3 2.8-4.5 6-4.500s5.5 1.5 6 4.500M16.5 10.500a2.5 2.5 0 1 0 0-5M18 14.800c1.8.5 2.8 1.8 3 4.2',
  kalkan: 'M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6zM9 12l2.2 2.200L15 10',
}
function Girdi({ ikon, olcek, children }: { ikon: string; olcek: number; children: ReactNode }) {
  return (
    <label className="flex items-center border-[1.5px] border-[#d5d0ea] bg-white focus-within:border-[#7b5fe0]" style={{ height: 44 * olcek, borderRadius: 14 * olcek, fontSize: 15 * olcek, paddingInline: 16 * olcek, gap: 12 * olcek }}>
      <Ikon d={ikon} boy={20 * olcek} renk="#4a4d78" kalin={1.8} />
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
          <span key={i} aria-hidden className="mk-display grid place-items-center bg-white transition" style={{ width: `min(${f(46)}px, 14.5%)`, aspectRatio: '46 / 56', borderRadius: f(14), fontSize: f(26), border: `2.5px solid ${aktif ? MOR : deger[i] ? '#9d88ec' : '#d5d0ea'}`, boxShadow: aktif ? '0 0 0 4px rgba(106,79,216,0.18)' : `0 ${f(4)}px 0 #ebe6fb`, color: INK }}>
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
type Bekleyen = { eposta: string; adim: 'kod' | 'yeniSifre' | 'sifreOlustur'; ad?: string; /** son gönderim anı */ t: number }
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
function Kart({ olcek = 1 }: { olcek?: number }) {
  const go = useGame((s) => s.go)
  const grade = useGame((s) => s.grade)
  const setNickname = useGame((s) => s.setNickname)
  const rol = useGame((s) => s.rol)
  const [gizlilik, setGizlilik] = useState(false)
  /** hesap açma: Gizlilik ve KVKK metni onayı (baştan işaretsiz; onaysız hesap açılmaz) */
  const [onay, setOnay] = useState(false)
  const ONAY_EKSIK = `Devam etmek için Gizlilik ve KVKK metnini okuyup kutuyu işaretle${rol === 'ogrenci' ? 'yin' : ''}.`
  const setRol = useGame((s) => s.setRol)
  const [sekme, setSekme] = useState<'giris' | 'yeni'>(() => { const s = useGame.getState().screen; return s.name === 'giris' && s.yeni ? 'yeni' : 'giris' })
  useEffect(() => misafirBitir(), []) // giriş sayfasına dönen misafirin yaptıkları silinir
  const [ilk] = useState(() => (bulutVar ? bekleyenOku() : null))
  const [adim, setAdimHam] = useState<Adim>(ilk?.adim ?? 'form')
  const [kod, setKod] = useState('')
  /** son kod gönderimi: "Kodu tekrar gönder" kısa süre kilitli kalır */
  const [gonderim, setGonderim] = useState(() => (ilk ? ilk.t : 0))
  const [simdi, setSimdi] = useState(() => Date.now())
  const [ad, setAd] = useState(ilk?.ad ?? '')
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
      bekleyenYaz({ eposta: eposta.trim(), adim: a, ad: ad.trim() || undefined, t: g })
    } else bekleyenYaz(null)
  }
  /** şifre yenileme bağlantısıyla gelindi: yalnızca yeni şifre sorulur */
  const sifreYenile = useGame((s) => s.screen.name === 'giris' && s.screen.sifre === true)
  const f = (n: number) => n * olcek

  const devam = (yeniAd?: string) => {
    sfx('whoosh')
    hatirlaYaz(sekme === 'yeni' || hatirla)
    useGame.setState({ oturum: true })
    if (yeniAd) {
      setNickname(yeniAd)
      void simdiGonder() // yeni hesabın takma adı beklemeden buluta yazılsın
    }
    const g = useGame.getState().grade
    go(g !== null ? { name: 'panel' } : { name: 'grade' })
  }
  const gir = async () => {
    // bulut kapalıysa (yapılandırılmamış): e-posta/şifre kullanılmaz, uygulama bu cihazdaki kayıtla açılır
    if (!bulutVar) {
      // hesap sunucusu bağlanana kadar bilgiler doğrulanamaz; yine de boş geçilmesin
      if (mesgul) return
      const e0 = epostaDenetle(eposta)
      if (!e0.ok) return setNot(e0.hata)
      if (sekme === 'yeni' && !ad.trim()) return setNot('Bir takma ad seç.')
      if (sekme === 'yeni' && !onay) return setNot(ONAY_EKSIK)
      // rol kilidi (bu cihazdaki kayıtla): aynı e-posta hem öğrenci hem öğretmen olamaz
      const d = rolDenetle(eposta, yerelRol(eposta), rol)
      if (!d.ok) return setNot(d.hata)
      // yalnızca bu cihazda açılmış hesap, doğru şifreyle girebilir (şifre tuzlu özet olarak saklanır)
      setMesgul(true)
      const h = sekme === 'yeni' ? await yerelKayit(eposta, sifre) : await yerelGiris(eposta, sifre)
      setMesgul(false)
      if (!h.ok) return setNot(h.hata)
      yerelRolYaz(eposta, rol)
      yerelOturumYaz(eposta)
      sfx('whoosh')
      useGame.setState({ oturum: true })
      if (sekme === 'yeni' && ad.trim()) setNickname(ad.trim())
      return go(grade !== null && sekme === 'giris' ? { name: 'panel' } : { name: 'grade' })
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
      return r.ok ? devam() : setNot(r.hata ?? '')
    }
    const e1 = epostaDenetle(eposta)
    if (!e1.ok) return setNot(e1.hata)
    if (sekme === 'yeni' && !ad.trim()) return setNot('Bir takma ad seç.')
    if (sekme === 'yeni' && !onay) return setNot(ONAY_EKSIK)
    setMesgul(true)
    setNot('')
    const r = sekme === 'yeni' ? await kayitOl(eposta, rol, ad, GIZLILIK_TARIHI) : await girisYap(eposta, sifre, rol)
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
    devam(sekme === 'yeni' ? ad.trim() : undefined)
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
    devam(ad.trim() || undefined)
  }
  /** şifremi unuttum: kod gönder */
  const unuttum = async () => {
    sfx('tap')
    if (!bulutVar) return setNot('Şifre yenileme henüz bağlı değil.')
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
    devam()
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
    devam(ad.trim() || undefined)
  }
  const tekrarGonder = async () => {
    sfx('tap')
    if (mesgul || kalan > 0) return
    setMesgul(true)
    setNot('')
    // Hesap bu arada onaylandıysa sunucu yeni kod YOLLAMAZ ama yine "tamam" der. Şifre biliniyorsa önce giriş
    // denenir: onaylı hesap doğrudan içeri girer, onaysız hesaba yeni kod gider.
    if (adim === 'kod' && sifre.length >= 6) {
      const g = await girisYap(eposta, sifre, rol)
      if (g.ok) {
        setMesgul(false)
        bekleyenYaz(null)
        return devam(ad.trim() || undefined)
      }
    }
    const r = adim === 'yeniSifre' ? await sifreSifirla(eposta) : await onayYenidenGonder(eposta)
    setMesgul(false)
    if (!r.ok) return r.bekle ? setAdim(adim, r.hata, r.bekle) : setNot(r.hata ?? '')
    setAdim(adim, adim === 'kod' && sifre.length < 6
      ? 'Yeni kod istendi, en son gelen kodu yaz. Kod gelmezse hesabın onaylanmış olabilir: geri dönüp “Giriş Yap”ı dene.'
      : 'Yeni kod gönderildi. Gereksiz klasörüne de bak ve en son gelen kodu yaz.')
  }
  const giris = 'min-w-0 flex-1 bg-transparent font-semibold outline-none placeholder:font-medium placeholder:text-[#5d6088]'
  const notKutusu = not && (
    <p role="status" className="rounded-[12px] bg-[#f1edfb] px-3 py-2 text-center font-semibold" style={{ fontSize: f(13), color: INK }}>
      {not}
    </p>
  )
  const anaDugme = (yazi: string) => (
    <button type="submit" disabled={mesgul} className="font-bold text-white shadow-[0_8px_18px_rgba(106,79,216,0.35)] transition active:scale-[0.985] disabled:opacity-60" style={{ height: f(46), borderRadius: f(23), fontSize: f(16.5), background: MOR }}>
      {mesgul ? 'Bekle…' : yazi}
    </button>
  )
  const sifreAlani = (yer: string) => (
    <Girdi ikon={D.kilit} olcek={olcek}>
      <input type={goster ? 'text' : 'password'} value={sifre} onChange={(e) => setSifre(e.target.value)} placeholder={yer} aria-label={yer} autoComplete="new-password" className={giris} />
      <button type="button" onClick={() => setGoster((g) => !g)} aria-label={goster ? 'Şifreyi gizle' : 'Şifreyi göster'} aria-pressed={goster}>
        <Ikon d={D.goz} boy={f(21)} renk="#4a4d78" kalin={1.8} />
      </button>
    </Girdi>
  )

  /* kod adımları: kayıt kodu · şifremi unuttum (e-posta) · kod + yeni şifre */
  if (adim !== 'form' && !sifreYenile)
    return (
      <section className="flex w-full flex-col bg-white/90 text-center shadow-[0_20px_50px_rgba(80,60,150,0.16)]" style={{ borderRadius: f(38), padding: `${f(26)}px ${f(26)}px ${f(26)}px`, color: INK }} aria-label={adim === 'kod' ? 'E-posta doğrulama' : adim === 'sifreOlustur' ? 'Şifre oluşturma' : 'Şifre yenileme'}>
        <span aria-hidden className="mx-auto grid place-items-center rounded-full bg-[#f1edfb]" style={{ width: f(58), height: f(58), marginBottom: f(10) }}>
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
              <b className="break-all" style={{ color: INK }}>{eposta}</b> doğrulandı. Girmeden önce hesabın için bir şifre belirle (en az 8 karakter, harf ve rakam).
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
            <p className="mx-auto w-max rounded-full bg-[#f1edfb] font-medium" style={{ fontSize: f(13), padding: `${f(5)}px ${f(14)}px`, color: INK }}>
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

  return (
    <section className="flex w-full flex-col bg-white/90 shadow-[0_20px_50px_rgba(80,60,150,0.16)]" style={{ borderRadius: f(38), padding: `${f(22)}px ${f(30)}px ${f(20)}px`, color: INK }} aria-label={sekme === 'giris' ? 'Giriş yap' : 'Hesap oluştur'}>
      <div className="grid grid-cols-2" role="tablist" style={{ fontSize: f(16), marginBottom: f(sekme === 'giris' ? 26 : 16) }}>
        {([['giris', 'Giriş Yap'], ['yeni', 'Hesap Oluştur']] as const).map(([id, yazi]) => (
          <button key={id} role="tab" aria-selected={sekme === id} onClick={() => { sfx('tap'); setSekme(id); setNot('') }} className="font-bold transition" style={{ height: f(40), borderRadius: f(20), color: sekme === id ? MOR : INK, background: sekme === id ? '#fff' : 'transparent', boxShadow: sekme === id ? `0 ${f(3)}px 0 ${MOR}, 0 6px 14px rgba(80,60,150,0.12)` : 'none' }}>
            {yazi}
          </button>
        ))}
      </div>
      <h2 className="mk-display leading-tight" style={{ fontSize: f(25) }}>
        {sekme === 'giris' ? 'Tekrar Hoş Geldin!' : 'Aramıza Hoş Geldin!'} <span aria-hidden>👋</span>
      </h2>
      <p className="font-medium" style={{ fontSize: f(15.5), marginTop: f(6), marginBottom: f(20), color: SOFT }}>
        {sekme === 'giris' ? 'Öğrenmeye kaldığın yerden devam et.' : 'Takma adını seç, maceraya başla.'}
      </p>
      <div className="grid grid-cols-2 border-[1.5px] border-[#d5d0ea] bg-[#f6f3fd]" role="radiogroup" aria-label="Kimsin?" style={{ borderRadius: f(16), padding: f(4), gap: f(4), marginBottom: f(14), fontSize: f(15) }}>
        {([['ogrenci', 'Öğrenciyim'], ['ogretmen', 'Öğretmenim']] as const).map(([id, yazi]) => (
          <button key={id} type="button" role="radio" aria-checked={rol === id} onClick={() => { sfx('tap'); setRol(id); setOnay(false) /* onay cümlesi türe göre değişir */ }} className="font-bold transition" style={{ height: f(38), borderRadius: f(12), background: rol === id ? MOR : 'transparent', color: rol === id ? '#fff' : INK }}>
            {yazi}
          </button>
        ))}
      </div>
      <form onSubmit={(e) => { e.preventDefault(); void gir() }} className="flex flex-col" style={{ gap: f(14) }}>
        {sekme === 'yeni' && !sifreYenile && (
          <Girdi ikon={D.kisiler} olcek={olcek}>
            <input value={ad} onChange={(e) => setAd(e.target.value.slice(0, 16))} placeholder="Takma adın" aria-label="Takma adın" autoComplete="off" className={giris} />
          </Girdi>
        )}
        {!sifreYenile && <Girdi ikon={D.posta} olcek={olcek}>
          <input type="email" value={eposta} onChange={(e) => setEposta(e.target.value)} placeholder="E-posta adresi" aria-label="E-posta adresi" autoComplete="email" className={giris} />
        </Girdi>}
        {/* hesap açarken şifre kod doğrulandıktan sonra sorulur (bulut kapalıyken cihaz hesabı için burada) */}
        {(sekme === 'giris' || sifreYenile || !bulutVar) && <Girdi ikon={D.kilit} olcek={olcek}>
          <input type={goster ? 'text' : 'password'} value={sifre} onChange={(e) => setSifre(e.target.value)} placeholder={sifreYenile ? 'Yeni şifren' : 'Şifre'} aria-label={sifreYenile ? 'Yeni şifren' : 'Şifre'} autoComplete={sekme === 'giris' && !sifreYenile ? 'current-password' : 'new-password'} className={giris} />
          <button type="button" onClick={() => setGoster((g) => !g)} aria-label={goster ? 'Şifreyi gizle' : 'Şifreyi göster'} aria-pressed={goster}>
            <Ikon d={D.goz} boy={f(21)} renk="#4a4d78" kalin={1.8} />
          </button>
        </Girdi>}
        {sekme === 'yeni' && !sifreYenile && bulutVar && (
          <p className="font-medium" style={{ fontSize: f(13), color: SOFT, marginTop: f(-4) }}>
            E-postana 6 haneli bir kod göndereceğiz. Kodu yazdıktan sonra şifreni oluşturacaksın.
          </p>
        )}
        {sekme === 'yeni' && !sifreYenile && (
          <label className="flex cursor-pointer items-start font-medium leading-snug" style={{ gap: f(10), fontSize: f(14), minHeight: f(44) }}>
            <input type="checkbox" checked={onay} onChange={(e) => { setOnay(e.target.checked); setNot('') }} aria-label="Gizlilik ve KVKK onayı" className="mt-px shrink-0 accent-[#6a4fd8]" style={{ width: f(22), height: f(22) }} />
            <span>
              {rol === 'ogrenci' && 'Çocuğun velisiyim. '}
              <button type="button" onClick={(e) => { e.preventDefault(); setGizlilik(true) }} className="font-bold underline" style={{ color: MOR }}>Gizlilik ve KVKK metnini</button> okudum, {rol === 'ogrenci' ? 'çocuğumun bilgilerinin bu metne göre kullanılmasını onaylıyorum.' : 'onaylıyorum.'}
            </span>
          </label>
        )}
        {(sekme === 'giris' || sifreYenile) && <div className="flex items-center justify-between" style={{ fontSize: f(15), marginTop: f(8), marginBottom: f(2) }}>
          <label className="flex cursor-pointer items-center font-medium" style={{ gap: f(10) }}>
            <input type="checkbox" checked={hatirla} onChange={(e) => setHatirla(e.target.checked)} className="accent-[#6a4fd8]" style={{ width: f(19), height: f(19) }} />
            Beni hatırla
          </label>
          <button type="button" onClick={() => void unuttum()} className="font-medium" style={{ color: MOR }}>
            Şifremi unuttum?
          </button>
        </div>}
        <button type="submit" disabled={mesgul} className="font-bold text-white shadow-[0_8px_18px_rgba(106,79,216,0.35)] transition active:scale-[0.985] disabled:opacity-60" style={{ height: f(43), borderRadius: f(22), fontSize: f(16.5), background: MOR, marginTop: f(4) }}>
          {mesgul ? 'Bekle…' : sifreYenile ? 'Şifreyi Kaydet' : sekme === 'giris' ? 'Giriş Yap' : bulutVar ? 'Kod Gönder' : 'Hesap Oluştur'}
        </button>
        {!sifreYenile && rol === 'ogrenci' && (
          <button type="button" onClick={() => { if (mesgul) return; sfx('whoosh'); misafirBasla() }} className="flex flex-col items-center justify-center border-[1.5px] border-[#cdbbf6] bg-white leading-tight transition active:scale-[0.985]" style={{ minHeight: f(46), borderRadius: f(23), color: MOR }}>
            <span className="font-bold" style={{ fontSize: f(15.5) }}>Misafir olarak dene</span>
            <span className="font-semibold" style={{ fontSize: f(12), color: SOFT }}>Hesap gerekmez, yaptıkların kaydedilmez</span>
          </button>
        )}
        {notKutusu}
        {/* hesap açarken onay kutusunun içindedir */}
        {(sekme === 'giris' || sifreYenile) && <button type="button" onClick={() => setGizlilik(true)} className="mx-auto font-semibold underline" style={{ fontSize: f(12.5), color: MOR }}>
          Gizlilik ve KVKK
        </button>}
      </form>
      {gizlilik && (
        <Modal onClose={() => setGizlilik(false)} label="Gizlilik ve KVKK">
          <div className="flex max-h-[70dvh] flex-col gap-3">
            <div className="overflow-y-auto pr-1">
              <GizlilikMetni />
            </div>
            <button onClick={() => setGizlilik(false)} className="mk-display mx-auto min-h-[44px] rounded-full bg-[#5b3fd6] px-8 text-[17px] text-white">
              Kapat
            </button>
          </div>
        </Modal>
      )}
    </section>
  )
}

const OZELLIK: [string, string][] = [[D.kitap, 'Eğlenceli Dersler'], [D.cubuk, 'Kişiselleştirilmiş Plan'], [D.kupa, 'Rozet ve Ödüller']]
const ALT: [string, string, string][] = [[D.cihaz, 'Telefon, Tablet,', 'Bilgisayar'], [D.sonsuz, 'Oyunla', 'Öğrenme'], [D.kisiler, 'Veli', 'Paneli'], [D.kalkan, 'Güvenli', 'Ortam']]
function useEkran() {
  const [e, setE] = useState(() => ({ w: window.innerWidth, h: window.innerHeight }))
  useEffect(() => {
    const f = () => setE({ w: window.innerWidth, h: window.innerHeight })
    window.addEventListener('resize', f)
    return () => window.removeEventListener('resize', f)
  }, [])
  return e
}

/** Kart ayrılan yüksekliğe sığmazsa (uyarı yazısı, kısa ekran) sığacak kadar küçültülür: sayfada kaydırma yok */
function Sigdir({ yer, children }: { yer: number; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [oran, setOran] = useState(1)
  useLayoutEffect(() => {
    const e = ref.current
    if (!e) return
    const olc = () => setOran(Math.min(1, yer / Math.max(1, e.offsetHeight)))
    olc()
    const g = new ResizeObserver(olc)
    g.observe(e)
    return () => g.disconnect()
  }, [yer])
  return <div ref={ref} style={{ transform: oran < 1 ? `scale(${oran})` : undefined, transformOrigin: '50% 0' }}>{children}</div>
}

export function GirisScreen() {
  const { w, h } = useEkran()
  // yatay ekran (bilgisayar, yatay tablet/telefon) → geniş sahne; dik ekran → dik sahne. İkisi de ekrana oranlanır: kaydırma yok.
  return w / h >= 1.25 ? <Genis w={w} h={h} /> : <Dar w={w} h={h} />
}

/* ---------------------------------------------------------------- geniş ekran: referansın 1220×941 sahnesi, ekrana oranlı */
const SW = 1672
const SH = 941
function Genis({ w, h }: { w: number; h: number }) {
  // resim ekranı tam kaplar (cover), sola ve alta yaslı: tilki ve ağaç hep görünür
  const o = Math.max(w / SW, h / SH)
  const ust = h - SH * o // resim alttan hizalı (≤ 0)
  // içerik ölçeği: ekrana sığacak kadar (çok geniş/alçak ekranda taşmasın)
  const io = Math.min(o, h / SH) // resimle aynı ölçek; yalnızca çok geniş ekranda yüksekliğe sığdırılır
  const p = (x: number, y: number, gen?: number, yuk?: number): CSSProperties => ({ position: 'absolute', left: x, top: y, width: gen, height: yuk })
  const gw = w / io // içerik sahnesinin genişliği (sahne biriminde)
  // kart ölçeği: geniş ekranda büyür (en çok 1.5), dar yatay ekranda (4:3 tablet) sığacak kadar küçülür
  const KO = Math.max(1.1, Math.min(1.5, (gw - 712 - 44) / 388))
  // alt şeridin kenar boşlukları: resmin köşelerindeki bitkilere girmesin
  const kartX = Math.max(712, Math.min(gw - 388 * KO - 96, 1070))
  const altSol = 262
  const altGen = kartX - altSol - 44 // şerit kartın soluna sığar
  const altSutun = altGen >= 700 ? 4 : 2
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#dcd9fd]" style={{ color: INK }}>
      <img src={`${ART}/arka.webp`} alt="Gözlüklü tilki Fındık bir tepenin önünde kitap okuyor" draggable={false} style={{ position: 'absolute', left: 0, top: ust, width: SW * o, height: SH * o, maxWidth: 'none' }} />
      <div style={{ position: 'absolute', left: 0, top: (h - SH * io) / 2, width: gw, height: SH, transform: `scale(${io})`, transformOrigin: '0 0' }}>
        {/* logo: üst şerit yok; başlığın üstünde, sol sütunla hizalı */}
        <div className="flex items-center border-[1.5px] border-white/80 bg-white/55 shadow-[0_8px_24px_rgba(80,60,150,0.10)] backdrop-blur-sm" style={{ ...p(118, 62), fontSize: 42, borderRadius: 44, padding: '10px 30px 10px 18px' }}>
          <Logo size="ham" />
        </div>

        {/* başlık + özellikler */}
        <h1 className="mk-display" style={{ ...p(139, 200), fontSize: 51, lineHeight: '54px', whiteSpace: 'nowrap' }}>
          Öğrenirken
          <br />
          eğlen! <span aria-hidden style={{ fontSize: 40 }}>✨</span>
        </h1>
        <p className="font-medium" style={{ ...p(139, 324, 410), fontSize: 18.5, lineHeight: '26px', color: SOFT }}>
          MentaDers ile ders çalış, görevleri tamamla, rozetler kazan ve kendi öğrenme yolculuğunda ilerle.
        </p>
        <ul style={p(124, 428)}>
          {OZELLIK.map(([d, yazi]) => (
            <li key={yazi} className="flex w-max items-center bg-white/80 font-bold shadow-[0_4px_12px_rgba(80,60,150,0.10)]" style={{ height: 46, borderRadius: 23, paddingLeft: 5, paddingRight: 22, gap: 14, fontSize: 15.5, marginBottom: 13 }}>
              <span className="grid place-items-center rounded-full bg-white" style={{ width: 38, height: 38 }}><Ikon d={d} boy={22} /></span>
              {yazi}
            </li>
          ))}
        </ul>

        <div style={p(kartX, 84, 388 * KO)}>
          <Sigdir yer={SH - 84 - 18}><Kart olcek={KO} /></Sigdir>
        </div>

        {/* alt şerit: alttaki beyaz dalganın üstünde, köşe bitkilerinin arasında dört eşit sütun */}
        <ul className="grid items-center" style={{ ...p(altSol, altSutun === 4 ? 852 : 826, altGen, altSutun === 4 ? 60 : 104), gridTemplateColumns: `repeat(${altSutun}, 1fr)`, rowGap: 10, display: altGen < 380 ? 'none' : 'grid' }}>
          {ALT.map(([d, a, b], i) => (
            <li key={a} className="flex items-center justify-center" style={{ gap: 14, whiteSpace: 'nowrap', borderLeft: i % altSutun ? '1.5px solid rgba(106,79,216,0.18)' : undefined }}>
              <span className="grid shrink-0 place-items-center rounded-full bg-white shadow-[0_4px_12px_rgba(80,60,150,0.12)]" style={{ width: 46, height: 46 }}>
                <Ikon d={d} boy={25} kalin={1.8} />
              </span>
              <span style={{ fontSize: 15.5, lineHeight: '20px' }}>
                <span className="block font-medium" style={{ color: SOFT }}>{a}</span>
                <span className="block font-bold">{b}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------- dik ekran (telefon, dik tablet): 932 birim yüksekliğinde sahne, ekrana oranlanır — kaydırma yok */
const DH = 932
function Dar({ w, h }: { w: number; h: number }) {
  const o = Math.min(w / 430, h / DH)
  const gw = w / o // sahne genişliği (telefonda 430, tablette daha geniş)
  const tablet = gw > 560
  const p = (x: number, y: number, gen?: number, yuk?: number): CSSProperties => ({ position: 'absolute', left: x, top: y, width: gen, height: yuk })
  const yan = tablet ? 40 : 18
  // telefonda alt bilgi şeridi yok (yer kartın): kart büyür, giriş alanları rahat dokunulur
  // tablet: tilkinin tamamı (kulakları dahil) görünsün diye bant yüksek; kart alta yaslanır, böylece altta boşluk kalmaz
  const bantY = tablet ? 212 : 196
  const bantH = tablet ? 300 : 158
  const KO = tablet ? 0.86 : 1
  const kartW = Math.min(gw - 2 * yan, tablet ? 580 : 400)
  const kartY = bantY + bantH - (tablet ? 26 : 18)
  return (
    <div className="absolute inset-0 overflow-hidden bg-[linear-gradient(180deg,#a9c6fd_0%,#c9d3fd_20%,#e6dcfb_44%,#f3ecfd_100%)]" style={{ color: INK }}>
      <div style={{ position: 'absolute', left: 0, top: (h - DH * o) / 2, width: gw, height: DH, transform: `scale(${o})`, transformOrigin: '0 0' }}>
        <div className="flex w-max items-center rounded-full border-[1.5px] border-white/80 bg-white/55 shadow-[0_6px_18px_rgba(80,60,150,0.10)] backdrop-blur-sm" style={{ ...p(yan, 12), fontSize: 25, padding: '6px 20px 6px 12px' }}>
          <Logo size="ham" />
        </div>
        <h1 className="mk-display" style={{ ...p(yan, 80), fontSize: tablet ? 40 : 34, lineHeight: tablet ? '44px' : '38px', whiteSpace: 'nowrap' }}>
          Öğrenirken
          <br />
          eğlen! <span aria-hidden>✨</span>
        </h1>
        <p className="font-medium" style={{ ...p(yan, tablet ? 174 : 160, Math.min(gw - 2 * yan, 520)), fontSize: tablet ? 16 : 14, lineHeight: tablet ? '22px' : '19px', color: SOFT }}>
          MentaDers ile ders çalış, görevleri tamamla, rozetler kazan ve kendi öğrenme yolculuğunda ilerle.
        </p>
        {/* tilki + arka plan: tam genişlikte bant */}
        <img src={`${ART}/arka-dar.webp`} alt="Gözlüklü tilki Fındık bir tepenin önünde kitap okuyor" draggable={false} className="object-cover" style={{ ...p(0, bantY, gw, bantH), objectPosition: tablet ? '42% 62%' : '42% 78%', maxWidth: 'none', ...solmaz(tablet ? 'linear-gradient(180deg,transparent 0,#000 9%,#000 100%)' : 'linear-gradient(180deg,transparent 0,#000 18%,#000 100%)') }} />
        <div style={tablet ? { position: 'absolute', left: (gw - kartW) / 2, bottom: 60, width: kartW } : p((gw - kartW) / 2, kartY, kartW)}>
          <Sigdir yer={tablet ? DH - 60 - bantY : DH - kartY - 12}><Kart olcek={KO} /></Sigdir>
        </div>
        {tablet && (
        <ul className="grid grid-cols-4" style={p(yan - 6, DH - 46, gw - 2 * yan + 12, 40)}>
          {ALT.map(([d, a, b]) => (
            <li key={a} className="flex flex-col items-center text-center" style={{ fontSize: tablet ? 12 : 10.5, lineHeight: tablet ? '15px' : '13px' }}>
              <Ikon d={d} boy={tablet ? 22 : 18} kalin={1.8} />
              <span className="font-bold" style={{ whiteSpace: 'nowrap' }}>{a} {b}</span>
            </li>
          ))}
        </ul>
        )}
      </div>
    </div>
  )
}
