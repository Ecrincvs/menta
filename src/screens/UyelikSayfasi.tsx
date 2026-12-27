/**
 * ÜYELİK — üst menü (giriş sayfasıyla ortak) ve “MentaDers Ailesine Katıl” sayfası: dört üyelik türü (Sınıf Üyeliği: öğretmenin koduyla katılma)
 * (referans: docs/reference/uyelik-referans.png; kart resimleri scripts/art/uyelik-kirp.py).
 * Form, giriş kartının kendisidir (GirisScreen → Kart); buraya `form` olarak gelir.
 */
import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import { Logo } from '../components/Logo'
import { ODEME_ACIK } from '../odeme/ayar'
import type { Tur } from '../bulut/uyelik'
import { bulutVar } from '../bulut/ayar'
import { sfx } from '../audio/sfx'

const INK = '#1f1a4d'
const MOR = '#6a4fd8'
const SOFT = '#3f416e'
const K = '/assets/art/giris/katman'

const Cizim = ({ d, boy = '1.35em', renk = 'currentColor', dolu = false }: { d: string; boy?: string; renk?: string; dolu?: boolean }) => (
  <svg style={{ width: boy, height: boy }} className="shrink-0" viewBox="0 0 24 24" fill={dolu ? renk : 'none'} stroke={renk} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>
)
export type MenuHedef = 'ana' | 'oyunlar' | 'dersler' | 'rozetler' | 'gelisim' | 'lab'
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
export function UstMenu({ boy, stil, menu, ikonlu = true, secili, git, girisAcik, giris, uyeOl }: { boy: string | number; stil?: CSSProperties; menu: boolean; ikonlu?: boolean; secili?: MenuHedef; git: (h: MenuHedef) => void; girisAcik?: boolean; giris?: () => void; uyeOl: () => void }) {
  const dokun = (f: () => void) => () => { sfx('tap'); f() }
  return (
    <header className="flex items-center justify-between border-[1.5px] border-white/80 bg-white/70 shadow-[0_8px_24px_rgba(80,60,150,0.12)]" style={{ fontSize: boy, borderRadius: '2.6em', padding: '0.65em 0.9em 0.65em 1.3em', gap: '0.8em', color: `var(--g-1f1a4d,${INK})`, ...stil }}>
      <button onClick={dokun(() => git('ana'))} aria-label="MentaDers ana sayfa" style={{ fontSize: '1.55em' }}><Logo size="ham" /></button>
      {menu && (
        <nav aria-label="Ana menü" className="flex min-w-0 items-center" style={{ gap: ikonlu ? '0.35em' : 0 }}>
          {MENU.map(([id, ad, d]) => (
            <button key={id} onClick={dokun(() => git(id))} aria-current={secili === id ? 'page' : undefined} className={`flex items-center whitespace-nowrap rounded-full font-bold transition hover:bg-[color:var(--g-ece4fd,#ece4fd)] ${secili === id ? 'bg-[color:var(--g-e4d9fc,#e4d9fc)] text-[color:var(--g-6a3fd0,#6a3fd0)]' : ''}`} style={{ height: '2.9em', padding: ikonlu ? '0 1.05em' : '0 0.75em', gap: '0.5em' }}>
              {ikonlu && <Cizim d={d} dolu={id === 'ana' && secili === 'ana'} />}{ad}
            </button>
          ))}
        </nav>
      )}
      <div className="flex shrink-0 items-center" style={{ gap: '0.6em' }}>
        {giris && (
          <button onClick={dokun(giris)} aria-expanded={girisAcik} className="flex items-center whitespace-nowrap rounded-full border-[1.5px] border-[color:var(--g-cdbbf6,#cdbbf6)] bg-white/80 font-bold transition hover:bg-white active:scale-[0.98]" style={{ height: '3em', padding: '0 1.15em', gap: '0.5em', color: `var(--g-6a4fd8,${MOR})` }}>
            <Cizim d={GIRIS_OK} />Üye Girişi
          </button>
        )}
        <button onClick={dokun(uyeOl)} className="flex items-center whitespace-nowrap rounded-full bg-[linear-gradient(180deg,#fb9440,#ee7418)] font-bold text-[#3a1600] shadow-[0_6px_16px_rgba(225,105,20,0.36)] transition hover:brightness-110 active:scale-[0.98]" style={{ height: '3em', padding: '0 1.2em', gap: '0.5em' }}>
          <Cizim d={KISI_ARTI} />{menu ? 'Hemen Üye Ol' : 'Üye Ol'}
        </button>
      </div>
    </header>
  )
}

