/**
 * YARIŞMA MODU — Kahoot tarzı bilgi yarışmaları (referans: docs/reference/yarisma-mavi-referans.png)
 * Modlar: Canlı Yarışma · Takım Yarışı · Sınıf Modu · Düello · Turnuvalar
 *  - tek cihazda: karakter rakiplerle canlı yarışma, düello ve takım savaşı (bölünmüş ekran), turnuva
 *  - sınıf ağında: kurucu/öğretmen oda açar, öğrenciler kodla ya da QR ile katılır (npm run sinif)
 * Güvenlik: sohbet yok; yalnızca takma ad + karakter görünür; öğretmen oyuncu çıkarabilir, odayı kilitleyebilir.
 */
import { AnimatePresence, motion } from 'framer-motion'
import { useState, type ReactNode } from 'react'
import { IslemKapisi } from '../../components/VeliKapisi'
import { useKilit } from '../../odeme/erisim'
import { sfx } from '../../audio/sfx'
import { useGame } from '../../state/store'
import { makeRng } from '../../learning/rng'
import { adTemizle, botYap, KARAKTERLER, type Ayar, type Kategori, type Mod, type Oyuncu } from '../../yarisma/motor'
import { OdaIstemci, OdaYonetici, yarismaAvatari, type Mac } from '../../yarisma/oda'
import { kategoriBilgi, kategorilerFor, soruSeti } from '../../yarisma/sorular'
import { MacEkrani, type MacSecenek } from './MacEkrani'
import { ArkadasLobi } from './ArkadasLobi'
import { Arena, BolumBaslik, Cam, KART_GOLGE, Kim, LACIVERT, ParlakButon, Secenek, Yazi, YuvarlakDugme } from './parcalar'
import { DERS_IKON, Ikon, Pirilti, type IkonAd } from './ikonlar'

type Sinif = 1 | 2 | 3 | 4
type Sayfa =
  | { t: 'ana' }
  | { t: 'olustur'; mod: Mod }
  | { t: 'katil'; kod?: string }
  /** ebeveyn kapısı: geçilince öğretmen odası */
  | { t: 'kapi' }
  | { t: 'arkadas'; ilk?: string }
  | { t: 'oyun'; mac: Mac; tekrar?: () => Mac; secenek?: MacSecenek }

const MODLAR: { id: Mod; ad: string; alt: string; icon: IkonAd; aciklama: string }[] = [
  { id: 'canli', ad: 'Canlı Yarışma', alt: 'Herkes aynı anda', icon: 'simsek', aciklama: 'Yarışma oluştur, arkadaşların kodla katılsın ya da karakterinle hemen yarış!' },
  { id: 'takim', ad: 'Takım Yarışı', alt: 'Takım kur', icon: 'kisiler', aciklama: 'İki takım aynı ekranda karşı karşıya! Takım arkadaşınla konuş, birlikte cevapla.' },
  { id: 'sinif', ad: 'Sınıf Modu', alt: 'Öğretmen yönetir', icon: 'okul', aciklama: 'Öğretmen yarışmayı açar, öğrenciler kendi cihazlarından kodla ya da QR ile katılır.' },
  { id: 'duello', ad: 'İkili Yarış', alt: '1’e 1', icon: 'kisiler', aciklama: 'İki oyuncu tek ekranda: soruyu birlikte gör, kim hızlı ve doğru cevaplayacak?' },
  { id: 'turnuva', ad: 'Kupa Yolu', alt: 'Aşama aşama', icon: 'kupa', aciklama: 'Çeyrek final, yarı final, final! Karakter rakipleri geç, kupayı kazan.' },
]

