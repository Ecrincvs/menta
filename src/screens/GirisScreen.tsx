/**
 * GİRİŞ — MentaClass karşılama sayfası; referansla aynı yerleşim (docs/reference/mentaclass-giris-referans.png).
 * Geniş ekranda referansın ölçüleriyle (1220×941'lik sahne) kurulur ve ekrana oranlanır; dar ekranda (telefon/tablet)
 * aynı öğeler alt alta dizilir ve tilki resmi + arka plan yine görünür.
 * NOT: Hesap sunucusu yoktur. E-posta ve şifre hiçbir yere gönderilmez, kaydedilmez; "Giriş Yap" uygulamayı bu cihazdaki
 * kayıtla açar. Google/Apple ve "Şifremi unuttum" henüz bağlı değildir (dokununca bunu söyler).
 */
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import { useGame } from '../state/store'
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
const GoogleG = () => (
  <svg width="22" height="22" viewBox="0 0 48 48" aria-hidden>
    <path fill="#4285F4" d="M45 24.500c0-1.5-.1-2.900-.4-4.300H24v8.200h11.800c-.5 2.7-2 5-4.3 6.500v5.400h7c4.100-3.8 6.5-9.3 6.5-15.800z" />
    <path fill="#34A853" d="M24 46c5.900 0 10.8-1.900 14.400-5.300l-7-5.400c-1.900 1.3-4.400 2.100-7.400 2.100-5.7 0-10.5-3.8-12.2-9H4.600v5.600C8.2 41.2 15.5 46 24 46z" />
    <path fill="#FBBC05" d="M11.8 28.400a13 13 0 0 1 0-8.800V14H4.600a22 22 0 0 0 0 20z" />
    <path fill="#EA4335" d="M24 10.600c3.2 0 6.100 1.100 8.400 3.300l6.2-6.200C34.8 4.100 29.900 2 24 2 15.5 2 8.2 6.8 4.6 14l7.2 5.600c1.7-5.2 6.5-9 12.2-9z" />
  </svg>
)
const Elma = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="#111" aria-hidden>
    <path d="M16.7 12.600c0-2.3 1.900-3.400 2-3.5-1.100-1.6-2.8-1.8-3.400-1.8-1.400-.2-2.8.8-3.5.8s-1.900-.8-3.100-.8c-1.6 0-3.100.9-3.900 2.400-1.7 2.900-.4 7.2 1.2 9.5.8 1.100 1.7 2.400 3 2.400 1.2 0 1.6-.8 3.100-.8s1.8.8 3.100.8 2.100-1.100 2.900-2.300c.9-1.3 1.3-2.6 1.3-2.7 0 0-2.6-1-2.7-4zM14.6 5.800c.6-.8 1.100-1.900 1-3-1 0-2.100.6-2.8 1.400-.6.7-1.2 1.8-1 2.900 1.100.1 2.2-.5 2.8-1.300z" />
  </svg>
)

function Girdi({ ikon, olcek, children }: { ikon: string; olcek: number; children: ReactNode }) {
  return (
    <label className="flex items-center border-[1.5px] border-[#d5d0ea] bg-white focus-within:border-[#7b5fe0]" style={{ height: 44 * olcek, borderRadius: 14 * olcek, fontSize: 15 * olcek, paddingInline: 16 * olcek, gap: 12 * olcek }}>
      <Ikon d={ikon} boy={20 * olcek} renk="#4a4d78" kalin={1.8} />
      {children}
    </label>
  )
}