const TURLER: { id: Tur; ad: string; yazi: string; zemin: string; /** dar kartta resmin görünen yeri */ odak: string; daire: string; renk: string; ikon: string; form: string[] }[] = [
  { id: 'ogrenci', ad: 'Öğrenci', yazi: 'İlkokul 1, 2, 3 ve 4. sınıf öğrencileri için eğlenceli ve güvenli öğrenme ortamı.', zemin: '#f8f1fd', odak: '4% 100%', daire: '#e2d6fb', renk: '#6a45d8', ikon: 'M12 4 2 9l10 5 10-5zM6 11.500V16c0 1.500 2.700 3 6 3s6-1.500 6-3v-4.500M22 9v5.500', form: ['Hesap velinin e-postasıyla açılır, çocuğun e-postası gerekmez.', 'Çocuk ve veli aynı e-posta ve şifreyle girer.', 'Çocuğun ilerlemesi hesapta saklanır, başka cihazda kaldığı yerden devam eder.'] },
  { id: 'ogretmen', ad: 'Öğretmen', yazi: 'Sınıfını oluştur, ödev ver ve öğrencilerinin gelişimini takip et.', zemin: '#f2f8f7', odak: '6% 100%', daire: '#cfeee4', renk: '#1f8f74', ikon: 'M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM2.500 20c.4-3.700 2.900-5.500 6.500-5.500s6.100 1.800 6.500 5.500zM16 4.300a3.500 3.500 0 0 1 0 6.400M18 14.800c2 .7 3.200 2.400 3.500 5.200', form: ['Sınıf açar, sınıf kodunu öğrencilerine verirsin.', 'Öğrencilerinin durumunu Öğretmen Paneli’nde görürsün.', 'Ödev hazırlayıp sonucunu izlersin.'] },
  { id: 'veli', ad: 'Veli', yazi: 'Çocuğunuzun öğrenme sürecini takip edin, gelişimini destekleyin.', zemin: '#fdf4ef', odak: '96% 100%', daire: '#fddcc8', renk: '#e8592a', ikon: 'M12 20.500C5 15.500 3 12.200 3 9a4.700 4.700 0 0 1 9-2.200A4.700 4.700 0 0 1 21 9c0 3.200-2 6.500-9 11.500z', form: ['Çocuğunuzla aynı hesabı kullanırsınız, ikinci bir üyelik gerekmez.', 'Girişte “Veli”ye dokunup 4 haneli şifrenizi yazarsınız.', 'Gelişimi izler, süre sınırını siz belirlersiniz.'] },
  { id: 'sinif', ad: 'Sınıf Üyeliği', yazi: 'Öğretmeninin verdiği kodla sınıfına katıl, ödevlerini buradan yap.', zemin: '#f3f5fd', odak: '50% 100%', daire: '#d3e3fb', renk: '#3f7fd6', ikon: 'M12 11.500a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6.500 19c.3-3.300 2.300-5 5.500-5s5.200 1.700 5.500 5zM5.500 10a2.300 2.300 0 1 1 1.500-4M2 16.500c.2-2.300 1.500-3.700 3.700-3.900M18.500 10A2.300 2.300 0 1 0 17 6M22 16.500c-.2-2.300-1.500-3.700-3.700-3.900', form: ['Öğretmeninizin verdiği 6 haneli sınıf kodunu yazın.', 'Ödevler çocuğunuzun ana sayfasına kendiliğinden gelir.', 'Öğretmen takma adı, ödev sonuçlarını ve çalışma özetini görür.'] },
]

