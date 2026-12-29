/**
 * ÜYELİK — üst menü (giriş sayfasıyla ortak) ve “MentaDers Ailesine Katıl” sayfası: dört üyelik türü (Sınıf Üyeliği: öğretmenin koduyla katılma)
 * Tasarım proje sahibinin görselinden (docs/reference/uyelik-referans-2.png, 2026-12-28): resimler ve çalılar o görselin kendisinden
 * (scripts/art/uyelik-kirp.py), her üyelik türünün kendi rengi vardır; yazılar ince (başlık 600, gövde 500).
 * Form, giriş kartının kendisidir (GirisScreen → Kart); buraya `form` olarak gelir.
 */
import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import { Logo } from '../components/Logo'
import { ODEME_ACIK } from '../odeme/ayar'
import type { Tur } from '../bulut/uyelik'
import { bulutVar } from '../bulut/ayar'
import { sfx } from '../audio/sfx'

const INK = '#1f1a4d'
const SOFT = '#2f2a5e'
const K = '/assets/art/giris'
const BASLIK = 'font-display font-semibold'

const Cizim = ({ d, boy = '1.35em', renk = 'currentColor', dolu = false }: { d: string; boy?: string; renk?: string; dolu?: boolean }) => (
  <svg style={{ width: boy, height: boy }} className="shrink-0" viewBox="0 0 24 24" fill={dolu ? renk : 'none'} stroke={renk} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>
)
export type MenuHedef = 'ana' | 'oyunlar' | 'dersler' | 'rozetler' | 'gelisim' | 'lab' | 'testler'
const MENU: [MenuHedef, string, string][] = [
  ['ana', 'Ana Sayfa', 'M4 11 12 4l8 7v9h-5.500v-5.500h-5V20H4z'],
  ['oyunlar', 'Oyunlar', 'M7.5 7h9a5 5 0 0 1 4.900 4.200l.6 3.900a2.600 2.600 0 0 1-4.700 1.900L15.500 15h-7l-1.800 2A2.600 2.600 0 0 1 2 15.100l.6-3.900A5 5 0 0 1 7.500 7zM8.500 9.500v3M7 11h3M15.500 10h.01M17 12.200h.01'],
  ['dersler', 'Dersler', 'M3 5.500c3-1.200 6-1.200 9 .5 3-1.700 6-1.700 9-.5v13c-3-1.200-6-1.200-9 .5-3-1.700-6-1.700-9-.5zM12 6v13'],
  ['rozetler', 'Rozetler', 'M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.500 20h7'],
  ['gelisim', 'Gelişim', 'M4 14h3.500v6H4zM10.200 9h3.500v11h-3.500zM16.500 4H20v16h-3.500z'],
]
const KISI_ARTI = 'M9.500 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM3 20c.4-3.600 2.900-5.500 6.500-5.500 1.500 0 2.900.3 4 1M18 13v6M15 16h6'
const GIRIS_OK = 'M11 4h7a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-7M4 12h11M11 8l4 4-4 4'

