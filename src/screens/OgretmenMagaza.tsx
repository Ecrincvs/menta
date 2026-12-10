/**
 * MENTABOOKS · MAĞAZAM — öğretmen panelindeki mağaza yönetimi:
 * paket seçme / yükseltme / iptal, mağaza profili, kitap ekleme-düzenleme-silme ve görüntülenme istatistikleri.
 * Sınırlar ve yetkiler sunucuda denetlenir (docs/bulut/mentabooks.sql); buradaki sayılar yalnızca bilgilendirir.
 */
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { Obj } from '../components/ui/Obj'
import { sfx } from '../audio/sfx'
import { useGame } from '../state/store'
import { abonelikAktif, DERSLER, dersAd, guvenliBaglanti, kalanHak, paketBul, paketOzellikleri, TURLER, turAd, type Kitap, type PaketKod, type Sinif } from '../kitaplar/tipler'
import { abonelikIptal, abonelikIste, benimMagazam, bulutVar, gorselAdresi, gorselSil, gorselYukle, gunlukIstatistik, kitapKaydet, kitapSil, magazaKaydet, type BenimMagazam, type KitapGirdi, type MagazaGirdi } from '../kitaplar/veri'
import { Durum, INK, KitapKapagi, MOR, SOFT, Yukleniyor } from '../kitaplar/parcalar'
import { MagazaRozeti } from './KitaplarSekmesi'

const Kutu = ({ baslik, ikon, children, sag }: { baslik: string; ikon: string; children: ReactNode; sag?: ReactNode }) => (
  <section className="rounded-[26px] border-2 border-[#dccff5] bg-white p-[clamp(12px,1.6vw,22px)] shadow-[0_10px_24px_rgba(70,50,140,0.10)]">
    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
      <h2 className="mk-display flex items-center gap-2 text-[clamp(18px,1.9vw,24px)]" style={{ color: INK }}>
        <Obj name={ikon} size={30} shadow={false} /> {baslik}
      </h2>
      {sag}
    </div>
    {children}
  </section>
)
const girdi = 'w-full rounded-[14px] border-2 border-[#dccff5] bg-[#faf8fe] px-3 py-2.5 text-[15px] font-bold outline-none focus:border-[#5b3fd6]'
const Alan = ({ ad, children, ipucu }: { ad: string; children: ReactNode; ipucu?: string }) => (
  <label className="flex min-w-0 flex-col gap-1">
    <span className="text-[13px] font-black" style={{ color: SOFT }}>{ad}</span>
    {children}
    {ipucu && <span className="text-[12px] font-bold" style={{ color: SOFT }}>{ipucu}</span>}
  </label>
)
const morDugme = 'mk-display min-h-[46px] rounded-full bg-[#5b3fd6] px-6 text-[16px] text-white shadow-[0_6px_14px_rgba(91,63,214,0.3)] transition active:scale-95 disabled:opacity-50'
const acikDugme = 'min-h-[42px] rounded-full border-2 border-[#b9a8ee] bg-white px-4 text-[14px] font-extrabold transition active:scale-95 disabled:opacity-50'
const Not = ({ m, iyi }: { m: string; iyi?: boolean }) => (m ? <p role="status" className={`rounded-[12px] px-3 py-2 text-[14px] font-bold ${iyi ? 'bg-[#e3f5d6] text-[#1f7a35]' : 'bg-[#fde8e7] text-[#b8302c]'}`}>{m}</p> : null)

const tarih = (t: string | null) => (t ? new Date(t).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }) : '')
const BOS_KITAP: KitapGirdi = { baslik: '', aciklama: '', tur: 'kitap', ders: 'matematik', sinif: 1, kapak: null, ornekler: [], satin_alma: '' }

