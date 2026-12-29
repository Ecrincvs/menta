/**
 * ÖĞRETMEN PANELİ (ana sayfa, yalnızca rol = öğretmen) — öğrenci listesi ve durumları + ödevlendirme.
 * Görevler, oyunlar ve öğrenme yolculuğu öğretmende gösterilmez.
 * Sunucu yoktur: öğrencinin durumu, öğrencinin kendi cihazından gönderdiği İLERLEME RAPORU ile gelir
 * (bağlantı ya da dosya). Rapor gelmeyen öğrenci "rapor bekleniyor" olarak görünür.
 */
import { AnimatePresence, motion } from 'framer-motion'
import { useRef, useState, type ReactNode } from 'react'
import { useGame } from '../state/store'
import { Obj } from '../components/ui/Obj'
import { raporCoz, type Rapor } from '../odev/rapor'
import { gecTeslim, kalanGun } from '../odev/odev'
import { odevDokumu, sonucTablosu } from '../odev/tablo'
import { OdevPaneli } from './OdevPaneli'
import { Siniflarim } from './Siniflarim'
import { sfx } from '../audio/sfx'
import { bulutVar } from '../bulut/ayar'

const INK = '#1b2559'
const SOFT = '#5b6486'
const MOR = '#5b3fd6'
const anahtar = (ad: string) => ad.toLocaleLowerCase('tr').trim()
const cip = (secili: boolean) => `min-h-[38px] rounded-full border-2 px-3 text-[13.5px] font-extrabold transition active:scale-95 ${secili ? 'border-[#5b3fd6] bg-[#5b3fd6] text-white' : 'border-[#b9a8ee] bg-white'}`
const gunOnce = (t: string) => {
  const g = Math.floor((Date.now() - new Date(t).getTime()) / 86400000)
  return g <= 0 ? 'bugün' : g === 1 ? 'dün' : `${g} gün önce`
}