/* ---------------------------------------------------------------- giriş kartı (iki yerleşimde de aynı) */
function Kart({ olcek = 1 }: { olcek?: number }) {
  const go = useGame((s) => s.go)
  const grade = useGame((s) => s.grade)
  const setNickname = useGame((s) => s.setNickname)
  const rol = useGame((s) => s.rol)
  const setRol = useGame((s) => s.setRol)
  const [sekme, setSekme] = useState<'giris' | 'yeni'>('giris')
  const [ad, setAd] = useState('')
  const [eposta, setEposta] = useState('')
  const [sifre, setSifre] = useState('')
  const [goster, setGoster] = useState(false)
  const [hatirla, setHatirla] = useState(true)
  const [not, setNot] = useState('')
  const f = (n: number) => n * olcek

  // hesap sunucusu yok: e-posta/şifre saklanmaz ve gönderilmez; uygulama bu cihazdaki kayıtla açılır
  const gir = () => {
    sfx('whoosh')
    if (sekme === 'yeni' && ad.trim()) setNickname(ad.trim())
    go(grade !== null && sekme === 'giris' ? { name: 'panel' } : { name: 'grade' })
  }
  const bagliDegil = (ne: string) => () => {
    sfx('tap')
    setNot(`${ne} henüz bağlı değil. Şimdilik “${sekme === 'giris' ? 'Giriş Yap' : 'Hesap Oluştur'}” düğmesiyle devam edebilirsin.`)
  }
  const giris = 'min-w-0 flex-1 bg-transparent font-semibold outline-none placeholder:font-medium placeholder:text-[#5d6088]'
  const dis: CSSProperties = { height: f(42), borderRadius: f(14), fontSize: f(15), gap: f(12) }

  return (
    <section className="flex w-full flex-col bg-white/90 shadow-[0_20px_50px_rgba(80,60,150,0.16)]" style={{ borderRadius: f(38), padding: `${f(26)}px ${f(30)}px ${f(30)}px`, color: INK }} aria-label={sekme === 'giris' ? 'Giriş yap' : 'Hesap oluştur'}>
      <div className="grid grid-cols-2" role="tablist" style={{ fontSize: f(16), marginBottom: f(30) }}>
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
          <button key={id} type="button" role="radio" aria-checked={rol === id} onClick={() => { sfx('tap'); setRol(id) }} className="font-bold transition" style={{ height: f(38), borderRadius: f(12), background: rol === id ? MOR : 'transparent', color: rol === id ? '#fff' : INK }}>
            {yazi}
          </button>
        ))}
      </div>
      <form onSubmit={(e) => { e.preventDefault(); gir() }} className="flex flex-col" style={{ gap: f(14) }}>
        {sekme === 'yeni' && (
          <Girdi ikon={D.kisiler} olcek={olcek}>
            <input value={ad} onChange={(e) => setAd(e.target.value.slice(0, 16))} placeholder="Takma adın" aria-label="Takma adın" autoComplete="off" className={giris} />
          </Girdi>
        )}
        <Girdi ikon={D.posta} olcek={olcek}>
          <input type="email" value={eposta} onChange={(e) => setEposta(e.target.value)} placeholder="E-posta adresi" aria-label="E-posta adresi" autoComplete="off" className={giris} />
        </Girdi>
        <Girdi ikon={D.kilit} olcek={olcek}>
          <input type={goster ? 'text' : 'password'} value={sifre} onChange={(e) => setSifre(e.target.value)} placeholder="Şifre" aria-label="Şifre" autoComplete="off" className={giris} />
          <button type="button" onClick={() => setGoster((g) => !g)} aria-label={goster ? 'Şifreyi gizle' : 'Şifreyi göster'} aria-pressed={goster}>
            <Ikon d={D.goz} boy={f(21)} renk="#4a4d78" kalin={1.8} />
          </button>
        </Girdi>
        <div className="flex items-center justify-between" style={{ fontSize: f(15), marginTop: f(8), marginBottom: f(2) }}>
          <label className="flex cursor-pointer items-center font-medium" style={{ gap: f(10) }}>
            <input type="checkbox" checked={hatirla} onChange={(e) => setHatirla(e.target.checked)} className="accent-[#6a4fd8]" style={{ width: f(19), height: f(19) }} />
            Beni hatırla
          </label>
          <button type="button" onClick={bagliDegil('Şifre yenileme')} className="font-medium" style={{ color: MOR }}>
            Şifremi unuttum?
          </button>
        </div>
        <button type="submit" className="font-bold text-white shadow-[0_8px_18px_rgba(106,79,216,0.35)] transition active:scale-[0.985]" style={{ height: f(43), borderRadius: f(22), fontSize: f(16.5), background: MOR, marginTop: f(4) }}>
          {sekme === 'giris' ? 'Giriş Yap' : 'Hesap Oluştur'}
        </button>
        <div className="flex items-center font-medium" style={{ gap: f(14), fontSize: f(14.5), color: SOFT }}>
          <span className="h-px flex-1 bg-[#e3dff2]" />
          veya
          <span className="h-px flex-1 bg-[#e3dff2]" />
        </div>
        <button type="button" onClick={bagliDegil('Google ile giriş')} className="flex items-center justify-center border-[1.500px] border-[#d5d0ea] bg-white font-bold" style={dis}>
          <GoogleG /> Google ile devam et
        </button>
        <button type="button" onClick={bagliDegil('Apple ile giriş')} className="flex items-center justify-center border-[1.500px] border-[#d5d0ea] bg-white font-bold" style={dis}>
          <Elma /> Apple ile devam et
        </button>
        {not && (
          <p role="status" className="rounded-[12px] bg-[#f1edfb] px-3 py-2 text-center font-semibold" style={{ fontSize: f(13), color: INK }}>
            {not}
          </p>
        )}
      </form>
    </section>
  )
}