export function OgretmenMagaza() {
  const takmaAd = useGame((s) => s.nickname)
  const [v, setV] = useState<BenimMagazam | null>(null)
  const [hata, setHata] = useState('')
  const yukle = useCallback(async () => {
    const r = await benimMagazam()
    if (r.ok) {
      setV(r.veri)
      setHata('')
    } else setHata(r.hata)
  }, [])
  useEffect(() => void yukle(), [yukle])

  if (!bulutVar) return <Durum ikon="store" baslik="Mağaza için hesap sunucusu gerekli">Mağaza açmak ve kitap yüklemek için hesap sunucusunun bağlanması gerekiyor. Bağlandığında bu sayfadan mağazanı açabilirsin.</Durum>
  if (hata && !v) return <Durum ikon="store" baslik="Mağaza bilgileri yüklenemedi">{hata}</Durum>
  if (!v) return <Yukleniyor />

  const aktif = abonelikAktif(v.abonelik)
  const paket = paketBul(v.abonelik?.paket, v.paketler)
  const hak = kalanHak(v.abonelik, v.kitaplar.length, v.paketler)
  return (
    <div className="flex flex-col gap-[clamp(14px,1.8vw,22px)]" style={{ color: INK }}>
      <Abonelik v={v} aktif={aktif} yenile={yukle} />
      <Profil v={v} takmaAd={takmaAd} aktif={aktif} yenile={yukle} />
      {v.magaza && <Kitaplarim v={v} aktif={aktif} hak={hak} istatistik={paket?.istatistik ?? 'yok'} yenile={yukle} />}
    </div>
  )
}