export function Kutu({ baslik, ikon, sag, children }: { baslik: string; ikon: string; sag?: ReactNode; children: ReactNode }) {
  return (
    <section className="flex h-full flex-col rounded-[28px] border-2 border-[#dccff5] bg-white p-[clamp(12px,1.4vw,22px)] shadow-[0_10px_26px_rgba(70,50,140,0.14)]" style={{ color: INK }}>
      <h2 className="mk-display mb-3 flex items-center gap-2.5 text-[clamp(18px,1.75vw,25px)] leading-none">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[12px] bg-[#ddd2fa]">
          <Obj name={ikon} size={24} shadow={false} />
        </span>
        <span className="flex-1">{baslik}</span>
        {sag}
      </h2>
      {children}
    </section>
  )
}
const Ozet = ({ ikon, deger, ad }: { ikon: string; deger: string | number; ad: string }) => (
  <div className="flex items-center gap-3 rounded-[22px] border-2 border-[#dccff5] bg-white px-[clamp(10px,1.4vw,18px)] py-[clamp(8px,1vw,14px)] shadow-[0_8px_18px_rgba(70,50,140,0.10)]" style={{ color: INK }}>
    <Obj name={ikon} size={'clamp(30px,3.4vw,44px)'} shadow={false} />
    <span className="flex min-w-0 flex-col leading-tight">
      <span className="mk-display text-[clamp(20px,2.4vw,30px)] leading-none">{deger}</span>
      <span className="truncate text-[clamp(12px,1.1vw,14px)] font-bold" style={{ color: SOFT }}>{ad}</span>
    </span>
  </div>
)
const dugme = 'min-h-[40px] rounded-full border-2 border-[#b9a8ee] bg-white px-3.5 text-[13.5px] font-extrabold transition active:scale-95 disabled:opacity-40'

export function OgretmenAna() {
  const { ogrenciListesi, raporlar, odevler, nickname, gruplar } = useGame()
  const [sinif, setSinif] = useState({ ogrenci: 0, yildiz: 0, odev: 0 })
  /** elle tutulan eski liste, yalnız kullanan öğretmende görünür: “Yeni grup” kutusu sınıf açma sanılıyordu */
  const eskiListe = !bulutVar || ogrenciListesi.length > 0 || gruplar.length > 0
  /** Sınıflarım tek başınaysa bütün genişliği kullanır */
  const yan = eskiListe || odevler.some((o) => o.ogretmen === nickname)
  const gelen = ogrenciListesi.filter((a) => raporlar[anahtar(a)]).length
  return (
    <>
      {(!bulutVar || eskiListe) && <div className="grid grid-cols-2 gap-[clamp(10px,1.4vw,18px)] md:grid-cols-4">
        <Ozet ikon="friends" deger={ogrenciListesi.length + sinif.ogrenci} ad="Öğrenci" />
        <Ozet ikon="memo" deger={odevler.filter((o) => o.ogretmen === nickname).length + sinif.odev} ad="Verilen ödev" />
        <Ozet ikon="target" deger={`${gelen + sinif.ogrenci} / ${ogrenciListesi.length + sinif.ogrenci}`} ad="Raporu gelen" />
        <Ozet ikon="star" deger={ogrenciListesi.reduce((a, x) => a + (raporlar[anahtar(x)]?.yildiz ?? 0), sinif.yildiz)} ad="Sınıfın yıldızı" />
      </div>}
      <div className={`grid flex-1 items-start gap-[clamp(12px,1.6vw,20px)] ${yan ? 'pc:grid-cols-[1.25fr_1fr]' : ''}`}>
        <div className={yan ? 'pc:col-span-2' : ''}><Siniflarim sayac={setSinif} /></div>
        {eskiListe && <Ogrencilerim />}
        <OdevPaneli />
        <OdevDokumu />
      </div>
    </>
  )
}

function Ogrencilerim() {
  const { ogrenciListesi, ogrenciListesiYaz, raporlar, raporEkle, raporSil, odevler, nickname, gruplar, gruplarYaz } = useGame()
  const [grup, setGrup] = useState<string | null>(null)
  const [yeniGrup, setYeniGrup] = useState('')
  const [yeni, setYeni] = useState('')
  const [acik, setAcik] = useState<string | null>(null)
  const [not, setNot] = useState('')
  const [nasil, setNasil] = useState(false)
  const dosya = useRef<HTMLInputElement>(null)
  const benimOdevler = odevler.filter((o) => o.ogretmen === nickname)

  const ekle = () => {
    const a = yeni.trim().slice(0, 24)
    if (!a) return
    if (ogrenciListesi.some((x) => anahtar(x) === anahtar(a))) return setNot(`“${a}” zaten listede.`)
    ogrenciListesiYaz([...ogrenciListesi, a])
    setYeni('')
    setNot(`“${a}” eklendi.`)
    sfx('pop')
  }
  const grupKur = () => {
    const a = yeniGrup.trim().slice(0, 16)
    if (!a) return
    if (gruplar.some((g) => anahtar(g.ad) === anahtar(a))) return setNot(`“${a}” grubu zaten var.`)
    if (gruplar.length >= 12) return setNot('En çok 12 grup kurabilirsin.')
    gruplarYaz([...gruplar, { ad: a, uyeler: [] }])
    setYeniGrup('')
    setGrup(a)
    setNot(`“${a}” grubu kuruldu. Öğrencinin satırını açıp grubuna dokunarak ekle.`)
    sfx('pop')
  }
  const uyeDegistir = (g: string, ad: string) => gruplarYaz(gruplar.map((x) => (x.ad !== g ? x : { ...x, uyeler: x.uyeler.includes(ad) ? x.uyeler.filter((u) => u !== ad) : [...x.uyeler, ad] })))
  const tabloIndir = () => {
    // BOM: Excel Türkçe harfleri doğru göstersin
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob(['\uFEFF' + sonucTablosu(sirali, raporlar, benimOdevler, gruplar)], { type: 'text/csv;charset=utf-8' }))
    a.download = `mentaders-sonuclar${grup ? `-${grup.replace(/[^\p{L}\p{N}]+/gu, '-')}` : ''}-${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 2000)
    setNot('Sonuç tablosu indirildi; Excel ile açabilirsin.')
  }
  const raporAc = async (f: File | undefined) => {
    if (!f) return
    const r = raporCoz(await f.text())
    if (!r) return setNot('Bu dosya bir MentaDers ilerleme raporu değil.')
    raporEkle(r)
    sfx('correct')
    setNot(`${r.ad} adlı öğrencinin raporu alındı.`)
  }
  // rapor tarihi yeni olan üstte, raporu olmayanlar altta
  const grupUye = grup ? (gruplar.find((g) => g.ad === grup)?.uyeler ?? []) : null
  const sirali = ogrenciListesi.filter((a) => !grupUye || grupUye.includes(a)).sort((a, b) => (raporlar[anahtar(b)]?.tarih ?? '').localeCompare(raporlar[anahtar(a)]?.tarih ?? '') || a.localeCompare(b, 'tr'))

  return (
    <Kutu baslik="Sınıf kodu olmayan öğrenciler" ikon="friends" sag={<span className="rounded-full bg-[#ece6fb] px-3 py-1 text-[13px] font-extrabold">{ogrenciListesi.length}</span>}>
      <div className="flex flex-col gap-2.5">
        <form onSubmit={(e) => { e.preventDefault(); ekle() }} className="flex gap-2">
          <input value={yeni} onChange={(e) => setYeni(e.target.value)} placeholder="Öğrenci ekle: takma adını yaz" aria-label="Öğrenci adı" className="min-h-[46px] min-w-0 flex-1 rounded-full border-2 border-[#d8cff3] px-4 text-[15px] font-semibold outline-none focus:border-[#7b5fe0]" />
          <button type="submit" disabled={!yeni.trim()} className="mk-display min-h-[46px] shrink-0 rounded-full px-5 text-[16px] text-white disabled:opacity-40" style={{ background: MOR }}>
            + Ekle
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Gruplar">
          <button aria-pressed={!grup} onClick={() => setGrup(null)} className={cip(!grup)}>Tümü</button>
          {gruplar.map((g) => (
            <button key={g.ad} aria-pressed={grup === g.ad} onClick={() => setGrup(grup === g.ad ? null : g.ad)} className={cip(grup === g.ad)}>
              {g.ad} ({g.uyeler.filter((u) => ogrenciListesi.includes(u)).length})
            </button>
          ))}
          <form onSubmit={(e) => { e.preventDefault(); grupKur() }} className="flex items-center gap-1">
            <input value={yeniGrup} onChange={(e) => setYeniGrup(e.target.value)} placeholder="Yeni grup (örn. 4-A)" aria-label="Yeni grup adı" className="min-h-[38px] w-[150px] rounded-full border-2 border-[#d8cff3] px-3 text-[13.5px] font-semibold outline-none focus:border-[#7b5fe0]" />
            <button type="submit" disabled={!yeniGrup.trim()} aria-label="Grup kur" className="mk-display grid h-[38px] w-[38px] place-items-center rounded-full text-[20px] text-white disabled:opacity-40" style={{ background: MOR }}>+</button>
          </form>
          {grup && (
            <button onClick={() => { gruplarYaz(gruplar.filter((g) => g.ad !== grup)); setNot(`“${grup}” grubu silindi; öğrenciler listede duruyor.`); setGrup(null) }} className="min-h-[38px] rounded-full border-2 border-[#f1b7b4] bg-white px-3 text-[13px] font-extrabold text-[#b8302c]">
              Grubu sil
            </button>
          )}
        </div>

        {sirali.length === 0 ? (
          <p className="rounded-[16px] bg-[#f8f5fe] px-3 py-4 text-center text-[14px] font-bold" style={{ color: SOFT }}>
            {grup ? `“${grup}” grubunda henüz öğrenci yok. “Tümü”ne dokun, öğrencinin satırını aç ve grubunu seç.` : 'Henüz öğrenci eklemedin. Öğrencinin uygulamadaki takma adını yazarak ekle.'}
          </p>
        ) : (
          <ul className="flex max-h-[clamp(260px,46vh,520px)] flex-col gap-2 overflow-y-auto pr-0.5">
            {sirali.map((ad) => {
              const r: Rapor | undefined = raporlar[anahtar(ad)]
              const ac = acik === ad
              return (
                <li key={ad} className="rounded-[18px] border-2 border-[#e6defb] bg-[#f8f5fe]">
                  <button onClick={() => { sfx('tap'); setAcik(ac ? null : ad) }} aria-expanded={ac} className="flex w-full items-center gap-3 px-3 py-2.5 text-left">
                    <span className="mk-display grid h-10 w-10 shrink-0 place-items-center rounded-full text-[17px] text-white" style={{ background: r ? '#22a845' : '#b7aed6' }}>{ad.charAt(0).toLocaleUpperCase('tr')}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[15px] font-extrabold">{ad}</span>
                      <span className="block truncate text-[12.5px] font-bold" style={{ color: SOFT }}>
                        {r ? `${r.sinif ? `${r.sinif}. sınıf · ` : ''}Seviye ${r.seviye} · ${r.etkinlik} etkinlik · rapor ${gunOnce(r.tarih)}` : 'Rapor bekleniyor'}
                      </span>
                    </span>
                    {r && (
                      <span className="mk-display flex shrink-0 items-center gap-1 text-[16px]">
                        <Obj name="star" size={20} shadow={false} /> {r.yildiz}
                      </span>
                    )}
                    <span className="shrink-0 text-[14px] opacity-60" aria-hidden>{ac ? '▲' : '▼'}</span>
                  </button>
                  <AnimatePresence initial={false}>
                    {ac && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                        <div className="flex flex-col gap-2.5 border-t-2 border-[#e6defb] px-3 py-3">
                          {r ? (
                            <>
                              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                                {([['Başarı', `%${r.basari}`], ['Bu hafta', `${r.hafta.oyun} oyun`], ['Süre (7 gün)', `${r.hafta.dakika} dk`], ['Yıldız', r.yildiz]] as const).map(([k, v]) => (
                                  <div key={k} className="rounded-[14px] bg-white px-2.5 py-2 text-center">
                                    <span className="mk-display block text-[18px] leading-tight">{v}</span>
                                    <span className="block text-[12px] font-bold" style={{ color: SOFT }}>{k}</span>
                                  </div>
                                ))}
                              </div>
                              <div>
                                <p className="mb-1 text-[13px] font-extrabold">Derslere göre tamamlanan etkinlik</p>
                                {Object.keys(r.dersler).length === 0 ? (
                                  <p className="text-[13px] font-bold" style={{ color: SOFT }}>Henüz etkinlik tamamlanmamış.</p>
                                ) : (
                                  <ul className="flex flex-col gap-1.5">
                                    {Object.entries(r.dersler).map(([d, n]) => (
                                      <li key={d} className="flex items-center gap-2 text-[13.5px] font-bold">
                                        <span className="w-[110px] shrink-0 truncate">{d}</span>
                                        <span className="h-2.5 flex-1 overflow-hidden rounded-full bg-[#d5cdea]">
                                          <span className="block h-full rounded-full" style={{ width: `${Math.min(100, (n / Math.max(1, ...Object.values(r.dersler))) * 100)}%`, background: MOR }} />
                                        </span>
                                        <span className="w-8 shrink-0 text-right tabular-nums">{n}</span>
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </div>
                              <div>
                                <p className="mb-1 text-[13px] font-extrabold">Ödevler</p>
                                {benimOdevler.length === 0 ? (
                                  <p className="text-[13px] font-bold" style={{ color: SOFT }}>Henüz ödev vermedin.</p>
                                ) : (
                                  <ul className="flex flex-col gap-1">
                                    {benimOdevler.map((o) => {
                                      const s = r.odevler.find((x) => x.id === o.id)
                                      return (
                                        <li key={o.id} className="flex items-center gap-2 rounded-[12px] bg-white px-2.5 py-1.5 text-[13.5px] font-bold">
                                          <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-[12px] text-white ${s ? 'bg-[#22a845]' : 'bg-[#ff9a2e]'}`}>{s ? '✓' : '!'}</span>
                                          <span className="min-w-0 flex-1 truncate">{o.baslik}</span>
                                          <span className="shrink-0 text-right" style={{ color: s ? (gecTeslim(o.son, s.tarih) ? '#b85f0c' : '#1f7a35') : (kalanGun(o.son) ?? 0) < 0 ? '#b8302c' : '#b85f0c' }}>{s ? `${s.puanlanan ? `${s.dogru} / ${s.puanlanan} doğru` : 'Tamamladı'}${gecTeslim(o.son, s.tarih) ? ' · geç' : ''}` : (kalanGun(o.son) ?? 0) < 0 ? 'Yapmadı · süresi geçti' : 'Yapmadı'}</span>
                                        </li>
                                      )
                                    })}
                                  </ul>
                                )}
                              </div>
                            </>
                          ) : (
                            <p className="text-[13.5px] font-bold" style={{ color: SOFT }}>
                              Bu öğrenciden henüz rapor gelmedi. Öğrenci kendi cihazında “Öğretmenime gönder”e dokunup bağlantıyı sana yollamalı.
                            </p>
                          )}
                          {gruplar.length > 0 && (
                            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={`${ad} için grup`}>
                              <span className="text-[13px] font-extrabold">Grubu:</span>
                              {gruplar.map((g) => (
                                <button key={g.ad} aria-pressed={g.uyeler.includes(ad)} onClick={() => { sfx('tap'); uyeDegistir(g.ad, ad) }} className={cip(g.uyeler.includes(ad))}>
                                  {g.uyeler.includes(ad) ? '✓ ' : ''}{g.ad}
                                </button>
                              ))}
                            </div>
                          )}
                          <div className="flex flex-wrap gap-2">
                            <button
                              onClick={() => {
                                ogrenciListesiYaz(ogrenciListesi.filter((x) => x !== ad))
                                gruplarYaz(gruplar.map((g) => ({ ...g, uyeler: g.uyeler.filter((u) => u !== ad) })))
                                raporSil(anahtar(ad))
                                setAcik(null)
                                setNot(`“${ad}” listeden çıkarıldı.`)
                              }}
                              className={`${dugme} border-[#f1b7b4] text-[#b8302c]`}
                            >
                              Öğrenciyi çıkar
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            })}
          </ul>
        )}

        <div className="flex flex-wrap items-center gap-2">
          <button onClick={() => dosya.current?.click()} className={dugme}>Rapor dosyası aç</button>
          <button onClick={tabloIndir} disabled={!sirali.length} className={dugme}>Sonuçları indir (Excel)</button>
          <input ref={dosya} type="file" accept=".mentarapor,.json,application/json" className="hidden" onChange={(e) => { void raporAc(e.target.files?.[0]); e.target.value = '' }} />
          {not && <span className="text-[13px] font-bold" style={{ color: SOFT }} role="status">{not}</span>}
        </div>

        <button onClick={() => { sfx('tap'); setNasil((a) => !a) }} aria-expanded={nasil} className="flex min-h-[40px] w-full items-center gap-2 rounded-[14px] bg-[#f3effd] px-3 text-left text-[14px] font-extrabold">
          <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-[13px] text-white" style={{ background: MOR }}>?</span>
          <span className="flex-1">Öğrencilerin durumunu nasıl görürüm?</span>
          <span className="text-[12px] opacity-70">{nasil ? 'Kapat ▲' : 'Aç ▼'}</span>
        </button>
        <AnimatePresence initial={false}>
          {nasil && (
            <motion.ol initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="flex flex-col gap-1.5 overflow-hidden">
              {[
                'Öğrenciyi, uygulamada kullandığı takma adla listeye ekle.',
                'Öğrenci kendi cihazında ödevi bitirince ya da “Ödevlerim” kutusunda “Öğretmenime gönder”e dokunur.',
                'Oluşan bağlantıyı (ya da rapor dosyasını) sana mesajla gönderir.',
                'Bağlantıya dokununca ya da “Rapor dosyası aç” ile dosyayı seçince öğrencinin satırı güncellenir.',
                'Satıra dokununca başarı yüzdesini, derslere göre ilerlemesini ve ödev sonuçlarını görürsün.',
                'Rapor, gönderildiği andaki durumu gösterir; güncel durum için öğrenci yeniden göndermelidir.',
                'Grup kurmak için “Yeni grup” kutusuna adını yaz (örn. 4-A); sonra öğrencinin satırını açıp grubuna dokun. Ödev verirken gruba dokununca üyeleri birlikte seçilir.',
                '“Sonuçları indir (Excel)” seçili gruptaki öğrencilerin ödev sonuçlarını tablo olarak indirir.',
              ].map((m, i) => (
                <li key={i} className="flex gap-2 text-[13.5px] font-semibold leading-snug first:mt-1">
                  <span className="mk-display grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#ece6fb] text-[12px]">{i + 1}</span>
                  <span>{m}</span>
                </li>
              ))}
            </motion.ol>
          )}
        </AnimatePresence>
      </div>
    </Kutu>
  )
}