/** kartın üst resmi + altına binen simge dairesi. Daire resimle aynı oranda büyür: resimdeki doldurulmuş yeri (enin %22’si) her ölçüde örter */
const Resim = ({ t, className = '', daire = '' }: { t: (typeof TURLER)[number]; className?: string; daire?: string }) => (
  <div className={`relative shrink-0 ${className}`}>
    <img src={`/assets/art/giris/uye-${t.id}.webp`} alt="" draggable={false} className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: t.odak }} />
    <span className={`absolute left-1/2 top-full grid aspect-square w-[25%] -translate-x-1/2 -translate-y-[54%] place-items-center rounded-full ${daire}`} style={{ background: t.daire }}><Cizim d={t.ikon} boy="58%" renk={t.renk} /></span>
  </div>
)

export function UyelikSayfasi({ tur, sec, yenile, form, menu, git, giris, sinifGiris }: { /** hesabı olan aile sınıf koduyla girer */ sinifGiris: () => void; tur: Tur | null; sec: (t: Tur | null) => void; yenile: () => void; form: ReactNode; menu: 'tam' | 'yazi' | null; git: (h: MenuHedef) => void; giris: () => void }) {
  const secili = TURLER.find((t) => t.id === tur)
  const sayfa = useRef<HTMLDivElement>(null)
  useEffect(() => { sayfa.current?.scrollTo({ top: 0 }) }, [tur])
  const uyeOl = (t: Tur) => { sfx('tap'); sec(t) }
  return (
    <div ref={sayfa} className="absolute inset-0 overflow-y-auto overflow-x-hidden bg-[linear-gradient(180deg,#b9cbff_0%,#e3dcfd_38%,#f1e6fd_72%,#e9e4fd_100%)]" style={{ color: INK }}>
      <div className="relative flex min-h-full flex-col overflow-hidden px-[clamp(12px,3vw,56px)] pb-[clamp(70px,9vw,130px)] pt-[clamp(10px,1.400vw,20px)]">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <img src={`${K}/bulut-buyuk.webp`} alt="" className="absolute left-[7%] top-[clamp(90px,14vh,170px)] w-[clamp(120px,15vw,260px)]" />
          <img src={`${K}/bulut-orta.webp`} alt="" className="absolute right-[5%] top-[clamp(110px,17vh,190px)] w-[clamp(90px,11vw,200px)]" />
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[clamp(44px,6vw,92px)] w-full"><path d="M0 62Q230 4 520 52T1010 40Q1250 4 1440 58V120H0Z" fill="#c3dc72" /><path d="M0 92Q300 40 700 82T1440 84V120H0Z" fill="#9cc653" /></svg>
          <img src={`${K}/bitki-sol.webp`} alt="" className="absolute bottom-0 left-0 w-[clamp(110px,15vw,240px)]" />
          <img src={`${K}/bitki-sag.webp`} alt="" className="absolute bottom-0 right-0 w-[clamp(110px,15vw,240px)]" />
        </div>
        <UstMenu boy={menu === 'tam' ? 'clamp(14px,1.150vw,18px)' : menu ? '14px' : '13.500px'} menu={!!menu} ikonlu={menu === 'tam'} git={git} giris={menu ? giris : undefined} uyeOl={() => sec(null)} stil={{ position: 'relative' }} />
        {!menu && (
          <p className="relative mt-2 text-center text-[15px] font-semibold" style={{ color: SOFT }}>Zaten üye misin? <button onClick={() => { sfx('tap'); giris() }} className="min-h-[44px] px-1 font-extrabold underline" style={{ color: MOR }}>Üye Girişi</button></p>
        )}
        {!secili ? (
          <main className="mk-giris-kart relative m-auto w-full max-w-[1240px] pt-[clamp(6px,2.200vh,30px)]">
            <h1 className="mk-display text-center text-[clamp(27px,3.300vw,54px)] leading-tight">MentaDers Ailesine Katıl</h1>
            <p className="mb-[clamp(14px,2.600vh,34px)] mt-1 text-center text-[clamp(15px,1.350vw,21px)] font-medium" style={{ color: SOFT }}>Sana en uygun üyelik türünü seç ve öğrenme yolculuğuna hemen başla.</p>
            <ul className="grid gap-[clamp(12px,1.300vw,24px)] min-[640px]:grid-cols-2 min-[1000px]:grid-cols-4">
              {TURLER.filter((t) => t.id !== 'sinif' || bulutVar).map((t) => (
                <li key={t.id} className="flex flex-row overflow-hidden min-[640px]:flex-col rounded-[clamp(26px,2.300vw,38px)] border-[clamp(4px,0.500vw,8px)] border-white/80 shadow-[0_14px_34px_rgba(80,60,150,0.14)]" style={{ background: t.zemin }}>
                  <Resim t={t} className="w-[36%] min-[640px]:aspect-[371/170] min-[640px]:w-full" daire="max-[639px]:hidden" />
                  <div className="flex flex-1 flex-col px-[clamp(14px,1.500vw,26px)] pb-[clamp(14px,1.400vw,24px)] pt-3 text-center min-[640px]:pt-[15.5%]">
                    <h2 className="mk-display text-[clamp(22px,2vw,33px)] leading-tight">{t.ad}</h2>
                    <p className="mb-[clamp(12px,1.300vw,22px)] mt-1.5 text-[clamp(15px,1.150vw,18px)] font-medium leading-snug" style={{ color: SOFT }}>{t.yazi}</p>
                    <button onClick={() => uyeOl(t.id)} aria-label={`${t.ad}: Üye Ol`} className="transition mt-auto flex min-h-[clamp(48px,3.700vw,58px)] items-center justify-center gap-2 rounded-full bg-[linear-gradient(180deg,#8a63e0,#6f49c8)] text-[clamp(16px,1.200vw,19px)] font-bold text-white shadow-[0_6px_16px_rgba(106,79,216,0.26)] active:scale-[0.985]">Üye Ol <Cizim d="M5 12h14M13 6l6 6-6 6" boy="1.150em" /></button>
                    {t.id === 'sinif' && <button onClick={() => { sfx('tap'); sinifGiris() }} className="mt-2.5 min-h-[clamp(46px,3.500vw,54px)] rounded-full border-[1.5px] border-[#d3c4f4] bg-white/70 text-[clamp(15px,1.100vw,18px)] font-bold transition" style={{ color: MOR }}>Hesabım var, katıl</button>}
                    {ODEME_ACIK && t.id !== 'ogretmen' && t.id !== 'sinif' && <button onClick={() => { sfx('tap'); yenile() }} aria-label={`${t.ad}: Üyeliğimi Yenile`} className="transition mt-2.5 min-h-[clamp(46px,3.500vw,54px)] rounded-full border-[1.5px] border-[#d3c4f4] bg-white/70 text-[clamp(15px,1.150vw,18px)] font-bold active:scale-[0.985]" style={{ color: MOR }}>Üyeliğimi Yenile</button>}
                  </div>
                </li>
              ))}
            </ul>
          </main>
        ) : (
          <main key={secili.id} className="mk-giris-kart relative m-auto w-full max-w-[1000px] pt-[clamp(8px,2vh,28px)]">
            <button onClick={() => { sfx('tap'); sec(null) }} className="mb-2 flex min-h-[44px] items-center gap-2 rounded-full bg-white/75 px-4 text-[15px] font-bold" style={{ color: MOR }}><Cizim d="M19 12H5M11 6l-6 6 6 6" boy="1.200em" />Üyelik türleri</button>
            <div className="grid items-stretch overflow-hidden rounded-[clamp(28px,2.600vw,40px)] border-[clamp(4px,0.500vw,8px)] border-white/80 shadow-[0_16px_40px_rgba(80,60,150,0.16)] min-[860px]:grid-cols-[0.7fr_1fr]" style={{ background: secili.zemin }}>
              <section className="flex flex-col text-center">
                <Resim t={secili} className="aspect-[371/130] min-[860px]:aspect-[371/190]" />
                <div className="px-[clamp(16px,2.400vw,32px)] pb-4 pt-[max(14%,48px)]">
                  <h1 className="mk-display text-[clamp(25px,2.500vw,36px)] leading-tight">{secili.id === 'sinif' ? secili.ad : `${secili.ad} Üyeliği`}</h1>
                  <ul className="mt-4 hidden flex-col gap-3 text-left text-[17px] font-semibold leading-snug min-[860px]:flex" style={{ color: SOFT }}>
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