export function YarismaScreen({ kod, arkadas }: { kod?: string; arkadas?: string }) {
  const [sayfa, setSayfa] = useState<Sayfa>(kod ? { t: 'katil', kod } : arkadas ? { t: 'arkadas', ilk: arkadas } : { t: 'ana' })
  const [mod, setMod] = useState<Mod>('canli')
  const back = useGame((s) => s.back)
  const git = (s: Sayfa) => {
    sfx('whoosh')
    setSayfa(s)
  }
  const ana = () => git({ t: 'ana' })

  return (
    <div className="absolute inset-0">
      <Arena />
      <div className="absolute inset-0 flex flex-col">
        <AnimatePresence mode="wait">
          <motion.div key={sayfa.t === 'oyun' ? 'oyun' : sayfa.t} className="relative min-h-0 flex-1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
            {sayfa.t === 'ana' && <AnaSayfa mod={mod} setMod={setMod} git={git} geri={back} />}
            {sayfa.t === 'olustur' && <Olustur mod={sayfa.mod} geri={ana} git={git} />}
            {sayfa.t === 'katil' && <Katil kod={sayfa.kod} geri={ana} git={git} />}
            {sayfa.t === 'arkadas' && <ArkadasLobi ilk={sayfa.ilk} geri={arkadas ? back : ana} baslat={(kur) => git({ t: 'oyun', mac: kur(), tekrar: kur })} />}
            {sayfa.t === 'kapi' && (
              <div className="grid h-full place-items-center overflow-y-auto p-3">
                <Cam className="w-full max-w-[460px] p-6 [&_button]:!border-[#6ea9e6] [&_button]:!text-[#0d3f82] [&_button:last-child]:!border-[#07397c] [&_button:last-child]:![background:linear-gradient(180deg,#125aa8,#07397c)] [&_button:last-child]:!text-white [&_input]:!border-[#bcd8f8]">
                  <IslemKapisi onPass={() => git({ t: 'olustur', mod: 'sinif' })} onCancel={ana} />
                </Cam>
              </div>
            )}
            {sayfa.t === 'oyun' && <MacEkrani mac={sayfa.mac} secenek={sayfa.secenek} onCik={ana} onTekrar={sayfa.tekrar ? () => git({ t: 'oyun', mac: sayfa.tekrar!(), tekrar: sayfa.tekrar, secenek: sayfa.secenek }) : undefined} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

/** iç sayfaların başlığı: geri düğmesi + ad */
export function Baslik({ ad, geri }: { ad: string; geri: () => void }) {
  return (
    <div className="mx-auto mb-3 flex w-full max-w-[1000px] items-center gap-3">
      <YuvarlakDugme ikon="geri" ad="Geri" onClick={geri} />
      <h1 className="mk-display flex items-center gap-2 text-[clamp(25px,3.400vw,42px)] leading-tight text-[#0b2350]">{ad} <Pirilti className="-mt-3 h-[0.700em]" /></h1>
    </div>
  )
}

/* ================================================================ ana sayfa */
/** 5 kart: geniş ekranda tek sıra, tablette 3 + 2, telefonda 2 + 2 + 1 */
const BESLI = 'grid grid-cols-2 gap-[clamp(9px,1vw,16px)] max-sm:[&>*:last-child]:col-span-2 sm:grid-cols-6 sm:max-lg:[&>*]:col-span-2 sm:max-lg:[&>*:nth-child(n+4)]:!col-span-3 lg:grid-cols-5'
const ALTILI = 'grid grid-cols-2 gap-[clamp(9px,1vw,16px)] sm:grid-cols-3 lg:grid-cols-6'

function AnaSayfa({ mod, setMod, git, geri }: { mod: Mod; setMod: (m: Mod) => void; git: (s: Sayfa) => void; geri: () => void }) {
  const m = MODLAR.find((x) => x.id === mod)!
  return (
    <div className="absolute inset-0 overflow-y-auto overflow-x-hidden px-[clamp(12px,2.400vw,34px)] pb-[clamp(54px,10vh,104px)] pt-3 sm:pt-[clamp(12px,1.600vw,22px)]">
      <div className="relative z-20 h-0 max-sm:mb-[54px]"><YuvarlakDugme ikon="geri" ad="Geri" onClick={geri} /></div>
      <div className="mx-auto max-w-[1240px] min-[1700px]:max-w-[1480px]">
        {/* başlık + çocuklar */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between sm:gap-4">
          <div className="relative z-10 min-w-0 sm:self-center sm:pt-[60px] xl:pt-[40px] sm:pl-[clamp(4px,2.600vw,38px)] [@media(max-height:480px)]:pl-[64px] [@media(max-height:480px)]:pt-0">
            <div className="flex items-center gap-[clamp(10px,1.800vw,26px)]">
              <span className="grid h-[clamp(52px,7vw,88px)] w-[clamp(52px,7vw,88px)] shrink-0 place-items-center rounded-[28%] bg-[linear-gradient(180deg,#c3defd,#a9cffa)]"><Ikon ad="altinKupa" boy="66%" /></span>
              <h1 className="mk-display flex whitespace-nowrap text-[clamp(27px,8.600vw,36px)] sm:text-[clamp(33px,5.200vw,66px)] leading-none text-[#0b2350]">Yarışma Modu <Pirilti className="-mt-[0.350em] ml-1 h-[0.800em]" /></h1>
            </div>
            <p className="mt-[clamp(8px,1.400vw,18px)] text-[clamp(16px,1.900vw,24px)] font-semibold leading-snug text-[#41597f]">
              Arkadaşlarınla ya da sınıfınla bilgi yarışmasına katıl! <br className="hidden lg:block" />Birlikte öğren, doğru cevapla, eğlen!
            </p>
          </div>
          <div className="relative -mt-1 h-[clamp(150px,min(25vw,33vh),300px)] sm:max-lg:h-[clamp(140px,23vw,240px)] shrink-0 self-end sm:mt-0 [@media(max-height:480px)]:h-[150px]" style={{ aspectRatio: '1020 / 586' }}>
            <svg viewBox="0 0 590 285" preserveAspectRatio="none" className="absolute bottom-0 right-0 h-[96%] w-[112%] translate-x-[3%]" aria-hidden><path d="M0 285C30 215 85 150 190 120C290 90 350 0 450 0C550 0 600 120 588 285Z" fill="#b3d4fc" /></svg>
            <img src="/assets/art/yarisma/cocuklar.webp" alt="Yarışmaya katılan iki çocuk" draggable={false} className="absolute inset-0 h-full w-full" />
          </div>
        </div>

        {/* mod sekmeleri */}
        <div className={`relative z-10 ${BESLI}`}>
          {MODLAR.map((x) => {
            const aktif = x.id === mod
            return (
              <motion.button
                key={x.id}
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  sfx('tap')
                  setMod(x.id)
                }}
                aria-pressed={aktif}
                className={`flex min-h-[clamp(62px,6.800vw,86px)] min-w-0 items-center justify-center gap-[clamp(8px,0.900vw,14px)] rounded-[clamp(22px,2.200vw,30px)] border-2 px-2.5 text-left max-[359px]:gap-1.5 max-[359px]:px-1.5 max-[359px]:[&_svg]:!w-[22px] ${aktif ? 'border-[#5b9be0] text-white' : 'border-white bg-[linear-gradient(180deg,#ffffff,#f1f7ff)] text-[#0b2350]'}`}
                style={{ boxShadow: KART_GOLGE, ...(aktif ? { background: LACIVERT } : {}) }}
              >
                <Ikon ad={x.id === 'turnuva' && aktif ? 'altinKupa' : x.icon} boy="clamp(28px,3vw,42px)" />
                <span className="flex min-w-0 flex-col leading-tight">
                  <span className="mk-display whitespace-nowrap text-[clamp(15.500px,1.550vw,21px)] max-[359px]:text-[14px]">{x.ad}</span>
                  <span className={`whitespace-nowrap text-[clamp(12.500px,1.200vw,16px)] max-[359px]:text-[12px] font-semibold ${aktif ? 'text-[#dcebff]' : 'text-[#41597f]'}`}>{x.alt}</span>
                </span>
              </motion.button>
            )
          })}
        </div>

        {/* seçili mod paneli */}
        <AnimatePresence mode="wait">
          <motion.div key={mod} className="mt-[clamp(14px,2.200vw,30px)]" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }}>
            {mod === 'turnuva' ? (
              <Turnuvalar git={git} />
            ) : (
              <Cam className="flex flex-col items-center gap-3 p-[clamp(16px,2.400vw,34px)] sm:flex-row sm:gap-[clamp(20px,4vw,56px)]">
                <img src="/assets/art/yarisma/kupa.webp" alt="" draggable={false} className="w-[clamp(140px,26vw,320px)] shrink-0 [@media(max-height:480px)]:w-[170px]" />
                <div className="flex min-w-0 flex-1 flex-col items-center gap-[clamp(10px,1.400vw,18px)] sm:items-start">
                  <BolumBaslik ikon={m.icon}>{m.ad}</BolumBaslik>
                  <p className="mk-display max-w-[640px] text-center text-[clamp(18px,2.200vw,29px)] leading-snug text-[#0b2350] sm:text-left">{m.aciklama}</p>
                  <div className="flex w-full flex-wrap justify-center gap-3 sm:justify-start [&>button]:grow [&>button]:sm:max-w-[360px]">
                    {mod === 'canli' && (
                      <>
                        <ParlakButon onClick={() => git({ t: 'olustur', mod: 'canli' })}><Ikon ad="parilti" boy={28} /> Yarışma Oluştur</ParlakButon>
                        <ParlakButon renk="ikinci" onClick={() => git({ t: 'katil' })}><Ikon ad="anahtar" boy={26} /> Koda Katıl</ParlakButon>
                      </>
                    )}
                    {mod === 'takim' && <ParlakButon onClick={() => git({ t: 'olustur', mod: 'takim' })}><Ikon ad="kisiler" boy={28} /> Takım Yarışı Kur</ParlakButon>}
                    {mod === 'duello' && <ParlakButon onClick={() => git({ t: 'olustur', mod: 'duello' })}><Ikon ad="simsek" boy={28} /> İkili Yarışı Başlat</ParlakButon>}
                    {mod === 'sinif' && (
                      <>
                        <ParlakButon onClick={() => git({ t: 'kapi' })}><Ikon ad="okul" boy={28} /> Öğretmen: Yarışma Aç</ParlakButon>
                        <ParlakButon renk="ikinci" onClick={() => git({ t: 'katil' })}><Ikon ad="anahtar" boy={26} /> Öğrenci: Koda Katıl</ParlakButon>
                      </>
                    )}
                  </div>
                  {mod === 'sinif' && <p className="max-w-[640px] text-center text-[14px] font-semibold leading-snug text-[#41597f] sm:text-left">Sınıf modu okulun kendi ağında çalışır: öğretmen bilgisayarında “npm run sinif” açılır, öğrenciler aynı Wi-Fi’den katılır. Veriler okul dışına çıkmaz; sohbet yoktur.</p>}
                </div>
              </Cam>
            )}
          </motion.div>
        </AnimatePresence>

        {mod !== 'turnuva' && <HizliYaris git={git} />}
      </div>
    </div>
  )
}