/* ------------------------------------------------------------------ abonelik */
function Abonelik({ v, aktif, yenile }: { v: BenimMagazam; aktif: boolean; yenile: () => Promise<void> }) {
  const [mesgul, setMesgul] = useState(false)
  const [not, setNot] = useState<{ m: string; iyi?: boolean }>({ m: '' })
  const [iptalSor, setIptalSor] = useState(false)
  const a = v.abonelik
  const simdiki = paketBul(a?.paket, v.paketler)
  const sec = async (kod: PaketKod) => {
    if (mesgul) return
    sfx('tap')
    setMesgul(true)
    const r = await abonelikIste(kod)
    setMesgul(false)
    if (!r.ok) return setNot({ m: r.hata })
    setNot({ m: 'İsteğin alındı. Ödeme altyapısı bağlanana kadar aboneliği MentaDers yönetimi ödemeni aldıktan sonra etkinleştirir.', iyi: true })
    await yenile()
  }
  const iptal = async () => {
    setMesgul(true)
    const r = await abonelikIptal()
    setMesgul(false)
    setIptalSor(false)
    if (!r.ok) return setNot({ m: r.hata })
    setNot({ m: 'Aboneliğin iptal edildi. Mağazan pasif; kitapların silinmedi. Yeniden abone olunca mağazan tekrar açılır.', iyi: true })
    await yenile()
  }
  const durum = !a ? 'Aboneliğin yok' : aktif ? `Aktif · ${simdiki?.ad ?? a.paket}` : a.durum === 'bekliyor' ? `Onay bekliyor · ${simdiki?.ad ?? a.paket}` : a.durum === 'iptal' ? 'İptal edildi · mağaza pasif' : 'Süresi doldu · mağaza pasif'
  return (
    <Kutu
      baslik="Üyelik Paketim"
      ikon="crown"
      sag={<span className={`rounded-full px-3 py-1 text-[13px] font-extrabold ${aktif ? 'bg-[#e3f5d6] text-[#1f7a35]' : 'bg-[#fff0c4] text-[#8a5a00]'}`}>{durum}</span>}
    >
      <p className="mb-3 text-[14px] font-bold leading-snug" style={{ color: SOFT }}>
        {aktif
          ? `Mağazan açık.${a?.bitis ? ` Dönem sonu: ${tarih(a.bitis)}.` : ''}${a?.istenen ? ` Paket değişikliği isteğin (${paketBul(a.istenen, v.paketler)?.ad}) onay bekliyor.` : ''}`
          : 'Mağazanın öğrencilere görünmesi ve kitap ekleyebilmen için bir paket seçmelisin. Ücretsiz paket yoktur.'}
      </p>
      <div className="grid gap-3 md:grid-cols-3">
        {v.paketler.map((p) => {
          const benim = a?.paket === p.kod && (aktif || a.durum === 'bekliyor')
          const istenen = a?.istenen === p.kod
          return (
            <div key={p.kod} className={`flex flex-col gap-2 rounded-[20px] border-[3px] p-3 ${benim ? 'border-[#5b3fd6] bg-[#f3edff]' : 'border-[#eee8fb] bg-[#faf8fe]'}`}>
              <div className="flex items-baseline justify-between gap-2">
                <span className="mk-display text-[20px]">{p.ad}</span>
                <span className="mk-display text-[18px]" style={{ color: MOR }}>
                  {p.aylik_tl} TL<span className="text-[12px] font-bold" style={{ color: SOFT }}>/ay</span>
                </span>
              </div>
              <ul className="flex flex-1 flex-col gap-1 text-[13.5px] font-bold" style={{ color: '#3b4468' }}>
                {paketOzellikleri(p).map((o) => (
                  <li key={o} className="flex gap-1.5">
                    <span className="text-[#22a845]">✓</span> {o}
                  </li>
                ))}
              </ul>
              {benim ? (
                <span className="rounded-full bg-white px-3 py-2 text-center text-[13.5px] font-extrabold" style={{ color: MOR }}>
                  {aktif ? 'Şu anki paketin' : 'Onay bekliyor'}
                </span>
              ) : istenen ? (
                <span className="rounded-full bg-white px-3 py-2 text-center text-[13.5px] font-extrabold" style={{ color: SOFT }}>Geçiş isteği gönderildi</span>
              ) : (
                <button disabled={mesgul} onClick={() => void sec(p.kod)} className={acikDugme}>
                  {!a || !aktif ? 'Bu paketi seç' : p.aylik_tl > (simdiki?.aylik_tl ?? 0) ? 'Yükselt' : 'Bu pakete geç'}
                </button>
              )}
            </div>
          )
        })}
      </div>
      <div className="mt-3 flex flex-col gap-2">
        <Not m={not.m} iyi={not.iyi} />
        {a && a.durum !== 'iptal' && (
          iptalSor ? (
            <div className="flex flex-wrap items-center gap-2 rounded-[14px] bg-[#fde8e7] px-3 py-2" role="alertdialog" aria-label="Aboneliği iptal et">
              <span className="min-w-0 flex-1 basis-[220px] text-[13.5px] font-bold text-[#8f2420]">Abonelik iptal edilirse mağazan öğrencilere görünmez. Kitapların silinmez. Emin misin?</span>
              <button disabled={mesgul} onClick={() => void iptal()} className="min-h-[40px] rounded-full bg-[#d9443f] px-4 text-[14px] font-extrabold text-white">Evet, iptal et</button>
              <button onClick={() => setIptalSor(false)} className={acikDugme}>Vazgeç</button>
            </div>
          ) : (
            <button onClick={() => { sfx('tap'); setIptalSor(true) }} className="self-start text-[13.5px] font-extrabold text-[#b8302c] underline">
              Aboneliği iptal et
            </button>
          )
        )}
      </div>
    </Kutu>
  )
}