/** ölçüsü yazı boyutundan (em) gelir; menü: orta bağlantılar gösterilsin mi */
function UstMenu({ boy, menu, ikonlu, git, giris, uyeOl }: { boy: string; menu: boolean; ikonlu: boolean; git: (h: MenuHedef) => void; giris?: () => void; uyeOl: () => void }) {
  const dokun = (f: () => void) => () => { sfx('tap'); f() }
  return (
    <header className="relative flex items-center justify-between bg-white/90 font-semibold shadow-[0_8px_26px_rgba(190,120,90,0.14)]" style={{ fontSize: boy, borderRadius: '2.8em', padding: '0.8em 1.1em 0.8em 1.3em', gap: '0.8em' }}>
      <button onClick={dokun(() => git('ana'))} aria-label="MentaDers ana sayfa" className="flex min-h-[44px] items-center" style={{ fontSize: '1.55em' }}><Logo size="ham" /></button>
      {menu && (
        <nav aria-label="Ana menü" className="flex min-w-0 flex-1 items-center border-l-[1.500px] border-[#e2dbe6]" style={{ gap: ikonlu ? '0.4em' : 0, paddingLeft: '1.2em', marginLeft: '0.5em' }}>
          {MENU.map(([id, ad, d]) => (
            <button key={id} onClick={dokun(() => git(id))} className={`flex min-h-[44px] items-center whitespace-nowrap rounded-full transition hover:bg-[#fdeee4] ${id === 'ana' ? 'bg-[#fdeadd] text-[#c94f00]' : ''}`} style={{ height: '3em', padding: ikonlu ? '0 1.15em' : '0 0.7em', gap: '0.6em' }}>
              {ikonlu && <Cizim d={d} />}{ad}
            </button>
          ))}
        </nav>
      )}
      <div className="flex shrink-0 items-center" style={{ gap: '0.6em' }}>
        {giris && (
          <button onClick={dokun(giris)} className="flex min-h-[44px] items-center whitespace-nowrap rounded-full border-[1.500px] border-[#a99fd0] bg-white transition hover:bg-[#f8f5ff] active:scale-[0.98]" style={{ height: '3em', padding: '0 1.25em', gap: '0.6em' }}>
            <Cizim d={GIRIS_OK} />Üye Girişi
          </button>
        )}
        <button onClick={dokun(uyeOl)} className="flex min-h-[44px] items-center whitespace-nowrap rounded-full bg-[linear-gradient(180deg,#f56a05,#d24300)] text-white shadow-[0_6px_16px_rgba(214,90,20,0.32)] transition hover:brightness-110 active:scale-[0.98]" style={{ height: '3em', padding: '0 1.3em', gap: '0.6em' }}>
          <Cizim d={KISI_ARTI} />{menu ? 'Hemen Üye Ol' : 'Üye Ol'}
        </button>
      </div>
    </header>
  )
}

const TURLER: { id: Tur; ad: string; yazi: string; zemin: string; daire: string; renk: string; /** dolu düğme: [üst, alt] */ dugme: [string, string]; cizgi: string; ikon: string; form: string[] }[] = [
  { id: 'ogrenci', ad: 'Öğrenci', yazi: 'İlkokul 1, 2, 3 ve 4. sınıf öğrencileri için eğlenceli ve güvenli öğrenme ortamı.', zemin: '#f6eefe', daire: '#dfd1fc', renk: '#6f3fd6', dugme: ['#8357d8', '#6234b4'], cizgi: '#a795d2', ikon: 'M12 4 2 9l10 5 10-5zM6 11.500V16c0 1.500 2.700 3 6 3s6-1.500 6-3v-4.500M22 9v5.500', form: ['Hesap velinin e-postasıyla açılır, çocuğun e-postası gerekmez.', 'Çocuk ve veli aynı e-posta ve şifreyle girer.', 'Çocuğun ilerlemesi hesapta saklanır, başka cihazda kaldığı yerden devam eder.'] },
  { id: 'ogretmen', ad: 'Öğretmen', yazi: 'Sınıfını oluştur, ödev ver ve öğrencilerinin gelişimini takip et.', zemin: '#fef4ea', daire: '#fee3ca', renk: '#e2620a', dugme: ['#f56a05', '#d24300'], cizgi: '#e3a87c', ikon: 'M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM2.500 20c.4-3.700 2.900-5.500 6.500-5.500s6.100 1.800 6.500 5.500zM16 4.300a3.500 3.500 0 0 1 0 6.400M18 14.800c2 .7 3.200 2.400 3.500 5.200', form: ['Sınıf açar, sınıf kodunu öğrencilerine verirsin.', 'Öğrencilerinin durumunu Öğretmen Paneli’nde görürsün.', 'Ödev hazırlayıp sonucunu izlersin.'] },
  { id: 'veli', ad: 'Veli', yazi: 'Çocuğunuzun öğrenme sürecini takip edin, gelişimini destekleyin.', zemin: '#f4f6eb', daire: '#dfecd6', renk: '#3b8a3a', dugme: ['#4c9a2b', '#2f7414'], cizgi: '#8bb079', ikon: 'M12 20.500C5 15.500 3 12.200 3 9a4.700 4.700 0 0 1 9-2.200A4.700 4.700 0 0 1 21 9c0 3.200-2 6.500-9 11.500z', form: ['Çocuğunuzla aynı hesabı kullanırsınız, ikinci bir üyelik gerekmez.', 'Girişte “Veli”ye dokununca Ebeveyn Paneli açılır.', 'Gelişimi izler, süre sınırını siz belirlersiniz.'] },
  { id: 'sinif', ad: 'Sınıf Üyeliği', yazi: 'Öğretmeninin verdiği kodla sınıfına katıl, ödevlerini buradan yap.', zemin: '#ebf1fe', daire: '#c9ddfd', renk: '#2468d8', dugme: ['#2f76e6', '#154db8'], cizgi: '#7f9fd6', ikon: 'M12 11.500a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6.500 19c.3-3.300 2.300-5 5.500-5s5.200 1.700 5.500 5zM5.500 10a2.300 2.300 0 1 1 1.500-4M2 16.500c.2-2.300 1.500-3.700 3.700-3.900M18.500 10A2.300 2.300 0 1 0 17 6M22 16.500c-.2-2.300-1.500-3.700-3.700-3.900', form: ['Öğretmeninizin verdiği 6 haneli sınıf kodunu yazın.', 'Ödevler çocuğunuzun ana sayfasına kendiliğinden gelir.', 'Öğretmen takma adı, ödev sonuçlarını ve çalışma özetini görür.'] },
]