/* ================================================================ hızlı yarış: bir dokunuşla karakterlere karşı */
function HizliYaris({ git }: { git: (s: Sayfa) => void }) {
  const st = useGame()
  const sinif = (st.grade ?? 1) as Sinif
  const basla = (kat: Kategori) => {
    const kur = (): Mac => {
      const rng = makeRng(Date.now() % 9999)
      const benimAvatar = yarismaAvatari(st.avatar)
      const sorular = soruSeti(kat, sinif, 8)
      const mac = new OdaYonetici(
        { ad: `${kategoriBilgi(kat).ad} Hızlı Yarış`, kategori: kat, sinif, soruSayisi: sorular.length, sure: sinif <= 2 ? 30 : 20, mod: 'canli' },
        sorular,
        { yerel: [{ id: 'ben', ad: adTemizle(st.nickname), avatar: benimAvatar, puan: 0, seri: 0, dogru: 0, cevaplar: {} }], botlar: ((kay) => [0, 1, 2].map((i) => botYap(i + kay, 2, rng, [benimAvatar])))(Math.floor(rng() * 5)) }, // tek kaydırma: aynı karakter iki kez gelmesin
      )
      setTimeout(() => mac.baslat(), 50)
      return mac
    }
    git({ t: 'oyun', mac: kur(), tekrar: kur })
  }
  const dersler = kategorilerFor(sinif)
  return (
    <section className="mt-[clamp(18px,2.600vw,34px)]">
      <h2 className="mk-display mb-[clamp(10px,1.300vw,18px)] flex items-center gap-3 pl-1 text-[clamp(19px,2.200vw,30px)] leading-tight text-[#0b2350]">
        <Ikon ad="kol" boy="1.550em" className="text-[#0d4f9e]" /> <span>Hızlı Yarış · Karakterinle hemen başla</span>
      </h2>
      <div className={dersler.length === 5 ? BESLI : ALTILI}>
        {dersler.map((k, i) => (
          <motion.button
            key={k.id}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => basla(k.id)}
            aria-label={`${k.ad} hızlı yarış`}
            className="flex min-w-0 flex-col items-center gap-[clamp(7px,0.800vw,12px)] rounded-[clamp(22px,2vw,28px)] border-2 border-white px-2 py-[clamp(14px,1.700vw,24px)] text-[#0b2350]"
            style={{ boxShadow: KART_GOLGE, background: i === 0 ? 'linear-gradient(180deg,#b9dafe,#8cc0fa)' : 'linear-gradient(180deg,#ffffff,#f1f7ff)' }}
          >
            <Ikon ad={DERS_IKON[k.id]} boy="clamp(44px,5vw,68px)" />
            <span className="mk-display whitespace-nowrap text-[clamp(17px,1.800vw,25px)] leading-tight">{k.ad}</span>
            <span className="whitespace-nowrap rounded-full border border-[#c5defa] bg-white px-[clamp(10px,1.300vw,24px)] py-1.5 text-[clamp(13px,1.250vw,17px)] font-bold">8 soru · {sinif}. sınıf</span>
            <span className={`grid h-9 w-9 place-items-center rounded-full ${i === 0 ? 'bg-[#0d4f9e] text-white' : 'border-[1.500px] border-[#9cc6f2] bg-white text-[#0d3f82]'}`}><Ikon ad="ok" boy={20} /></span>
          </motion.button>
        ))}
      </div>
    </section>
  )
}

