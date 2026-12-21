/**
 * YARIŞMA MODU — Kahoot tarzı bilgi yarışmaları (referans: docs/reference/yarisma-modu-referans.png)
 * Modlar: Canlı Yarışma · Takım Yarışı · Sınıf Modu · Düello · Turnuvalar
 *  - tek cihazda: karakter rakiplerle canlı yarışma, düello ve takım savaşı (bölünmüş ekran), turnuva
 *  - sınıf ağında: kurucu/öğretmen oda açar, öğrenciler kodla ya da QR ile katılır (npm run sinif)
 * Güvenlik: sohbet yok; yalnızca takma ad + karakter görünür; öğretmen oyuncu çıkarabilir, odayı kilitleyebilir.
 */
import { AnimatePresence, motion } from 'framer-motion'
import { useState, type ReactNode } from 'react'
import { Obj } from '../../components/ui/Obj'
import { ParentGate } from '../../components/SettingsDialog'
import { useKilit } from '../../odeme/erisim'
import { sfx } from '../../audio/sfx'
import { useGame } from '../../state/store'
import { makeRng } from '../../learning/rng'
import { adTemizle, botYap, KARAKTERLER, type Ayar, type Kategori, type Mod, type Oyuncu } from '../../yarisma/motor'
import { OdaIstemci, OdaYonetici, avatarTemizle, type Mac } from '../../yarisma/oda'
import { kategoriBilgi, kategorilerFor, soruSeti } from '../../yarisma/sorular'
import { MacEkrani, type MacSecenek } from './MacEkrani'
import { ArkadasLobi } from './ArkadasLobi'
import { Arena, BolumBaslik, Cam, Kim, ParlakButon, Secenek, Yazi } from './parcalar'

type Sinif = 1 | 2 | 3 | 4
type Sayfa =
  | { t: 'ana' }
  | { t: 'olustur'; mod: Mod }
  | { t: 'katil'; kod?: string }
  | { t: 'kapi' }
  | { t: 'arkadas'; ilk?: string }
  | { t: 'oyun'; mac: Mac; tekrar?: () => Mac; secenek?: MacSecenek }