const dolu = (t: (typeof TURLER)[number]) => ({ background: `linear-gradient(180deg, ${t.dugme[0]}, ${t.dugme[1]})` })
const DUGME = 'flex w-full min-h-[clamp(46px,3.700vw,64px)] items-center justify-center gap-2 rounded-full px-1 text-[clamp(16px,1.400vw,22px)] font-semibold leading-tight transition active:scale-[0.985]'

/** kartın üst resmi + altına binen simge dairesi; ölçüler enine oranlıdır, yazı paneli (Panel) resmin altına biner */
const Resim = ({ t, kisa = false }: { t: (typeof TURLER)[number]; /** formda resmin üstü biraz kırpılır */ kisa?: boolean }) => (
  <div className={`relative w-full shrink-0 ${kisa ? 'aspect-[1000/440] min-[860px]:aspect-[1000/600]' : 'aspect-[1000/600]'}`}>
    <img src={`${K}/uye-${t.id}.webp`} alt="" draggable={false} className="absolute inset-0 h-full w-full object-cover object-bottom" />
    <span className={`absolute ${kisa ? 'bottom-[-2.400%] min-[860px]:bottom-[-1.750%]' : 'bottom-[-1.750%]'} left-1/2 z-10 grid aspect-square w-[25.300%] -translate-x-1/2 place-items-center rounded-full border-[clamp(2px,0.300vw,5px)] border-white`} style={{ background: t.daire }}><Cizim d={t.ikon} boy="58%" renk={t.renk} /></span>
  </div>
)