/* ================================================================ oluştur */
const TAKIM_ADLARI: [string, string][] = [
  ['Kırmızı Kartallar', 'Mavi Yunuslar'],
  ['Ateş Takımı', 'Su Takımı'],
  ['Yıldızlar', 'Gezegenler'],
]
function Olustur({ mod, geri, git }: { mod: Mod; geri: () => void; git: (s: Sayfa) => void }) {
  const st = useGame()
  const [sinif, setSinif] = useState<Sinif>((st.grade ?? 1) as Sinif)
  const kats = kategorilerFor(sinif)
  const [kategori, setKategori] = useState<Kategori>(kats[0].id)
  const kat = kats.some((k) => k.id === kategori) ? kategori : kats[0].id
  const [sayi, setSayi] = useState(mod === 'duello' || mod === 'takim' ? 8 : 10)
  const [sure, setSure] = useState(sinif <= 2 ? 30 : 20)
  const [takimAd, setTakimAd] = useState(0)
  const [rakip, setRakip] = useState('kasif-gezgin')
  const [ad, setAd] = useState('')
  const yarismaAdi = ad.trim() || `${kategoriBilgi(kat).ad} Bilgi Yarışması`

  const benimAvatar = yarismaAvatari(st.avatar)
  const ben = (): Oyuncu => ({ id: 'ben', ad: adTemizle(st.nickname), avatar: benimAvatar, puan: 0, seri: 0, dogru: 0, cevaplar: {} })

  const kur = (): Mac => {
    const ayar: Ayar = { ad: yarismaAdi.slice(0, 40), kategori: kat, sinif, soruSayisi: sayi, sure, mod, takimlar: mod === 'takim' ? TAKIM_ADLARI[takimAd] : undefined }
    const sorular = soruSeti(kat, sinif, sayi)
    ayar.soruSayisi = sorular.length
    if (mod === 'sinif') return new OdaYonetici(ayar, sorular, { yerel: [], ag: true, otomatik: false })
    if (mod === 'duello') {
      const k = KARAKTERLER.find((x) => x.avatar === rakip)
      return new OdaYonetici(ayar, sorular, { yerel: [ben(), { id: 'ikinci', ad: k?.ad ?? 'Oyuncu 2', avatar: rakip, puan: 0, seri: 0, dogru: 0, cevaplar: {} }] })
    }
    if (mod === 'takim') {
      const [a, b] = TAKIM_ADLARI[takimAd]
      return new OdaYonetici(ayar, sorular, {
        yerel: [
          { id: 'takim-0', ad: a, avatar: 'kasif-merakli', takim: 0, puan: 0, seri: 0, dogru: 0, cevaplar: {} },
          { id: 'takim-1', ad: b, avatar: 'kasif-maceraci', takim: 1, puan: 0, seri: 0, dogru: 0, cevaplar: {} },
        ],
      })
    }
    return new OdaYonetici(ayar, sorular, { yerel: [ben()] })
  }

  const baslik = { canli: 'Yarışma Oluştur', takim: 'Takım Yarışı Kur', sinif: 'Sınıf Yarışması Aç', duello: 'İkili Yarış Kur', turnuva: 'Kupa Yolu' }[mod]
  return (
    <div className="absolute inset-0 overflow-y-auto px-3 pb-[clamp(54px,10vh,104px)] pt-3 sm:px-5">
      <Baslik ad={baslik} geri={geri} />
      <Cam className="mx-auto flex max-w-[1000px] flex-col gap-5 p-4 sm:p-6">
        <Alan baslik="Yarışma adı">
          <input
            value={ad}
            onChange={(e) => setAd(e.target.value.slice(0, 40))}
            placeholder={`${kategoriBilgi(kat).ad} Bilgi Yarışması`}
            aria-label="Yarışma adı"
            className="mk-display w-full max-w-[520px] rounded-2xl border-2 border-[#bcd8f8] bg-white px-5 py-3 text-[19px] text-[#0b2350] outline-none focus:border-[#2f7fd6]"
          />
        </Alan>
        <Alan baslik="Sınıf">
          {([1, 2, 3, 4] as Sinif[]).map((s) => (
            <Secenek key={s} deger={s} secili={sinif} onSec={setSinif}>
              {s}. sınıf
            </Secenek>
          ))}
        </Alan>
        <Alan baslik="Ders">
          {kats.map((k) => (
            <Secenek key={k.id} deger={k.id} secili={kat} onSec={setKategori}>
              <Ikon ad={DERS_IKON[k.id]} boy={26} /> {k.ad}
            </Secenek>
          ))}
        </Alan>
        <div className="flex flex-wrap gap-6">
          <Alan baslik="Soru sayısı">
            {[5, 8, 10, 15, 20].map((n) => (
              <Secenek key={n} deger={n} secili={sayi} onSec={setSayi}>
                {n}
              </Secenek>
            ))}
          </Alan>
          <Alan baslik="Soru başına süre">
            {[10, 20, 30, 45].map((n) => (
              <Secenek key={n} deger={n} secili={sure} onSec={setSure}>
                {n} sn
              </Secenek>
            ))}
          </Alan>
        </div>
        {mod === 'takim' && (
          <Alan baslik="Takımlar">
            {TAKIM_ADLARI.map(([a, b], i) => (
              <Secenek key={a} deger={i} secili={takimAd} onSec={setTakimAd}>
                <span className="text-[#d2323f]">{a}</span> – <span className="text-[#2f6fe0]">{b}</span>
              </Secenek>
            ))}
          </Alan>
        )}
        {mod === 'duello' && (
          <Alan baslik="Rakibin karakteri (aynı cihazda ikinci oyuncu)">
            {KARAKTERLER.filter((k) => k.avatar !== benimAvatar).slice(0, 6).map((k) => (
              <Secenek key={k.avatar} deger={k.avatar} secili={rakip} onSec={setRakip}>
                <span className="-my-2">
                  <Kim avatar={k.avatar} size={40} bust />
                </span>
                {k.ad}
              </Secenek>
            ))}
          </Alan>
        )}
        <div className="flex justify-center pt-1">
          <ParlakButon
            className="!min-h-[64px] w-[min(420px,100%)]"
            onClick={() => {
              sfx('fanfare')
              git({ t: 'oyun', mac: kur(), tekrar: kur })
            }}
          >
            <Ikon ad="roket" boy={30} /> {mod === 'sinif' ? 'Yarışmayı Aç' : 'Devam'}
          </ParlakButon>
        </div>
      </Cam>
    </div>
  )
}
function Alan({ baslik, children }: { baslik: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="mk-display text-[17px] text-[#0b2350]">{baslik}</span>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  )
}