/* ------------------------------------------------------------------ mağaza profili */
function GorselSec({ etiket, yol, yuvarlak, onDegis, tur }: { etiket: string; yol: string | null; yuvarlak?: boolean; onDegis: (yol: string | null) => void; tur: 'kapak' | 'profil' }) {
  const ref = useRef<HTMLInputElement>(null)
  const [mesgul, setMesgul] = useState(false)
  const [hata, setHata] = useState('')
  const adres = gorselAdresi(yol)
  return (
    <div className="flex flex-col items-start gap-1.5">
      <span className="text-[13px] font-black" style={{ color: SOFT }}>{etiket}</span>
      <div className="flex items-center gap-3">
        <span className={`grid shrink-0 place-items-center overflow-hidden border-2 border-dashed border-[#b9a8ee] bg-[#f8f5fe] ${yuvarlak ? 'h-[84px] w-[84px] rounded-full' : 'h-[112px] w-[84px] rounded-[12px]'}`}>
          {adres ? <img src={adres} alt="" className="h-full w-full object-cover" /> : <Obj name="camera" size={34} shadow={false} />}
        </span>
        <div className="flex flex-col gap-1.5">
          <button type="button" disabled={mesgul} onClick={() => ref.current?.click()} className={acikDugme}>
            {mesgul ? 'Yükleniyor…' : yol ? 'Değiştir' : 'Görsel seç'}
          </button>
          {yol && (
            <button type="button" onClick={() => onDegis(null)} className="text-[13px] font-extrabold text-[#b8302c] underline">
              Kaldır
            </button>
          )}
        </div>
      </div>
      <span className="text-[12px] font-bold" style={{ color: SOFT }}>JPG, PNG ya da WEBP · en çok 2 MB</span>
      {hata && <span role="alert" className="text-[13px] font-bold text-[#b8302c]">{hata}</span>}
      <input
        ref={ref}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0]
          e.target.value = ''
          if (!f) return
          setMesgul(true)
          setHata('')
          void gorselYukle(f, tur).then((r) => {
            setMesgul(false)
            if (r.ok) onDegis(r.veri)
            else setHata(r.hata)
          })
        }}
      />
    </div>
  )
}

function Profil({ v, takmaAd, aktif, yenile }: { v: BenimMagazam; takmaAd: string; aktif: boolean; yenile: () => Promise<void> }) {
  const go = useGame((s) => s.go)
  const m = v.magaza
  const [f, setF] = useState<MagazaGirdi>(() => ({ ad: m?.ad ?? (takmaAd ? `${takmaAd} Öğretmen` : ''), biyografi: m?.biyografi ?? '', uzmanlik: m?.uzmanlik ?? '', foto: m?.foto ?? null, sosyal: m?.sosyal ?? {} }))
  const [mesgul, setMesgul] = useState(false)
  const [not, setNot] = useState<{ m: string; iyi?: boolean }>({ m: '' })
  const kaydet = async () => {
    if (f.ad.trim().length < 3) return setNot({ m: 'Mağaza adı en az 3 harf olmalı.' })
    for (const [k, u] of Object.entries(f.sosyal)) if (u && u.trim() && !guvenliBaglanti(u)) return setNot({ m: `${k} bağlantısı https:// ile başlamalı.` })
    setMesgul(true)
    const r = await magazaKaydet(f, m?.id)
    setMesgul(false)
    if (!r.ok) return setNot({ m: r.hata })
    sfx('correct')
    setNot({ m: m ? 'Mağaza bilgilerin kaydedildi.' : 'Mağazan açıldı! Şimdi bir paket seçip kitap ekleyebilirsin.', iyi: true })
    await yenile()
  }
  return (
    <Kutu
      baslik={m ? 'Mağaza Profilim' : 'Mağazamı Aç'}
      ikon="store"
      sag={
        m && (
          <span className="flex items-center gap-2">
            <span className={`rounded-full px-3 py-1 text-[13px] font-extrabold ${m.askida ? 'bg-[#fde8e7] text-[#b8302c]' : aktif ? 'bg-[#e3f5d6] text-[#1f7a35]' : 'bg-[#eef0f6] text-[#5b6486]'}`}>
              {m.askida ? 'Yönetim tarafından askıya alındı' : aktif ? 'Yayında' : 'Pasif (abonelik yok)'}
            </span>
            {aktif && !m.askida && (
              <button onClick={() => { sfx('tap'); go({ name: 'magaza', id: m.id }) }} className={acikDugme}>
                Mağazamı gör
              </button>
            )}
          </span>
        )
      }
    >
      <div className="grid gap-3 md:grid-cols-[auto_1fr]">
        <div className="flex flex-col items-start gap-2">
          <GorselSec etiket="Profil fotoğrafı" yol={f.foto} yuvarlak tur="profil" onDegis={(yol) => { if (f.foto && f.foto !== m?.foto) void gorselSil(f.foto); setF({ ...f, foto: yol }) }} />
          {!f.foto && <MagazaRozeti magaza={{ ad: f.ad || 'M', foto: null }} size={48} />}
        </div>
        <div className="grid min-w-0 gap-3 sm:grid-cols-2">
          <Alan ad="Mağaza adı">
            <input value={f.ad} maxLength={40} onChange={(e) => setF({ ...f, ad: e.target.value })} className={girdi} placeholder="Örn. Ayşe Öğretmen" />
          </Alan>
          <Alan ad="Uzmanlık alanı">
            <input value={f.uzmanlik} maxLength={80} onChange={(e) => setF({ ...f, uzmanlik: e.target.value })} className={girdi} placeholder="Örn. Sınıf öğretmeni · 12 yıl" />
          </Alan>
          <div className="sm:col-span-2">
            <Alan ad="Biyografi" ipucu={`${f.biyografi.length} / 600`}>
              <textarea value={f.biyografi} maxLength={600} rows={3} onChange={(e) => setF({ ...f, biyografi: e.target.value })} className={girdi} placeholder="Kendini ve kitaplarını kısaca tanıt." />
            </Alan>
          </div>
          {(['instagram', 'youtube', 'web'] as const).map((k) => (
            <Alan key={k} ad={k === 'web' ? 'Web sitesi' : k === 'youtube' ? 'YouTube' : 'Instagram'}>
              <input value={f.sosyal[k] ?? ''} maxLength={200} inputMode="url" onChange={(e) => setF({ ...f, sosyal: { ...f.sosyal, [k]: e.target.value } })} className={girdi} placeholder="https://…" />
            </Alan>
          ))}
        </div>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button disabled={mesgul} onClick={() => void kaydet()} className={morDugme}>
          {mesgul ? 'Kaydediliyor…' : m ? 'Kaydet' : 'Mağazamı Aç'}
        </button>
        <Not m={not.m} iyi={not.iyi} />
      </div>
    </Kutu>
  )
}