export function UyelikSayfasi({ tur, sec, yenile, form, menu, git, giris, sinifGiris, bilgi }: { /** hesabı olan aile sınıf koduyla girer */ sinifGiris: () => void; tur: Tur | null; sec: (t: Tur | null) => void; yenile: () => void; form: ReactNode; menu: 'tam' | 'yazi' | null; git: (h: MenuHedef) => void; giris: () => void; /** neden gelindi (ör. misafir paket almak istedi) */ bilgi?: string }) {
  const secili = TURLER.find((t) => t.id === tur)
  const sayfa = useRef<HTMLDivElement>(null)
  useEffect(() => { sayfa.current?.scrollTo({ top: 0 }) }, [tur])
  const uyeOl = (t: Tur) => { sfx('tap'); sec(t) }
  return (
    <div ref={sayfa} className="absolute inset-0 overflow-y-auto overflow-x-hidden bg-[linear-gradient(180deg,#fff5f0,#fef0ea_60%,#fdeae6)] font-medium" style={{ color: INK }}>
      <div className="relative flex min-h-full flex-col overflow-hidden px-[clamp(12px,2vw,40px)] pb-[clamp(44px,2.600vw,52px)] pt-[clamp(10px,1.400vw,24px)]">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <svg viewBox="0 0 1721 200" preserveAspectRatio="none" className="absolute inset-x-0 top-[clamp(90px,8.500vw,160px)] h-[clamp(130px,11.600vw,220px)] w-full [mask-image:linear-gradient(#000_45%,transparent)]" fill="#fee5d7"><path d="M0 70C70 0 150-10 200 40S270 100 330 90 420 130 500 145 560 190 600 200H0ZM1230 200C1300 160 1350 120 1420 110S1500 50 1590 45 1690 60 1721 70V200Z" /></svg>
          <img src={`${K}/cali-alt-sag.webp`} alt="" className="absolute bottom-0 left-0 w-[clamp(72px,9.500vw,190px)] -scale-x-100" />
          <img src={`${K}/cali-alt-sag.webp`} alt="" className="absolute bottom-0 right-0 w-[clamp(72px,9.500vw,190px)]" />
        </div>
        <UstMenu boy={menu === 'tam' ? 'clamp(14px,1.200vw,21px)' : menu ? '15px' : 'clamp(12.500px,3.900vw,14.500px)'} menu={!!menu} ikonlu={menu === 'tam'} git={git} giris={menu ? giris : undefined} uyeOl={() => sec(null)} />
        {!menu && (
          <p className="relative mt-1.5 text-center text-[16px]" style={{ color: SOFT }}>Zaten üye misin? <button onClick={() => { sfx('tap'); giris() }} className="min-h-[44px] px-1 font-bold text-[#c94f00] underline">Üye Girişi</button></p>
        )}
        {!secili ? (
          <main className="mk-giris-kart relative m-auto w-full max-w-[1720px] pt-[clamp(4px,2vw,34px)]">
            <h1 className={`${BASLIK} text-center text-[clamp(28px,3.500vw,62px)] leading-tight`}>MentaDers <span className="text-[#dc5a00]">Ailesine Katıl</span></h1>
            <p className="mx-auto mb-[clamp(16px,2.300vw,40px)] mt-1 max-w-[21em] text-center text-[clamp(16px,1.450vw,25px)] leading-snug min-[700px]:max-w-none" style={{ color: SOFT }}>Sana en uygun üyelik türünü seç ve öğrenme yolculuğuna hemen başla.</p>
            {bilgi && <p role="status" className="mx-auto mb-4 w-fit rounded-[18px] bg-white px-5 py-2.5 text-center text-[16px] font-semibold">{bilgi}</p>}
            <div className="relative">
              {(['sol', 'sag'] as const).map((y) => <img key={y} aria-hidden src={`${K}/cali-ust-${y}.webp`} alt="" className={`pointer-events-none absolute top-0 hidden w-[clamp(110px,11.600vw,230px)] -translate-y-[66%] min-[700px]:block ${y === 'sol' ? '-left-[clamp(12px,2vw,40px)]' : '-right-[clamp(12px,2vw,40px)]'}`} />)}
              <ul className="relative grid grid-cols-2 gap-[clamp(10px,1.250vw,24px)] min-[1000px]:grid-cols-4">
                {TURLER.filter((t) => t.id !== 'sinif' || bulutVar).map((t) => {
                  const ikinci = t.id === 'sinif' ? { yazi: 'Hesabım var, katıl', bas: sinifGiris } : ODEME_ACIK && t.id !== 'ogretmen' ? { yazi: 'Üyeliğimi Yenile', bas: yenile, ad: `${t.ad}: Üyeliğimi Yenile` } : null
                  return (
                    <li key={t.id} className="flex min-w-0 flex-col overflow-hidden rounded-[clamp(24px,2.900vw,52px)] border-[clamp(4px,0.700vw,12px)] border-white shadow-[0_12px_30px_rgba(190,110,90,0.16)]" style={{ background: t.zemin }}>
                      <Resim t={t} />
                      <div className="relative -mt-[8.100%] flex flex-1 flex-col rounded-t-[clamp(16px,2vw,36px)] px-[clamp(9px,1.700vw,30px)] pb-[clamp(12px,1.500vw,26px)] pt-[11%] text-center" style={{ background: t.zemin }}>
                        <h2 className={`${BASLIK} text-[clamp(20px,2.350vw,42px)] leading-tight`}>{t.ad}</h2>
                        <p className="mx-auto mb-[clamp(12px,1.400vw,24px)] mt-1 max-w-[17em] text-pretty text-[clamp(15px,1.350vw,23px)] leading-snug" style={{ color: SOFT }}>{t.yazi}</p>
                        <div className={ikinci ? 'mt-auto' : 'my-auto'}>
                          <button onClick={() => uyeOl(t.id)} aria-label={`${t.ad}: Üye Ol`} className={`${DUGME} text-white shadow-[0_6px_14px_rgba(90,60,60,0.2)]`} style={dolu(t)}>Üye Ol <Cizim d="M5 12h14M13 6l6 6-6 6" boy="1.250em" /></button>
                          {ikinci && <button onClick={() => { sfx('tap'); ikinci.bas() }} aria-label={ikinci.ad} className={`${DUGME} mt-[clamp(8px,0.800vw,14px)] border-[1.500px] bg-white/70 !text-[clamp(15px,1.350vw,21px)]`} style={{ borderColor: t.cizgi }}>{ikinci.yazi}</button>}
                        </div>
                      </div>
                    </li>
                  )
                })}
              </ul>
            </div>
          </main>
        ) : (
          <main key={secili.id} className="mk-giris-kart relative m-auto w-full max-w-[1080px] pt-[clamp(8px,2vh,28px)]" style={{ '--g-6a4fd8': secili.dugme[1], '--g-7b5fe0': secili.dugme[0], '--g-9d88ec': secili.cizgi, '--g-ebe6fb': secili.daire, '--g-f1edfb': secili.zemin } as CSSProperties}>
            <button onClick={() => { sfx('tap'); sec(null) }} className="mb-2 flex min-h-[44px] items-center gap-2 rounded-full bg-white px-4 text-[16px] font-semibold"><Cizim d="M19 12H5M11 6l-6 6 6 6" boy="1.200em" />Üyelik türleri</button>
            <div className="grid items-stretch overflow-hidden rounded-[clamp(26px,2.900vw,46px)] border-[clamp(4px,0.700vw,10px)] border-white shadow-[0_14px_36px_rgba(190,110,90,0.18)] min-[860px]:grid-cols-[0.75fr_1fr]" style={{ background: secili.zemin }}>
              <section className="flex min-w-0 flex-col text-center">
                <Resim t={secili} kisa />
                <div className="relative -mt-[8.100%] flex-1 rounded-t-[clamp(20px,2.200vw,36px)] px-[clamp(16px,2.400vw,32px)] pb-4 pt-[11%]" style={{ background: secili.zemin }}>
                  <h1 className={`${BASLIK} text-[clamp(25px,2.500vw,36px)] leading-tight`}>{secili.id === 'sinif' ? secili.ad : `${secili.ad} Üyeliği`}</h1>
                  <ul className="mt-4 hidden flex-col gap-3 text-left text-[17px] leading-snug min-[860px]:flex" style={{ color: SOFT }}>
                    {secili.form.map((x) => <li key={x} className="flex gap-3"><span style={{ color: secili.renk }}><Cizim d="M4 12.500l5 5L20 6.500" boy="22px" /></span>{x}</li>)}
                  </ul>
                </div>
              </section>
              {form}
            </div>
          </main>
        )}
      </div>
    </div>
  )
}