/** ÖDEV DÖKÜMÜ — her ödevde kaç öğrenci teslim etti, ortalama ve hangi sorunun kaç kez yanlış yapıldığı */
function OdevDokumu() {
  const { ogrenciListesi, raporlar, odevler, nickname } = useGame()
  const [acik, setAcik] = useState<string | null>(null)
  const benim = odevler.filter((o) => o.ogretmen === nickname)
  if (!benim.length) return null
  return (
    <div className="pc:col-span-2">
      <Kutu baslik="Ödev dökümü" ikon="target">
        <ul className="flex flex-col gap-2">
          {benim.map((o) => {
            const d = odevDokumu(o, ogrenciListesi, raporlar)
            const ac = acik === o.id
            const enCok = Math.max(0, ...d.sorular.map((x) => x.yanlis))
            return (
              <li key={o.id} className="rounded-[18px] border-2 border-[#e6defb] bg-[#f8f5fe]">
                <button onClick={() => { sfx('tap'); setAcik(ac ? null : o.id) }} aria-expanded={ac} className="flex w-full items-center gap-3 px-3 py-2.5 text-left">
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[15px] font-extrabold">{o.baslik}</span>
                    <span className="block text-[12.5px] font-bold" style={{ color: SOFT }}>
                      {d.teslim} / {d.hedef.length} öğrenci teslim etti{d.ortalama !== null ? ` · ortalama %${d.ortalama}` : ''}
                    </span>
                  </span>
                  <span className="shrink-0 text-[14px] opacity-60" aria-hidden>{ac ? '▲' : '▼'}</span>
                </button>
                <AnimatePresence initial={false}>
                  {ac && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                      <div className="flex flex-col gap-2 border-t-2 border-[#e6defb] px-3 py-3">
                        {d.teslim === 0 ? (
                          <p className="text-[13.5px] font-bold" style={{ color: SOFT }}>Bu ödev için henüz sonuç gelmedi.</p>
                        ) : !d.dokumVar ? (
                          <p className="text-[13.5px] font-bold" style={{ color: SOFT }}>Soru soru döküm için öğrencilerin sonucu yeniden göndermesi gerekir (eski raporlarda bu bilgi yok ya da ödev sonradan değişti).</p>
                        ) : (
                          <ol className="flex flex-col gap-1.5">
                            {o.sorular.map((q, i) => {
                              const x = d.sorular[i]
                              const top = x.dogru + x.yanlis
                              return (
                                <li key={i} className="rounded-[12px] bg-white px-2.5 py-1.5">
                                  <div className="flex items-center gap-2 text-[13.5px] font-bold">
                                    <span className="w-[62px] shrink-0 font-extrabold">{i + 1}. soru</span>
                                    <span className="min-w-0 flex-1 truncate" style={{ color: SOFT }}>{q.soru}</span>
                                    {top > 0 && x.yanlis === enCok && enCok > 0 && <span className="shrink-0 rounded-full bg-[#fde3e1] px-2 py-0.5 text-[12px] font-extrabold text-[#b8302c]">En çok yanlış</span>}
                                  </div>
                                  {top === 0 ? (
                                    <p className="text-[12.5px] font-bold" style={{ color: SOFT }}>Otomatik puanlanmıyor (doğru cevap işaretlenmemiş).</p>
                                  ) : (
                                    <div className="mt-1 flex items-center gap-2 text-[12.5px] font-extrabold">
                                      <span className="flex h-2.5 flex-1 overflow-hidden rounded-full bg-[#d5cdea]">
                                        <span className="block h-full bg-[#22a845]" style={{ width: `${(x.dogru / top) * 100}%` }} />
                                        <span className="block h-full bg-[#e0524c]" style={{ width: `${(x.yanlis / top) * 100}%` }} />
                                      </span>
                                      <span className="shrink-0 text-[#1f7a35]">{x.dogru} doğru</span>
                                      <span className="shrink-0 text-[#b8302c]">{x.yanlis} yanlış</span>
                                    </div>
                                  )}
                                </li>
                              )
                            })}
                          </ol>
                        )}
                        {d.yapmayan.length > 0 && (
                          <p className="text-[13px] font-bold" style={{ color: SOFT }}>
                            <span className="font-extrabold" style={{ color: INK }}>Teslim etmeyenler:</span> {d.yapmayan.join(', ')}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </ul>
      </Kutu>
    </div>
  )
}