/* ------------------------------------------------------------------ kitaplar */
const ONAY: Record<Kitap['onay'], [string, string]> = { bekliyor: ['Onay bekliyor', 'bg-[#fff0c4] text-[#8a5a00]'], onayli: ['Yayında', 'bg-[#e3f5d6] text-[#1f7a35]'], red: ['Reddedildi', 'bg-[#fde8e7] text-[#b8302c]'] }

function Kitaplarim({ v, aktif, hak, istatistik, yenile }: { v: BenimMagazam; aktif: boolean; hak: number | null; istatistik: 'yok' | 'temel' | 'gelismis'; yenile: () => Promise<void> }) {
  const go = useGame((s) => s.go)
  const [form, setForm] = useState<{ id?: string; g: KitapGirdi } | null>(null)
  const [silinecek, setSilinecek] = useState<Kitap | null>(null)
  const [not, setNot] = useState<{ m: string; iyi?: boolean }>({ m: '' })
  const [gunluk, setGunluk] = useState<{ kitap: string; gun: string; sayi: number }[]>([])
  const idler = v.kitaplar.map((k) => k.id).join(',')
  useEffect(() => {
    if (istatistik !== 'gelismis' || !idler) return
    void gunlukIstatistik(idler.split(',')).then((r) => r.ok && setGunluk(r.veri))
  }, [istatistik, idler])
  const sil = async (k: Kitap) => {
    const r = await kitapSil(k)
    setSilinecek(null)
    setNot(r.ok ? { m: `“${k.baslik}” silindi.`, iyi: true } : { m: r.hata })
    await yenile()
  }
  const ekleyebilir = aktif && (hak === null || hak > 0)
  return (
    <Kutu
      baslik={`Kitaplarım (${v.kitaplar.length})`}
      ikon="books"
      sag={
        <span className="rounded-full bg-[#ece6fb] px-3 py-1 text-[13px] font-extrabold text-[#3a2a8c]">
          {!aktif ? 'Kitap eklemek için aktif abonelik gerekir' : hak === null ? 'Sınırsız yükleme hakkı' : `Kalan yükleme hakkı: ${hak}`}
        </span>
      }
    >
      <div className="flex flex-col gap-3">
        <Not m={not.m} iyi={not.iyi} />
        {form ? (
          <KitapFormu
            magazaId={v.magaza!.id}
            ilk={form}
            kapat={() => setForm(null)}
            bitti={async (m) => {
              setForm(null)
              setNot({ m, iyi: true })
              await yenile()
            }}
          />
        ) : (
          <button
            disabled={!ekleyebilir}
            onClick={() => {
              sfx('tap')
              setNot({ m: '' })
              setForm({ g: BOS_KITAP })
            }}
            className={`${morDugme} self-start`}
          >
            + Kitap Ekle
          </button>
        )}
        {aktif && hak === 0 && !form && <p className="text-[13.5px] font-bold" style={{ color: SOFT }}>Paketindeki kitap hakkın doldu. Daha çok kitap için yukarıdan paketini yükselt ya da bir kitabı sil.</p>}
        {v.kitaplar.length === 0 && !form && <Durum baslik="Henüz kitap eklemedin">İlk kitabını eklediğinde yönetim onayından sonra öğrencilere görünür.</Durum>}
        <ul className="flex flex-col gap-2.5">
          {v.kitaplar.map((k) => {
            const son30 = gunluk.filter((g) => g.kitap === k.id)
            const enCok = Math.max(1, ...son30.map((g) => g.sayi))
            return (
              <li key={k.id} className="flex flex-col gap-2 rounded-[18px] border-2 border-[#eee8fb] bg-[#faf8fe] p-2.5">
                <div className="flex min-w-0 items-center gap-3">
                  <KitapKapagi kitap={k} className="w-[58px]" />
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="mk-display text-[17px] leading-tight [overflow-wrap:anywhere]">{k.baslik}</span>
                    <span className="text-[12.5px] font-bold" style={{ color: SOFT }}>
                      {turAd(k.tur)} · {dersAd(k.ders)} · {k.sinif}. sınıf
                    </span>
                    <span className="flex flex-wrap items-center gap-1.5">
                      <span className={`rounded-full px-2.5 py-0.5 text-[12px] font-extrabold ${ONAY[k.onay][1]}`}>{ONAY[k.onay][0]}</span>
                      {k.sponsorlu && <span className="rounded-full bg-[#fff0c4] px-2.5 py-0.5 text-[12px] font-extrabold text-[#8a5a00]">Sponsorlu</span>}
                      {k.one_cikan && <span className="rounded-full bg-[#ece6fb] px-2.5 py-0.5 text-[12px] font-extrabold text-[#3a2a8c]">Öne çıkan</span>}
                      {istatistik !== 'yok' && <span className="text-[12.5px] font-extrabold" style={{ color: MOR }}>{k.goruntulenme.toLocaleString('tr-TR')} görüntülenme</span>}
                    </span>
                    {k.onay === 'red' && k.red_nedeni && <span className="text-[12.5px] font-bold text-[#b8302c]">Neden: {k.red_nedeni}</span>}
                  </div>
                  <div className="flex shrink-0 flex-col gap-1.5 sm:flex-row">
                    {k.onay === 'onayli' && (
                      <button onClick={() => { sfx('tap'); go({ name: 'kitap', id: k.id }) }} className={acikDugme}>
                        Gör
                      </button>
                    )}
                    <button onClick={() => { sfx('tap'); setNot({ m: '' }); setForm({ id: k.id, g: { baslik: k.baslik, aciklama: k.aciklama, tur: k.tur, ders: k.ders, sinif: k.sinif, kapak: k.kapak, ornekler: k.ornekler, satin_alma: k.satin_alma } }) }} className={acikDugme}>
                      Düzenle
                    </button>
                    <button onClick={() => { sfx('tap'); setSilinecek(k) }} className="min-h-[42px] rounded-full border-2 border-[#f1b7b4] bg-white px-4 text-[14px] font-extrabold text-[#b8302c]">
                      Sil
                    </button>
                  </div>
                </div>
                {silinecek?.id === k.id && (
                  <div className="flex flex-wrap items-center gap-2 rounded-[14px] bg-[#fde8e7] px-3 py-2" role="alertdialog" aria-label="Kitabı sil">
                    <span className="min-w-0 flex-1 basis-[200px] text-[13.5px] font-bold text-[#8f2420]">“{k.baslik}” kalıcı olarak silinsin mi?</span>
                    <button onClick={() => void sil(k)} className="min-h-[40px] rounded-full bg-[#d9443f] px-4 text-[14px] font-extrabold text-white">Evet, sil</button>
                    <button onClick={() => setSilinecek(null)} className={acikDugme}>Vazgeç</button>
                  </div>
                )}
                {istatistik === 'gelismis' && son30.length > 0 && (
                  <div aria-label={`Son 30 günde günlük görüntülenme: toplam ${son30.reduce((a, g) => a + g.sayi, 0)}`}>
                    <span className="text-[12px] font-black" style={{ color: SOFT }}>Son 30 gün · toplam {son30.reduce((a, g) => a + g.sayi, 0)}</span>
                    <div className="mt-1 flex h-[44px] items-end gap-[3px]">
                      {son30.map((g) => (
                        <span key={g.gun} title={`${new Date(g.gun).toLocaleDateString('tr-TR')}: ${g.sayi}`} className="min-w-[5px] flex-1 rounded-t-[3px] bg-[#9a78ee]" style={{ height: `${Math.max(8, (g.sayi / enCok) * 100)}%` }} />
                      ))}
                    </div>
                  </div>
                )}
              </li>
            )
          })}
        </ul>
        {istatistik === 'yok' && v.kitaplar.length > 0 && <p className="text-[13px] font-bold" style={{ color: SOFT }}>Görüntülenme istatistikleri Standart ve Pro paketlerde gösterilir.</p>}
      </div>
    </Kutu>
  )
}