/* ================================================================ katıl */
function Katil({ kod: ilk, geri, git }: { kod?: string; geri: () => void; git: (s: Sayfa) => void }) {
  const st = useGame()
  const [kod, setKod] = useState(ilk ?? '')
  const ad = adTemizle(st.nickname)
  const avatar = yarismaAvatari(st.avatar)
  const bas = (d: string) => {
    sfx('tap')
    setKod((k) => (d === '⌫' ? k.slice(0, -1) : k.length < 5 ? k + d : k))
  }
  return (
    <div className="absolute inset-0 overflow-y-auto px-3 pb-[clamp(54px,10vh,104px)] pt-3 sm:px-5">
      <Baslik ad="Yarışmaya Katıl" geri={geri} />
      <Cam className="mx-auto flex max-w-[760px] flex-col items-center gap-4 p-5 sm:flex-row sm:items-start">
        <div className="flex flex-col items-center gap-2">
          <Kim avatar={avatar} size={160} pose="wave" />
          <span className="mk-display rounded-full bg-[#dcebff] px-4 py-1 text-[18px] text-[#0b2350]">{ad}</span>
          <span className="max-w-[200px] text-center text-[12px] font-bold text-[#0b2350]/85">Diğer oyuncular yalnızca takma adını ve karakterini görür.</span>
        </div>
        <div className="flex flex-1 flex-col items-center gap-3">
          <span className="mk-display text-[18px] text-[#0b2350]/85">Oyun kodunu gir</span>
          <div className="flex gap-2" aria-live="polite" aria-label={`Girilen kod ${kod.split('').join(' ')}`}>
            {Array.from({ length: Math.max(4, kod.length) }).map((_, i) => (
              <span key={i} className="mk-title grid h-16 w-14 place-items-center rounded-2xl bg-[#dcebff] text-[38px] text-[#0b2350] shadow-inner">
                {kod[i] ?? ''}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9', '⌫', '0'].map((d) => (
              <motion.button key={d} whileTap={{ scale: 0.9 }} onClick={() => bas(d)} aria-label={d === '⌫' ? 'Sil' : d} className="mk-display grid h-14 w-[72px] place-items-center rounded-2xl border-2 border-[#c5defa] bg-white text-[28px] text-[#0b2350] hover:bg-[#edf5ff]">
                {d === '⌫' ? <Ikon ad="sil" boy={28} /> : d}
              </motion.button>
            ))}
            <ParlakButon className="!min-h-[56px] !px-3" disabled={kod.length < 4} onClick={() => git({ t: 'oyun', mac: new OdaIstemci(kod, ad, avatar) })} ariaLabel="Katıl">
              <Ikon ad="tik" boy={28} />
            </ParlakButon>
          </div>
        </div>
      </Cam>
    </div>
  )
}

