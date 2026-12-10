/**
 * MENTABOOKS · YÖNETİCİ PANELİ — yalnızca sunucudaki yönetici listesinde olan hesap açabilir
 * (yetki veritabanında denetlenir; bu ekran başka hesapta veri döndürmez).
 * Kitap onayı/reddi, sponsorlu ve öne çıkan işaretleme, mağazaları askıya alma, abonelikler ve aylık gelir.
 */
import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { BackButton } from '../components/ui/Controls'
import { sfx } from '../audio/sfx'
import { useGame } from '../state/store'
import { dersAd, PAKETLER, paketBul, turAd, type Kitap, type PaketKod } from '../kitaplar/tipler'
import { abonelikEtkinlestir, abonelikKapat, kitapIsaretle, kitapOnayla, magazaAskiya, yoneticiMi, yoneticiVerisi, type YoneticiVerisi } from '../kitaplar/veri'
import { Durum, INK, KitapKapagi, MOR, SOFT, Yukleniyor } from '../kitaplar/parcalar'

type Sekme = 'onay' | 'kitaplar' | 'magazalar' | 'abonelikler' | 'gelir'
const dugme = 'min-h-[40px] rounded-full border-2 border-[#b9a8ee] bg-white px-3.5 text-[13.5px] font-extrabold transition active:scale-95 disabled:opacity-50'
const yesil = 'min-h-[40px] rounded-full bg-[#22a845] px-3.5 text-[13.5px] font-extrabold text-white transition active:scale-95 disabled:opacity-50'
const kirmizi = 'min-h-[40px] rounded-full bg-[#d9443f] px-3.5 text-[13.5px] font-extrabold text-white transition active:scale-95 disabled:opacity-50'
const Kart = ({ children }: { children: ReactNode }) => <li className="flex flex-col gap-2 rounded-[18px] border-2 border-[#eee8fb] bg-white p-3">{children}</li>
const ay = (t: string) => new Date(t).toLocaleDateString('tr-TR', { month: 'long', year: 'numeric' })
const gun = (t: string | null) => (t ? new Date(t).toLocaleDateString('tr-TR') : '—')