function KitapFormu({ magazaId, ilk, kapat, bitti }: { magazaId: string; ilk: { id?: string; g: KitapGirdi }; kapat: () => void; bitti: (mesaj: string) => Promise<void> }) {
  const [g, setG] = useState<KitapGirdi>(ilk.g)
  const [mesgul, setMesgul] = useState(false)
  const [hata, setHata] = useState('')
  const ornekRef = useRef<HTMLInputElement>(null)
  // bu formda yüklenip kaydedilmeyen görseller vazgeçince depodan silinir
  const yeniYuklenen = useRef<string[]>([])
  const vazgec = () => {
    for (const y of yeniYuklenen.current) void gorselSil(y)
    kapat()
  }
  const kaydet = async () => {
    if (g.baslik.trim().length < 3) return setHata('Kitap adı en az 3 harf olmalı.')
    if (!guvenliBaglanti(g.satin_alma)) return setHata('Satın alma bağlantısı https:// ile başlamalı.')
    setMesgul(true)
    setHata('')
    const r = await kitapKaydet(magazaId, g, ilk.id)
    setMesgul(false)
    if (!r.ok) return setHata(r.hata)
    sfx('correct')
    yeniYuklenen.current = []
    await bitti(ilk.id ? 'Kitap güncellendi. İçerik değiştiyse yeniden onaya gönderildi.' : 'Kitap eklendi ve onaya gönderildi. Onaylanınca öğrencilere görünür.')
  }
  return (
    <div className="flex flex-col gap-3 rounded-[20px] border-2 border-[#b9a8ee] bg-[#f8f5fe] p-3" role="form" aria-label={ilk.id ? 'Kitabı düzenle' : 'Kitap ekle'}>
      <h3 className="mk-display text-[19px]">{ilk.id ? 'Kitabı düzenle' : 'Yeni kitap'}</h3>
      <div className="grid gap-3 md:grid-cols-[auto_1fr]">
        <GorselSec etiket="Kapak" yol={g.kapak} tur="kapak" onDegis={(yol) => { if (yol) yeniYuklenen.current.push(yol); setG({ ...g, kapak: yol }) }} />
        <div className="grid min-w-0 gap-3 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Alan ad="Kitap adı">
              <input value={g.baslik} maxLength={80} onChange={(e) => setG({ ...g, baslik: e.target.value })} className={girdi} placeholder="Örn. Matematik Soru Bankası" />
            </Alan>
          </div>
          <Alan ad="Kategori">
            <select value={g.tur} onChange={(e) => setG({ ...g, tur: e.target.value as KitapGirdi['tur'] })} className={girdi}>
              {TURLER.map((t) => (
                <option key={t.id} value={t.id}>{t.ad}</option>
              ))}
            </select>
          </Alan>
          <Alan ad="Ders">
            <select value={g.ders} onChange={(e) => setG({ ...g, ders: e.target.value as KitapGirdi['ders'] })} className={girdi}>
              {DERSLER.map((d) => (
                <option key={d.id} value={d.id}>{d.ad}</option>
              ))}
            </select>
          </Alan>
          <Alan ad="Sınıf seviyesi">
            <select value={g.sinif} onChange={(e) => setG({ ...g, sinif: Number(e.target.value) as Sinif })} className={girdi}>
              {[1, 2, 3, 4].map((s) => (
                <option key={s} value={s}>{s}. Sınıf</option>
              ))}
            </select>
          </Alan>
          <Alan ad="Satın alma bağlantısı" ipucu="Kitabın satıldığı sayfa (https://…)">
            <input value={g.satin_alma} maxLength={300} inputMode="url" onChange={(e) => setG({ ...g, satin_alma: e.target.value })} className={girdi} placeholder="https://…" />
          </Alan>
          <div className="sm:col-span-2">
            <Alan ad="Açıklama" ipucu={`${g.aciklama.length} / 1500`}>
              <textarea value={g.aciklama} maxLength={1500} rows={4} onChange={(e) => setG({ ...g, aciklama: e.target.value })} className={girdi} placeholder="Kitapta neler var, kimler için uygun?" />
            </Alan>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <span className="text-[13px] font-black" style={{ color: SOFT }}>Örnek sayfalar ({g.ornekler.length} / 6)</span>
        <div className="flex flex-wrap items-center gap-2">
          {g.ornekler.map((y) => (
            <span key={y} className="relative">
              <img src={gorselAdresi(y) ?? ''} alt="Örnek sayfa" className="h-[92px] w-[70px] rounded-[8px] border-2 border-[#dccff5] object-cover" />
              <button type="button" aria-label="Örnek sayfayı kaldır" onClick={() => setG({ ...g, ornekler: g.ornekler.filter((x) => x !== y) })} className="absolute -right-2 -top-2 grid h-7 w-7 place-items-center rounded-full bg-[#d9443f] text-[15px] font-black text-white">
                ×
              </button>
            </span>
          ))}
          {g.ornekler.length < 6 && (
            <button type="button" disabled={mesgul} onClick={() => ornekRef.current?.click()} className={acikDugme}>
              + Sayfa ekle
            </button>
          )}
          <input
            ref={ornekRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0]
              e.target.value = ''
              if (!f) return
              setMesgul(true)
              setHata('')
              void gorselYukle(f, 'ornek').then((r) => {
                setMesgul(false)
                if (r.ok) {
                  yeniYuklenen.current.push(r.veri)
                  setG((x) => ({ ...x, ornekler: [...x.ornekler, r.veri].slice(0, 6) }))
                } else setHata(r.hata)
              })
            }}
          />
        </div>
      </div>
      <Not m={hata} />
      <div className="flex flex-wrap gap-2">
        <button disabled={mesgul} onClick={() => void kaydet()} className={morDugme}>
          {mesgul ? 'Bekle…' : ilk.id ? 'Kaydet' : 'Onaya Gönder'}
        </button>
        <button onClick={vazgec} className={acikDugme}>Vazgeç</button>
      </div>
    </div>
  )
}