const OZELLIK: [string, string][] = [[D.kitap, 'Eğlenceli Dersler'], [D.cubuk, 'Kişiselleştirilmiş Plan'], [D.kupa, 'Rozet ve Ödüller']]
const ALT: [string, string, string][] = [[D.cihaz, 'Telefon, Tablet,', 'Bilgisayar'], [D.sonsuz, 'Oyunla', 'Öğrenme'], [D.kisiler, 'Veli', 'Paneli'], [D.kalkan, 'Güvenli ve', 'Reklamsız']]
function useEkran() {
  const [e, setE] = useState(() => ({ w: window.innerWidth, h: window.innerHeight }))
  useEffect(() => {
    const f = () => setE({ w: window.innerWidth, h: window.innerHeight })
    window.addEventListener('resize', f)
    return () => window.removeEventListener('resize', f)
  }, [])
  return e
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
  const KO = 1.3 // kart ölçeği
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
          MentaClass ile ders çalış, görevleri tamamla, rozetler kazan ve kendi öğrenme yolculuğunda ilerle.
        </p>
        <ul style={p(124, 428)}>
          {OZELLIK.map(([d, yazi]) => (
            <li key={yazi} className="flex w-max items-center bg-white/80 font-bold shadow-[0_4px_12px_rgba(80,60,150,0.10)]" style={{ height: 46, borderRadius: 23, paddingLeft: 5, paddingRight: 22, gap: 14, fontSize: 15.5, marginBottom: 13 }}>
              <span className="grid place-items-center rounded-full bg-white" style={{ width: 38, height: 38 }}><Ikon d={d} boy={22} /></span>
              {yazi}
            </li>
          ))}
        </ul>

        <div style={p(kartX, 104, 388 * KO)}>
          <Kart olcek={KO} />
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
  const bantY = tablet ? 206 : 196
  const bantH = tablet ? 216 : 158
  const KO = tablet ? 0.72 : 0.93
  const kartW = Math.min(gw - 2 * yan, tablet ? 470 : 400)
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
          MentaClass ile ders çalış, görevleri tamamla, rozetler kazan ve kendi öğrenme yolculuğunda ilerle.
        </p>
        {/* tilki + arka plan: tam genişlikte bant */}
        <img src={`${ART}/arka-dar.webp`} alt="Gözlüklü tilki Fındık bir tepenin önünde kitap okuyor" draggable={false} className="object-cover" style={{ ...p(0, bantY, gw, bantH), objectPosition: '42% 78%', maxWidth: 'none', ...solmaz('linear-gradient(180deg,transparent 0,#000 18%,#000 100%)') }} />
        <div style={p((gw - kartW) / 2, kartY, kartW)}>
          <Kart olcek={KO} />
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