export function YoneticiScreen() {
  const go = useGame((s) => s.go)
  const [yetki, setYetki] = useState<boolean | null>(null)
  const [v, setV] = useState<YoneticiVerisi | null>(null)
  const [sekme, setSekme] = useState<Sekme>('onay')
  const [not, setNot] = useState<{ m: string; iyi?: boolean }>({ m: '' })
  const [mesgul, setMesgul] = useState(false)
  const [redId, setRedId] = useState<string | null>(null)
  const [neden, setNeden] = useState('')

  const yukle = useCallback(async () => {
    const r = await yoneticiVerisi()
    if (r.ok) setV(r.veri)
    else setNot({ m: r.hata })
  }, [])
  useEffect(() => {
    void yoneticiMi().then((y) => {
      setYetki(y)
      if (y) void yukle()
    })
  }, [yukle])
  /** işlemi çalıştır, sonucu bildir, listeyi yenile */
  const yap = async (is: () => Promise<{ ok: true } | { ok: false; hata: string }>, tamam: string) => {
    if (mesgul) return
    setMesgul(true)
    const r = await is()
    setMesgul(false)
    setNot(r.ok ? { m: tamam, iyi: true } : { m: r.hata })
    if (r.ok) sfx('correct')
    await yukle()
  }

  const govde = () => {
    if (yetki === null) return <Yukleniyor />
    if (!yetki) return <Durum ikon="lock" baslik="Bu sayfa yalnızca yöneticiye açık">Yönetici hesabıyla giriş yaptıysan ve bu iletiyi görüyorsan, hesabın sunucudaki yönetici listesine eklenmemiş olabilir.</Durum>
    if (!v) return <Yukleniyor />
    const bekleyen = v.kitaplar.filter((k) => k.onay === 'bekliyor')
    const magazaAd = (id: string) => v.magazalar.find((m) => m.id === id)?.ad ?? '—'
    const kitapSatiri = (k: Kitap, onayModu: boolean) => (
      <Kart key={k.id}>
        <div className="flex min-w-0 items-center gap-3">
          <KitapKapagi kitap={k} className="w-[54px]" />
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span className="mk-display text-[17px] leading-tight [overflow-wrap:anywhere]">{k.baslik}</span>
            <span className="text-[12.5px] font-bold" style={{ color: SOFT }}>
              {magazaAd(k.magaza)} · {turAd(k.tur)} · {dersAd(k.ders)} · {k.sinif}. sınıf · {k.goruntulenme} görüntülenme
            </span>
            <span className="truncate text-[12px] font-bold" style={{ color: MOR }}>{k.satin_alma}</span>
            <span className="flex flex-wrap gap-1.5">
              <span className={`rounded-full px-2 py-0.5 text-[11.5px] font-extrabold ${k.onay === 'onayli' ? 'bg-[#e3f5d6] text-[#1f7a35]' : k.onay === 'red' ? 'bg-[#fde8e7] text-[#b8302c]' : 'bg-[#fff0c4] text-[#8a5a00]'}`}>{k.onay === 'onayli' ? 'Yayında' : k.onay === 'red' ? 'Reddedildi' : 'Onay bekliyor'}</span>
              {k.sponsorlu && <span className="rounded-full bg-[#fff0c4] px-2 py-0.5 text-[11.5px] font-extrabold text-[#8a5a00]">Sponsorlu</span>}
              {k.one_cikan && <span className="rounded-full bg-[#ece6fb] px-2 py-0.5 text-[11.5px] font-extrabold text-[#3a2a8c]">Öne çıkan</span>}
            </span>
          </div>
        </div>
        {k.aciklama && onayModu && <p className="whitespace-pre-line rounded-[12px] bg-[#faf8fe] px-3 py-2 text-[13.5px] font-semibold" style={{ color: '#3b4468' }}>{k.aciklama}</p>}
        <div className="flex flex-wrap gap-2">
          <button onClick={() => go({ name: 'kitap', id: k.id })} className={dugme}>Sayfasını gör</button>
          {k.onay !== 'onayli' && <button disabled={mesgul} onClick={() => void yap(() => kitapOnayla(k.id, 'onayli'), `“${k.baslik}” onaylandı.`)} className={yesil}>Onayla</button>}
          {k.onay !== 'red' && <button disabled={mesgul} onClick={() => { setRedId(k.id); setNeden('') }} className={kirmizi}>Reddet</button>}
          {k.onay === 'onayli' && (
            <>
              <button disabled={mesgul} onClick={() => void yap(() => kitapIsaretle(k.id, !k.sponsorlu, k.one_cikan), k.sponsorlu ? 'Sponsorluk kaldırıldı.' : 'Kitap Görevlerim’de sponsorlu olarak gösterilecek.')} className={dugme}>
                {k.sponsorlu ? 'Sponsorluğu kaldır' : 'Sponsorlu yap'}
              </button>
              <button disabled={mesgul} onClick={() => void yap(() => kitapIsaretle(k.id, k.sponsorlu, !k.one_cikan), k.one_cikan ? 'Öne çıkarma kaldırıldı.' : 'Kitap öne çıkarıldı.')} className={dugme}>
                {k.one_cikan ? 'Öne çıkarmayı kaldır' : 'Öne çıkar'}
              </button>
            </>
          )}
        </div>
        {redId === k.id && (
          <div className="flex flex-wrap items-center gap-2 rounded-[14px] bg-[#fde8e7] p-2" role="alertdialog" aria-label="Kitabı reddet">
            <input value={neden} maxLength={300} onChange={(e) => setNeden(e.target.value)} placeholder="Ret nedeni (öğretmene gösterilir)" aria-label="Ret nedeni" className="min-w-0 flex-1 basis-[220px] rounded-[12px] border-2 border-[#f1b7b4] bg-white px-3 py-2 text-[14px] font-bold outline-none" />
            <button disabled={mesgul} onClick={() => { setRedId(null); void yap(() => kitapOnayla(k.id, 'red', neden), `“${k.baslik}” reddedildi.`) }} className={kirmizi}>Reddet</button>
            <button onClick={() => setRedId(null)} className={dugme}>Vazgeç</button>
          </div>
        )}
      </Kart>
    )
    const sekmeler: [Sekme, string][] = [['onay', `Onay bekleyen (${bekleyen.length})`], ['kitaplar', `Kitaplar (${v.kitaplar.length})`], ['magazalar', `Mağazalar (${v.magazalar.length})`], ['abonelikler', `Abonelikler (${v.abonelikler.length})`], ['gelir', 'Gelir']]
    const buAy = v.gelir[0]
    return (
      <>
        <div className="-mx-1 mb-3 flex gap-2 overflow-x-auto px-1 py-1" role="tablist" aria-label="Yönetim bölümleri">
          {sekmeler.map(([id, ad]) => (
            <button key={id} role="tab" aria-selected={sekme === id} onClick={() => { sfx('tap'); setSekme(id) }} className={`min-h-[44px] shrink-0 rounded-full border-2 px-4 text-[14.5px] font-extrabold ${sekme === id ? 'border-[#5b3fd6] bg-[#5b3fd6] text-white' : 'border-[#e6defb] bg-white'}`}>
              {ad}
            </button>
          ))}
        </div>
        {not.m && <p role="status" className={`mb-3 rounded-[12px] px-3 py-2 text-[14px] font-bold ${not.iyi ? 'bg-[#e3f5d6] text-[#1f7a35]' : 'bg-[#fde8e7] text-[#b8302c]'}`}>{not.m}</p>}

        {sekme === 'onay' && (bekleyen.length ? <ul className="flex flex-col gap-2.5">{bekleyen.map((k) => kitapSatiri(k, true))}</ul> : <Durum baslik="Onay bekleyen kitap yok" />)}
        {sekme === 'kitaplar' && (v.kitaplar.length ? <ul className="flex flex-col gap-2.5">{v.kitaplar.map((k) => kitapSatiri(k, false))}</ul> : <Durum baslik="Henüz kitap yüklenmemiş" />)}
        {sekme === 'magazalar' &&
          (v.magazalar.length ? (
            <ul className="flex flex-col gap-2.5">
              {v.magazalar.map((m) => {
                const ab = v.abonelikler.find((a) => a.sahip === m.sahip)
                return (
                  <Kart key={m.id}>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="mk-display min-w-0 flex-1 basis-[180px] text-[17px] [overflow-wrap:anywhere]">{m.ad}</span>
                      <span className={`rounded-full px-2.5 py-0.5 text-[12px] font-extrabold ${m.askida ? 'bg-[#fde8e7] text-[#b8302c]' : ab?.durum === 'aktif' ? 'bg-[#e3f5d6] text-[#1f7a35]' : 'bg-[#eef0f6] text-[#5b6486]'}`}>{m.askida ? 'Askıda' : ab?.durum === 'aktif' ? 'Yayında' : 'Pasif'}</span>
                    </div>
                    <span className="text-[13px] font-bold" style={{ color: SOFT }}>
                      {ab?.eposta ?? 'abonelik yok'} · {m.uzmanlik || 'uzmanlık yazılmamış'} · {v.kitaplar.filter((k) => k.magaza === m.id).length} kitap
                    </span>
                    {m.biyografi && <p className="text-[13.5px] font-semibold" style={{ color: '#3b4468' }}>{m.biyografi}</p>}
                    <div className="flex flex-wrap gap-2">
                      <button onClick={() => go({ name: 'magaza', id: m.id })} className={dugme}>Mağazayı gör</button>
                      <button disabled={mesgul} onClick={() => void yap(() => magazaAskiya(m.id, !m.askida), m.askida ? 'Mağaza yeniden açıldı.' : 'Mağaza askıya alındı; öğrencilere görünmez.')} className={m.askida ? yesil : kirmizi}>
                        {m.askida ? 'Askıdan çıkar' : 'Askıya al'}
                      </button>
                    </div>
                  </Kart>
                )
              })}
            </ul>
          ) : (
            <Durum ikon="store" baslik="Henüz mağaza açılmamış" />
          ))}
        {sekme === 'abonelikler' &&
          (v.abonelikler.length ? (
            <ul className="flex flex-col gap-2.5">
              {v.abonelikler.map((a) => {
                const p = paketBul(a.paket)
                const hedef = (a.istenen ?? a.paket) as PaketKod
                return (
                  <Kart key={a.sahip}>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="min-w-0 flex-1 basis-[200px] text-[15px] font-extrabold [overflow-wrap:anywhere]">{a.eposta}</span>
                      <span className={`rounded-full px-2.5 py-0.5 text-[12px] font-extrabold ${a.durum === 'aktif' ? 'bg-[#e3f5d6] text-[#1f7a35]' : a.durum === 'bekliyor' ? 'bg-[#fff0c4] text-[#8a5a00]' : 'bg-[#eef0f6] text-[#5b6486]'}`}>{a.durum === 'aktif' ? 'Aktif' : a.durum === 'bekliyor' ? 'Ödeme/onay bekliyor' : 'İptal'}</span>
                    </div>
                    <span className="text-[13px] font-bold" style={{ color: SOFT }}>
                      {a.magaza_ad ?? 'mağaza açılmamış'} · {p?.ad ?? a.paket} ({p?.aylik_tl} TL/ay) · {a.kitap_sayisi ?? 0} kitap · dönem sonu: {gun(a.bitis)}
                      {a.istenen && ` · istenen paket: ${paketBul(a.istenen)?.ad}`}
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      {PAKETLER.map((x) => (
                        <button key={x.kod} disabled={mesgul} onClick={() => void yap(() => abonelikEtkinlestir(a.sahip, x.kod), `${a.eposta}: ${x.ad} paketi 1 ay etkinleştirildi (${x.aylik_tl} TL ödeme kaydedildi).`)} className={x.kod === hedef ? yesil : dugme}>
                          {x.ad} · 1 ay etkinleştir
                        </button>
                      ))}
                      {a.durum !== 'iptal' && <button disabled={mesgul} onClick={() => void yap(() => abonelikKapat(a.sahip), 'Abonelik kapatıldı; mağaza pasif.')} className={kirmizi}>Kapat</button>}
                    </div>
                  </Kart>
                )
              })}
            </ul>
          ) : (
            <Durum ikon="crown" baslik="Henüz abonelik isteği yok" />
          ))}
        {sekme === 'gelir' && (
          <div className="flex flex-col gap-3">
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                ['Bu ayki gelir', buAy && new Date(buAy.ay).getMonth() === new Date().getMonth() ? `${buAy.toplam_tl.toLocaleString('tr-TR')} TL` : '0 TL'],
                ['Aktif abone', String(v.abonelikler.filter((a) => a.durum === 'aktif').length)],
                ['Aktif aboneliklerin aylık tutarı', `${v.abonelikler.filter((a) => a.durum === 'aktif').reduce((t, a) => t + (paketBul(a.paket)?.aylik_tl ?? 0), 0).toLocaleString('tr-TR')} TL`],
              ].map(([ad, deger]) => (
                <div key={ad} className="rounded-[18px] border-2 border-[#eee8fb] bg-white p-3">
                  <span className="text-[13px] font-black" style={{ color: SOFT }}>{ad}</span>
                  <p className="mk-display text-[26px]" style={{ color: MOR }}>{deger}</p>
                </div>
              ))}
            </div>
            {v.gelir.length ? (
              <table className="w-full overflow-hidden rounded-[18px] border-2 border-[#eee8fb] bg-white text-left text-[14.5px] font-bold">
                <thead className="bg-[#f3edff] text-[13px]">
                  <tr>
                    <th className="px-3 py-2">Ay</th>
                    <th className="px-3 py-2">Ödeme yapan abone</th>
                    <th className="px-3 py-2 text-right">Gelir</th>
                  </tr>
                </thead>
                <tbody>
                  {v.gelir.map((g) => (
                    <tr key={g.ay} className="border-t border-[#eee8fb]">
                      <td className="px-3 py-2">{ay(g.ay)}</td>
                      <td className="px-3 py-2">{g.abone}</td>
                      <td className="px-3 py-2 text-right">{g.toplam_tl.toLocaleString('tr-TR')} TL</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <Durum ikon="banknote" baslik="Henüz kayıtlı ödeme yok">Bir aboneliği etkinleştirdiğinde o ayın ödemesi burada görünür.</Durum>
            )}
            <p className="text-[13px] font-bold" style={{ color: SOFT }}>Ödeme altyapısı henüz bağlı değil: ödemeyi uygulama dışında aldıktan sonra aboneliği “Abonelikler” sekmesinden etkinleştirirsin; gelir buradan izlenir.</p>
          </div>
        )}
      </>
    )
  }
  return (
    <div className="absolute inset-0 overflow-y-auto bg-[linear-gradient(180deg,#f3edff_0%,#fbf3ea_42%)]" style={{ color: INK }}>
      <header className="flex items-center gap-3 p-3 sm:p-4">
        <BackButton />
        <h1 className="mk-display min-w-0 truncate text-[clamp(20px,2.6vw,30px)]">MentaBooks · Yönetici Paneli</h1>
      </header>
      <div className="mx-auto w-[min(1040px,96vw)] px-1 pb-10">{govde()}</div>
    </div>
  )
}