const MODLAR: { id: Mod; ad: string; alt: string; icon: string; aciklama: string }[] = [
  { id: 'canli', ad: 'Canlı Yarışma', alt: 'Herkes aynı anda', icon: 'zap', aciklama: 'Yarışma oluştur, arkadaşların kodla katılsın ya da karakter rakiplerle hemen yarış!' },
  { id: 'takim', ad: 'Takım Yarışı', alt: 'Takım takım', icon: 'friends', aciklama: 'İki takım aynı ekranda karşı karşıya! Takım arkadaşınla konuş, birlikte cevapla.' },
  { id: 'sinif', ad: 'Sınıf Modu', alt: 'Öğretmen yönetir', icon: 'school', aciklama: 'Öğretmen yarışmayı açar, öğrenciler kendi cihazlarından kodla ya da QR ile katılır.' },
  { id: 'duello', ad: 'İkili Yarış', alt: '1’e 1', icon: 'running', aciklama: 'İki oyuncu tek ekranda: soruyu birlikte gör, kim hızlı ve doğru cevaplayacak?' },
  { id: 'turnuva', ad: 'Kupa Yolu', alt: 'Aşama aşama', icon: 'trophy', aciklama: 'Çeyrek final, yarı final, final! Karakter rakipleri geç, kupayı kazan.' },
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
              <div className="grid h-full place-items-center">
                <ParentGate onPass={() => git({ t: 'olustur', mod: 'sinif' })} onCancel={ana} />
              </div>
            )}
            {sayfa.t === 'oyun' && <MacEkrani mac={sayfa.mac} secenek={sayfa.secenek} onCik={ana} onTekrar={sayfa.tekrar ? () => git({ t: 'oyun', mac: sayfa.tekrar!(), tekrar: sayfa.tekrar, secenek: sayfa.secenek }) : undefined} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

/* ================================================================ ana sayfa */
function AnaSayfa({ mod, setMod, git, geri }: { mod: Mod; setMod: (m: Mod) => void; git: (s: Sayfa) => void; geri: () => void }) {
  const m = MODLAR.find((x) => x.id === mod)!
  return (
    <div className="absolute inset-0 overflow-y-auto overflow-x-hidden px-3 pb-6 sm:px-5">
      {/* başlık + karakterler */}
      <div className="relative flex items-start gap-3 pt-3">
        <motion.button whileTap={{ scale: 0.9 }} onClick={geri} aria-label="Geri" className="grid h-14 w-14 shrink-0 place-items-center rounded-full border-2 border-[#b9a8ee] bg-white text-[28px] font-black text-[#1b2559]">
          ←
        </motion.button>
        <div className="flex flex-1 flex-col gap-1">
          <div className="flex items-center gap-3">
            <motion.div animate={{ rotate: [-6, 6, -6], y: [0, -4, 0] }} transition={{ duration: 2.4, repeat: Infinity }}>
              <span className="relative grid place-items-center">
                <span className="absolute h-[130%] w-[130%] rounded-full bg-[radial-gradient(circle,#fff6c9_0%,rgba(255,246,201,0)_68%)]" />
                <Obj name="trophy" size={72} className="relative" />
              </span>
            </motion.div>
            <Yazi className="text-[clamp(32px,5vw,60px)] leading-none">Yarışma Modu</Yazi>
          </div>
          <p className="mk-display max-w-[560px] text-[clamp(15px,1.7vw,20px)] leading-snug text-[#1b2559]/90">Arkadaşlarınla ya da sınıfınla bilgi yarışmasına katıl! Birlikte öğren, doğru cevapla, eğlen!</p>
        </div>
        <Cam className="hidden shrink-0 flex-col gap-1.5 p-4 xl:flex">
          {['Gerçek zamanlı yarışma', 'Çoktan seçmeli sorular', 'Puan ve sıralama sistemi', 'Takım veya bireysel oyun'].map((t) => (
            <span key={t} className="mk-display flex items-center gap-2 text-[16px] text-[#1b2559]">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-[#22c55e] text-[15px] font-black">✓</span> {t}
            </span>
          ))}
        </Cam>
      </div>

      {/* mod sekmeleri */}
      <div className="mt-3 grid grid-cols-2 gap-2 pb-2 sm:mt-4 sm:flex sm:flex-wrap">
        {MODLAR.map((x, sira) => {
          const aktif = x.id === mod
          return (
            <motion.button
              key={x.id}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                sfx('tap')
                setMod(x.id)
              }}
              aria-pressed={aktif}
              className={`flex min-w-0 items-center gap-1.5 rounded-[18px] border-2 px-2.5 py-1.5 text-left sm:shrink-0 sm:gap-2 sm:rounded-[22px] sm:px-4 sm:py-2 ${MODLAR.length % 2 === 1 && sira === MODLAR.length - 1 ? 'col-span-2 justify-center' : ''} ${aktif ? 'border-[#3a2a8c] text-white shadow-[0_8px_18px_rgba(91,63,214,0.35)]' : 'border-[#b9a8ee] text-[#1b2559]'}`}
              style={{ background: aktif ? 'linear-gradient(180deg,#7a61ea,#5236c9)' : 'linear-gradient(180deg,#ffffff,#f1ecfc)', boxShadow: aktif ? 'inset 0 2px 0 rgba(255,255,255,0.3), 0 5px 0 #33228a, 0 14px 22px rgba(91,63,214,0.35)' : 'inset 0 2px 0 #ffffff, 0 5px 0 #cdbff0, 0 12px 18px rgba(70,50,140,0.14)' }}
            >
              <span className="shrink-0 [zoom:0.8] sm:[zoom:1]"><Obj name={x.icon} size={36} shadow={false} /></span>
              <span className="flex min-w-0 flex-col leading-tight">
                <span className="mk-display truncate text-[clamp(14.5px,1.6vw,20px)]">{x.ad}</span>
                <span className="truncate text-[11.5px] font-extrabold opacity-75 sm:text-[12px]">{x.alt}</span>
              </span>
            </motion.button>
          )
        })}
      </div>

      {/* seçili mod paneli */}
      <AnimatePresence mode="wait">
        <motion.div key={mod} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
          {mod === 'turnuva' ? (
            <Turnuvalar git={git} />
          ) : (
            <Cam className="mt-1 flex flex-col items-center gap-2 p-3 sm:mt-3 sm:gap-4 sm:p-5 md:flex-row">
              <div className="shrink-0 [zoom:0.5] sm:[zoom:0.8] md:[zoom:1]">
                <Kim avatar={mod === 'sinif' ? 'robo' : mod === 'duello' ? 'kasif-gezgin' : mod === 'takim' ? 'kasif-bilim' : 'findik'} size={170} pose="wave" />
              </div>
              <div className="flex flex-1 flex-col items-center gap-3 md:items-start">
                <BolumBaslik>{m.ad}</BolumBaslik>
                <p className="mk-display max-w-[640px] text-center text-[clamp(16px,1.9vw,22px)] text-[#1b2559] md:text-left">{m.aciklama}</p>
                <div className="flex flex-wrap justify-center gap-3">
                  {mod === 'canli' && (
                    <>
                      <ParlakButon onClick={() => git({ t: 'olustur', mod: 'canli' })}>
                        <Obj name="sparkles" size={28} shadow={false} /> Yarışma Oluştur
                      </ParlakButon>
                      <ParlakButon renk="mor" onClick={() => git({ t: 'katil' })}>
                        <Obj name="key2" size={28} shadow={false} /> Koda Katıl
                      </ParlakButon>
                    </>
                  )}
                  {mod === 'takim' && (
                    <ParlakButon onClick={() => git({ t: 'olustur', mod: 'takim' })}>
                      <Obj name="friends" size={28} shadow={false} /> Takım Yarışı Kur
                    </ParlakButon>
                  )}
                  {mod === 'duello' && (
                    <ParlakButon onClick={() => git({ t: 'olustur', mod: 'duello' })}>
                      <Obj name="running" size={28} shadow={false} /> İkili Yarışı Başlat
                    </ParlakButon>
                  )}
                  {mod === 'sinif' && (
                    <>
                      <ParlakButon onClick={() => git({ t: 'kapi' })}>
                        <Obj name="teacher" size={28} shadow={false} /> Öğretmen: Yarışma Aç
                      </ParlakButon>
                      <ParlakButon renk="mor" onClick={() => git({ t: 'katil' })}>
                        <Obj name="key2" size={28} shadow={false} /> Öğrenci: Koda Katıl
                      </ParlakButon>
                    </>
                  )}
                </div>
                {mod === 'sinif' && <p className="max-w-[640px] text-center text-[13px] font-bold text-[#1b2559]/85 md:text-left">Sınıf modu okulun kendi ağında çalışır: öğretmen bilgisayarında “npm run sinif” açılır, öğrenciler aynı Wi-Fi’den katılır. Veriler okul dışına çıkmaz; sohbet yoktur.</p>}
              </div>
            </Cam>
          )}
        </motion.div>
      </AnimatePresence>

      {mod !== 'turnuva' && <HizliYaris git={git} />}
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
      const benimAvatar = avatarTemizle(st.avatar.preset ?? 'kasif-maceraci')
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
  return (
    <div className="mt-4">
      <BolumBaslik>
        <span className="inline-flex items-center gap-2">
          <Obj name="zap" size={24} shadow={false} /> Hızlı Yarış · karakterlere karşı hemen başla
        </span>
      </BolumBaslik>
      <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
        {kategorilerFor(sinif).map((k, i) => (
          <motion.button
            key={k.id}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ y: -5, scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => basla(k.id)}
            aria-label={`${k.ad} hızlı yarış`}
            className="relative flex flex-col items-center gap-2 overflow-hidden rounded-[24px] border-[3px] border-white p-4 text-[#1b2559]"
            style={{ background: `radial-gradient(90% 70% at 22% 0%, rgba(255,255,255,0.75) 0%, rgba(255,255,255,0) 60%), linear-gradient(180deg, color-mix(in oklab, ${k.renk} 34%, white) 0%, color-mix(in oklab, ${k.renk} 62%, white) 100%)`, borderColor: `color-mix(in oklab, ${k.renk} 85%, black)`, boxShadow: `inset 0 2px 0 rgba(255,255,255,0.7), 0 6px 0 color-mix(in oklab, ${k.renk} 78%, black), 0 20px 28px color-mix(in oklab, ${k.renk} 34%, transparent)` }}
          >
            <Obj name={k.icon} size={64} />
            <span className="mk-display text-[19px] leading-tight">{k.ad}</span>
            <span className="rounded-full bg-[#e6defb] px-3 py-0.5 text-[12px] font-black">8 soru · {sinif}. sınıf</span>
          </motion.button>
        ))}
      </div>
    </div>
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

  const benimAvatar = avatarTemizle(st.avatar.preset ?? 'kasif-maceraci')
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
    <div className="absolute inset-0 overflow-y-auto px-3 pb-6 pt-3 sm:px-5">
      <div className="mb-3 flex items-center gap-3">
        <motion.button whileTap={{ scale: 0.9 }} onClick={geri} aria-label="Geri" className="grid h-14 w-14 place-items-center rounded-full border-2 border-[#b9a8ee] bg-white text-[28px] font-black text-[#1b2559]">
          ←
        </motion.button>
        <Yazi className="text-[clamp(26px,3.6vw,44px)]">{baslik}</Yazi>
      </div>
      <Cam className="mx-auto flex max-w-[980px] flex-col gap-5 p-4 sm:p-6">
        <Alan baslik="Yarışma adı">
          <input
            value={ad}
            onChange={(e) => setAd(e.target.value.slice(0, 40))}
            placeholder={`${kategoriBilgi(kat).ad} Bilgi Yarışması`}
            aria-label="Yarışma adı"
            className="mk-display w-full max-w-[520px] rounded-2xl border-2 border-[#b9a8ee] bg-white/90 px-4 py-3 text-[20px] text-[#1b2559] outline-none focus:border-white"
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
              <Obj name={k.icon} size={28} shadow={false} /> {k.ad}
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
            <Obj name="rocket" size={30} shadow={false} /> {mod === 'sinif' ? 'Yarışmayı Aç' : 'Devam'}
          </ParlakButon>
        </div>
      </Cam>
    </div>
  )
}
function Alan({ baslik, children }: { baslik: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-[13px] font-black uppercase tracking-wider text-[#1b2559]/85">{baslik}</span>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  )
}

/* ================================================================ katıl */
function Katil({ kod: ilk, geri, git }: { kod?: string; geri: () => void; git: (s: Sayfa) => void }) {
  const st = useGame()
  const [kod, setKod] = useState(ilk ?? '')
  const ad = adTemizle(st.nickname)
  const avatar = avatarTemizle(st.avatar.preset ?? 'kasif-maceraci')
  const bas = (d: string) => {
    sfx('tap')
    setKod((k) => (d === '⌫' ? k.slice(0, -1) : k.length < 5 ? k + d : k))
  }
  return (
    <div className="absolute inset-0 overflow-y-auto px-3 pb-6 pt-3 sm:px-5">
      <div className="mb-3 flex items-center gap-3">
        <motion.button whileTap={{ scale: 0.9 }} onClick={geri} aria-label="Geri" className="grid h-14 w-14 place-items-center rounded-full border-2 border-[#b9a8ee] bg-white text-[28px] font-black text-[#1b2559]">
          ←
        </motion.button>
        <Yazi className="text-[clamp(26px,3.6vw,44px)]">Yarışmaya Katıl</Yazi>
      </div>
      <Cam className="mx-auto flex max-w-[760px] flex-col items-center gap-4 p-5 sm:flex-row sm:items-start">
        <div className="flex flex-col items-center gap-2">
          <Kim avatar={avatar} size={160} pose="wave" />
          <span className="mk-display rounded-full bg-[#e6defb] px-4 py-1 text-[18px] text-[#1b2559]">{ad}</span>
          <span className="max-w-[200px] text-center text-[12px] font-bold text-[#1b2559]/85">Diğer oyuncular yalnızca takma adını ve karakterini görür.</span>
        </div>
        <div className="flex flex-1 flex-col items-center gap-3">
          <span className="mk-display text-[18px] text-[#1b2559]/85">Oyun kodunu gir</span>
          <div className="flex gap-2" aria-live="polite" aria-label={`Girilen kod ${kod.split('').join(' ')}`}>
            {Array.from({ length: Math.max(4, kod.length) }).map((_, i) => (
              <span key={i} className="mk-title grid h-16 w-14 place-items-center rounded-2xl bg-[#e6defb] text-[38px] text-[#1b2559] shadow-inner">
                {kod[i] ?? ''}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9', '⌫', '0'].map((d) => (
              <motion.button key={d} whileTap={{ scale: 0.9 }} onClick={() => bas(d)} aria-label={d === '⌫' ? 'Sil' : d} className="mk-display grid h-14 w-[72px] place-items-center rounded-2xl bg-white/90 text-[28px] text-[#1b2559] shadow-[0_6px_16px_rgba(90,80,120,0.12)]">
                {d}
              </motion.button>
            ))}
            <ParlakButon renk="yesil" className="!min-h-[56px] !px-3" disabled={kod.length < 4} onClick={() => git({ t: 'oyun', mac: new OdaIstemci(kod, ad, avatar) })} ariaLabel="Katıl">
              ✓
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
      const benimAvatar = avatarTemizle(st.avatar.preset ?? 'kasif-maceraci')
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
    <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {kategorilerFor(sinif).map((k) => {
        const gecilen = st.turnuva[`${k.id}-${sinif}`] ?? 0
        return (
          <Cam key={k.id} className="flex flex-col gap-3 p-4" parlak={gecilen >= 3}>
            <div className="flex items-center gap-3">
              <span className="grid h-14 w-14 place-items-center rounded-2xl" style={{ background: k.renk }}>
                <Obj name={k.icon} size={40} shadow={false} />
              </span>
              <div className="flex-1">
                <Yazi className="text-[22px]">{k.ad}</Yazi>
                <div className="text-[13px] font-extrabold text-[#1b2559]/85">{gecilen >= 3 ? 'Şampiyon oldun!' : `${sinif}. sınıf turnuvası`}</div>
              </div>
              {gecilen >= 3 && <Obj name="trophy" size={44} />}
            </div>
            <div className="flex items-center gap-1">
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
                    className={`mk-display flex flex-1 flex-col items-center gap-0.5 rounded-2xl px-1 py-2 text-[13px] text-white ${i === gecilen && gecilen < 3 ? 'bg-[#ff9a2e] ring-2 ring-white' : bitti ? 'bg-[#22a845]/80' : 'bg-[#aab3c9]'}`}
                  >
                    <Obj name={bitti ? 'medal' : acik ? (i === 2 ? 'trophy' : 'target') : 'lock'} size={30} shadow={false} />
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