/* ================================================================ turnuvalar */
const ASAMALAR = [
  { ad: 'Çeyrek Final', rakip: 2, zorluk: 1 as const, gec: 2 },
  { ad: 'Yarı Final', rakip: 3, zorluk: 2 as const, gec: 2 },
  { ad: 'Final', rakip: 4, zorluk: 3 as const, gec: 1 },
]
function Turnuvalar({ git }: { git: (s: Sayfa) => void }) {
  const st = useGame()
  const { tam } = useKilit()
  const sinif = (st.grade ?? 1) as Sinif
  const basla = (kat: Kategori, asama: number) => {
    const key = `${kat}-${sinif}`
    const a = ASAMALAR[asama]
    const kur = (): Mac => {
      const rng = makeRng(Date.now() % 9999)
      const benimAvatar = yarismaAvatari(st.avatar)
      const botlar = Array.from({ length: a.rakip }, (_, i) => botYap(i + asama, a.zorluk, rng, [benimAvatar]))
      const sorular = soruSeti(kat, sinif, 6)
      const mac = new OdaYonetici(
        { ad: `${kategoriBilgi(kat).ad} Kupa Yolu · ${a.ad}`, kategori: kat, sinif, soruSayisi: sorular.length, sure: sinif <= 2 ? 30 : 20, mod: 'turnuva' },
        sorular,
        { yerel: [{ id: 'ben', ad: adTemizle(st.nickname), avatar: benimAvatar, puan: 0, seri: 0, dogru: 0, cevaplar: {} }], botlar },
      )
      setTimeout(() => mac.baslat(), 50)
      return mac
    }
    git({ t: 'oyun', mac: kur(), tekrar: kur, secenek: { turnuva: { asama, gecmeSirasi: a.gec, onSonuc: (sira) => sira <= a.gec && st.turnuvaIlerle(key, asama + 1) } } })
  }
  return (
    <div className="grid gap-[clamp(10px,1.200vw,18px)] sm:grid-cols-2 lg:grid-cols-3">
      {kategorilerFor(sinif).map((k) => {
        const gecilen = st.turnuva[`${k.id}-${sinif}`] ?? 0
        return (
          <Cam key={k.id} className="flex flex-col gap-3 p-4" parlak={gecilen >= 3}>
            <div className="flex items-center gap-3">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#dcebff]">
                <Ikon ad={DERS_IKON[k.id]} boy={38} />
              </span>
              <div className="flex-1">
                <Yazi className="text-[22px]">{k.ad}</Yazi>
                <div className="text-[13px] font-extrabold text-[#0b2350]/85">{gecilen >= 3 ? 'Şampiyon oldun!' : `${sinif}. sınıf turnuvası`}</div>
              </div>
              {gecilen >= 3 && <Ikon ad="altinKupa" boy={44} />}
            </div>
            <div className="flex items-stretch gap-2">
              {ASAMALAR.map((a, i) => {
                const acik = tam || i <= gecilen
                const bitti = i < gecilen
                return (
                  <motion.button
                    key={a.ad}
                    whileTap={acik ? { scale: 0.95 } : {}}
                    onClick={() => acik && basla(k.id, i)}
                    disabled={!acik}
                    aria-label={`${k.ad} ${a.ad}${acik ? '' : ', kilitli'}`}
                    className={`mk-display flex flex-1 flex-col items-center gap-1 rounded-2xl border-2 px-1 py-2.5 text-[14px] leading-tight ${i === gecilen && gecilen < 3 ? 'border-[#07397c] text-white' : bitti ? 'border-[#8cc0fa] bg-[#cfe4fd] text-[#0b2350]' : 'border-[#d5e5f8] bg-[#f3f8ff] text-[#56698a]'}`}
                    style={i === gecilen && gecilen < 3 ? { background: LACIVERT } : undefined}
                  >
                    <Ikon ad={bitti ? 'tik' : !acik ? 'kilit' : i === 2 ? 'altinKupa' : 'hedef'} boy={28} />
                    {a.ad}
                  </motion.button>
                )
              })}
            </div>
          </Cam>
        )
      })}
    </div>
  )
}
