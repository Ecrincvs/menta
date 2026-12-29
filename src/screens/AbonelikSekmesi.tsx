/**
 * ABONELİK SAYFASI (menü → Abonelik; referans: docs/reference/abonelik-*-referans.png).
 * Ücretsiz · Menta Plus · Menta Pro, aylık/yıllık. Kart yalnızca Stripe'ın sayfasında yazılır; paketi billing açar (docs/ODEME.md).
 */
import { useEffect, useState, type ReactNode } from 'react'
import { Obj } from '../components/ui/Obj'
import { Modal } from '../components/SettingsDialog'
import { ParentGate } from '../components/VeliKapisi'
import { sfx } from '../audio/sfx'
import { misafirdenCik, useGame } from '../state/store'
import { erisimYenile } from '../odeme/erisim'
import { aboneligiIptalEt, kartDegistir, odemeDonusu, odemeDonusuTemizle, odemeyeGit, OdemeHatasi, type Abonelik, type Fatura } from '../odeme/odeme'
import { PLANLAR, paketBul, YILLIK_INDIRIM, type Donem, type PaketKodu, type Plan } from '../odeme/paketler'
import { AbonelikYonet, FaturaFormu, SiparisOnayi } from './AbonelikPencereleri'

const tl = (n: number) => `${n.toLocaleString('tr-TR')} TL`
const tarih = (iso: string) => new Date(iso).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })

interface Kart { id: 'ucretsiz' | Plan; ad: string; alt?: string; ikon: string; maddeler: string[]; dugme: string; kenar: string; ust: string; hap: string; hapYazi: string; tik: string; tikBg: string; btn: string; btnYazi: string; rozet?: string }
const KARTLAR: Kart[] = [
  {
    id: 'ucretsiz', ad: 'ÜCRETSİZ', alt: '(Başlangıç)', ikon: 'seedling', dugme: 'Hemen Başla',
    maddeler: ['Her konunun ilk 4 etkinliği', 'Her sınıfta 4 deney', 'Temel konu anlatımları', 'Başarı rozetleri'],
    kenar: '#c3adf5', ust: '#eadffd', hap: '#dccbfb', hapYazi: '#2d0f63', tik: '#5b2fd6', tikBg: '#e0d3fc', btn: 'linear-gradient(180deg,#d3c0fb,#c3abf7)', btnYazi: '#2d0f63',
  },
  {
    id: 'plus', ad: 'MENTA PLUS', alt: 'Çocuk için: her şey açık', ikon: 'crown', dugme: 'Menta Plus’a Geç',
    maddeler: ['Bütün ders etkinlikleri', 'Tüm deneyler', 'Yanlışlar için Soru Kutusu', 'Haftalık çalışma planı'],
    kenar: '#f26a0f', ust: '#ffe6cb', hap: '#ffdcae', hapYazi: '#8a2a06', tik: '#f05a06', tikBg: '#ffdcb5', btn: 'linear-gradient(180deg,#ff7a1a,#f75400)', btnYazi: '#fff', rozet: '#ee4444',
  },
  {
    id: 'pro', ad: 'MENTA PRO', alt: 'Veli için: ayrıntılı takip', ikon: 'gem', dugme: 'Menta Pro’ya Geç',
    maddeler: ['Bütün ders etkinlikleri ve deneyler', 'Soru Kutusu ve haftalık plan', 'Ders ders başarı yüzdesi', 'Zorlandığı konular ve öneriler', 'Beceri gelişim raporu'],
    kenar: '#b9a0f3', ust: '#e6dcfd', hap: '#d5c3fa', hapYazi: '#2d0f63', tik: '#5b2fd6', tikBg: '#e0d3fc', btn: 'linear-gradient(180deg,#7647ea,#4f27c4)', btnYazi: '#fff', rozet: '#b3257f',
  },
]

export function AbonelikSekmesi({ anaSayfa, hesapAc }: { anaSayfa: () => void; /** tanıtım sayfasından bakılıyor: satın almadan önce hesap açılır */ hesapAc?: () => void }) {
  const Baslik = hesapAc ? 'h2' : 'h1' // tanıtım sayfasının içinde bölüm başlığıdır
  const [donus] = useState(odemeDonusu)
  const [donem, setDonem] = useState<Donem>('aylik')
  const [ab, setAb] = useState<Abonelik | null>(null)
  const [bekle, setBekle] = useState<string | null>(null)
  const [not, setNot] = useState<{ yazi: string; iyi?: boolean } | null>(donus === 'vazgecildi' ? { yazi: 'Ödeme tamamlanmadı, ücret alınmadı. İstediğin zaman yeniden deneyebilirsin.' } : null)

  useEffect(() => {
    if (hesapAc) return // tanıtım sayfası: hesap yok, sorulacak abonelik de yok
    let acik = true
    let zaman: ReturnType<typeof setTimeout> | undefined
    odemeDonusuTemizle()
    /** ödemeden dönünce sonuç billing'e sorulur; kesinleşene kadar bir dakika boyunca yinelenir */
    const sor = (kalan: number) => {
      const yine = () => { zaman = setTimeout(() => sor(kalan - 1), 4000) }
      erisimYenile(donus === 'tamam' || donus === 'yonet').then(
        (a) => {
          if (!acik) return
          setAb(a)
          const p = paketBul(a.paket)
          if (a.premium && p) setDonem(p.donem)
          if (donus !== 'tamam') return
          if (a.premium) return setNot({ yazi: `Teşekkürler! ${p ? PLANLAR[p.plan].ad : 'Aboneliğin'} açıldı.`, iyi: true })
          if (!a.bekleyen) return setNot({ yazi: 'Ödeme tamamlanamadı. İstediğin zaman yeniden deneyebilirsin.' })
          setNot({ yazi: kalan > 0 ? 'Ödemen kontrol ediliyor, lütfen bekle…' : 'Ödemen hâlâ kontrol ediliyor. Birkaç dakika sonra bu sayfayı yeniden aç.' })
          if (kalan > 0) yine()
        },
        (e) => {
          // sayfaya yalnızca bakan veli hata görmesin; ödemeden dönen görsün
          if (!acik || donus !== 'tamam') return
          if (kalan > 0) return yine()
          setNot({ yazi: `Aboneliğin durumu şu an okunamadı. ${e instanceof OdemeHatasi ? e.message : ''}` })
        },
      )
    }
    sor(15)
    return () => { acik = false; clearTimeout(zaman) }
    // hesapAc yalnız açılışta belirlenir
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [donus])

  // Stripe'tan tarayıcının "geri" tuşuyla dönülürse düğmeler yeniden açılsın
  useEffect(() => {
    const ac = (e: PageTransitionEvent) => { if (e.persisted) setBekle(null) }
    window.addEventListener('pageshow', ac)
    return () => window.removeEventListener('pageshow', ac)
  }, [])

  const simdiki = ab?.premium ? paketBul(ab.paket) : undefined
  /** satın alma ve yönetme veli onayıyla açılır (sayfa herkese açıktır) */
  const [onay, setOnay] = useState<(() => void) | null>(null)
  const onayla = (f: () => void) => {
    if (bekle) return
    sfx('tap')
    setNot(null)
    setOnay(() => () => { setOnay(null); f() })
  }
  /** açık pencere: fatura formu (hangi paket için) ya da abonelik yönetimi */
  const [pencere, setPencere] = useState<PaketKodu | 'yonet' | null>(null)
  /** sözleşmesi onaylanacak paket; onaydan sonra ödeme (ilk seferde fatura formu) açılır */
  const [siparis, setSiparis] = useState<PaketKodu | null>(null)
  const pencereKapat = () => { if (!bekle) { setPencere(null); setSiparis(null); setNot(null) } }
  const satinAl = (paket: PaketKodu, fatura?: Fatura) => git(paketBul(paket)!.plan, async () => {
    try {
      await odemeyeGit(paket, fatura)
    } catch (e) {
      if (!(e instanceof OdemeHatasi && e.kod === 'fatura_gerekli')) throw e
      setBekle(null)
      setSiparis(null)
      setPencere(paket) // ilk satın alma: önce fatura bilgisi
    }
  })
  const iptalEt = (geriAl: boolean) => git('yonet', async () => {
    await aboneligiIptalEt(geriAl)
    setAb(await erisimYenile())
    setBekle(null)
    setPencere(null)
    setNot({ yazi: geriAl ? 'İptalden vazgeçildi, aboneliğin devam ediyor.' : 'Abonelik iptal edildi. Yeni ödeme alınmayacak.', iyi: true })
  })
  const git = async (kim: string, f: () => Promise<void>) => {
    setBekle(kim)
    setNot(null)
    try {
      await f() // başarılıysa sayfa Stripe'a gider; düğme beklemede kalır
    } catch (e) {
      setBekle(null)
      setNot({ yazi: e instanceof OdemeHatasi ? e.message : 'Bir sorun oldu. Biraz sonra yeniden dene.' })
    }
  }

  return (
    <div className={`flex min-h-full shrink-0 flex-col bg-[linear-gradient(180deg,#fdf3ee,#fbf4f3)] text-[#1f1147] ${hesapAc ? '' : 'min-[2200px]:[zoom:1.35]'}`}>
      {onay && <Modal onClose={() => setOnay(null)} label="Veli onayı"><ParentGate onPass={onay} onCancel={() => setOnay(null)} /></Modal>}
      {siparis && (() => {
        const p = paketBul(siparis)!
        return (
          <Modal onClose={pencereKapat} label="Sipariş özeti">
            <SiparisOnayi ad={PLANLAR[p.plan].ad} donem={p.donem === 'yillik' ? 'yıl' : 'ay'} fiyat={tl(PLANLAR[p.plan][p.donem])} maddeler={KARTLAR.find((k) => k.id === p.plan)!.maddeler}
              mesgul={!!bekle} hata={not?.yazi} onayla={() => void satinAl(siparis)} vazgec={pencereKapat} />
          </Modal>
        )
      })()}
      {pencere && (
        <Modal onClose={pencere === 'yonet' ? pencereKapat : () => {} /* form yanlışlıkla kapanmasın: yalnız Vazgeç kapatır */} label={pencere === 'yonet' ? 'Aboneliği yönet' : 'Fatura bilgileri'}>
          {pencere !== 'yonet' ? <FaturaFormu mesgul={!!bekle} hata={not?.yazi} gonder={(f) => void satinAl(pencere, f)} vazgec={pencereKapat} />
            : ab && <AbonelikYonet ab={ab} bitis={ab.bitis ? tarih(ab.bitis) : ''} mesgul={!!bekle} hata={not?.yazi} kart={() => void git('yonet', kartDegistir)} iptal={(g) => void iptalEt(g)} kapat={pencereKapat} />}
        </Modal>
      )}
      {/* ------------------------------------------------ üst: resim + başlık + dönem seçimi */}
      <header className="relative">
        <img src="/assets/art/panel/abonelik-hero.webp" alt="" draggable={false} className="block h-[132px] w-full object-cover object-left sm:h-[184px] pc:aspect-[1438/236] pc:h-auto" />
        <div className="relative flex flex-col items-center gap-[clamp(8px,1vw,16px)] px-3 pt-3 text-center sm:absolute sm:inset-y-0 sm:left-[43%] sm:right-0 sm:justify-center sm:p-0 sm:pr-3 pc:inset-0 pc:p-0">
          <Baslik className="mk-display relative text-[clamp(25px,3.1vw,52px)] font-extrabold leading-none text-[#2d0f63]" style={{ textShadow: '0 0 6px #fff, 0 0 12px #fff' }}>
            <Isin sol />
            MentaDers Abonelik Paketleri
            <Isin />
          </Baslik>
          <p className="rounded-full bg-white/85 px-[clamp(14px,2vw,34px)] py-[clamp(5px,0.6vw,11px)] text-[clamp(14px,1.45vw,24px)] font-bold leading-tight shadow-[0_4px_14px_rgba(120,90,200,0.18)]">
            Her konunun ilk 4 etkinliği her zaman <b className="font-black text-[#6a35e0]">ÜCRETSİZ!</b>
          </p>
          <div role="radiogroup" aria-label="Ödeme dönemi" className="flex rounded-full border-2 border-[#cdbbf6] bg-white p-1 shadow-[0_4px_14px_rgba(120,90,200,0.2)]">
            {(['aylik', 'yillik'] as const).map((d) => (
              <button key={d} role="radio" aria-checked={donem === d} onClick={() => { sfx('tap'); setDonem(d) }}
                className={`mk-display min-h-[44px] rounded-full px-[clamp(18px,2.2vw,38px)] text-[clamp(15px,1.4vw,23px)] font-bold leading-none transition-colors pc:min-h-[clamp(44px,2.8vw,46px)] ${donem === d ? 'bg-[linear-gradient(180deg,#7446ea,#5a2fd0)] text-white' : 'text-[#3a1780]'}`}>
                {d === 'aylik' ? 'Aylık' : `Yıllık (%${YILLIK_INDIRIM} İndirimli)`}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-[1420px] flex-1 flex-col px-[clamp(14px,3.2vw,50px)] pb-6 pc:pb-0">
        {not && !pencere && !siparis && (
          <p role="status" className={`mx-auto mt-4 rounded-[16px] px-5 py-2.5 text-center text-[16px] font-bold ${not.iyi ? 'bg-[#dcf5df] text-[#17632b]' : 'bg-[#fff0d6] text-[#7a3b00]'}`}>{not.yazi}</p>
        )}
        {ab?.tamErisim && <p className="mx-auto mt-4 rounded-[16px] bg-[#dcf5df] px-5 py-2.5 text-center text-[16px] font-bold text-[#17632b]">Bu hesapta bütün özellikler açık, paket almana gerek yok.</p>}
        {ab?.premium && (
          <div className="mx-auto mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-[18px] border-2 border-[#cdbbf6] bg-white px-5 py-2.5 text-center text-[16px] font-bold">
            <span>
              {simdiki ? `${PLANLAR[simdiki.plan].ad} (${simdiki.donem === 'aylik' ? 'aylık' : 'yıllık'})` : 'Abonelik'} açık.{' '}
              {ab.durum === 'past_due' ? 'Son ödeme alınamadı, lütfen kartını güncelle.' : ab.bitis ? (ab.iptalEdilecek ? `İptal edildi, ${tarih(ab.bitis)} tarihine kadar kullanılır.` : `Yenilenme: ${tarih(ab.bitis)}`) : ''}
            </span>
            <button disabled={!!bekle} onClick={() => onayla(() => setPencere('yonet'))} className="min-h-[44px] rounded-full border-2 border-[#5a2fd0] px-4 font-extrabold text-[#5a2fd0] disabled:opacity-60">
              {bekle === 'yonet' ? 'Açılıyor…' : 'Aboneliği yönet'}
            </button>
          </div>
        )}

        <div className="mt-[clamp(26px,2.4vw,34px)] pc:mt-[22px] grid items-stretch gap-[clamp(26px,1.4vw,28px)] md:grid-cols-3 md:gap-[clamp(10px,1.4vw,24px)]">
          {KARTLAR.map((k) => {
            const p = k.id === 'ucretsiz' ? null : PLANLAR[k.id]
            const yillik = donem === 'yillik'
            const bu = !!simdiki && simdiki.plan === k.id && simdiki.donem === donem
            const bas = () => {
              if (k.id === 'ucretsiz') { sfx('tap'); return anaSayfa() }
              // paket bir hesaba bağlanır: misafir önce hesap açar
              if (hesapAc) { sfx('tap'); return hesapAc() }
              if (useGame.getState().misafir) { sfx('tap'); return misafirdenCik('Paket almak için önce bir büyüğünle hesap aç.') }
              // abonesi olan ikinci kez ödemez: yönetme penceresi açılır
              const paket: PaketKodu = `${k.id}_${donem}`
              onayla(ab?.premium ? () => setPencere('yonet') : () => setSiparis(paket))
            }
            return (
              <section key={k.id} id={`paket-${k.id}`} aria-label={k.ad} className={`relative scroll-mt-7 flex flex-col rounded-[clamp(24px,2.2vw,36px)] border-[3px] bg-[linear-gradient(180deg,#fff,#fcf8ff)] ${k.id === 'plus' ? 'shadow-[0_12px_30px_rgba(242,106,15,0.2)]' : 'shadow-[0_12px_28px_rgba(120,85,210,0.15)]'}`} style={{ borderColor: k.kenar }}>
                {k.id === 'pro' && (
                  <span className="mk-display absolute left-1/2 top-0 z-10 flex w-max -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-[linear-gradient(180deg,#ff8b28,#f86508)] px-[clamp(12px,1.3vw,22px)] py-1.5 text-[clamp(14px,1.25vw,20px)] font-bold leading-none text-white shadow-[0_4px_10px_rgba(242,106,15,0.35)]">
                    <Obj name="star" size={'1.3em'} shadow={false} /> EN POPÜLER
                  </span>
                )}
                <div className="relative overflow-hidden rounded-t-[clamp(21px,2vw,33px)]" style={{ background: k.ust }}>
                  <div className="flex min-h-[clamp(84px,6.6vw,112px)] items-center justify-center gap-[clamp(8px,1.4vw,24px)] px-2 pb-[clamp(14px,1.1vw,20px)] pt-[clamp(12px,0.9vw,16px)]">
                    <span className="relative grid h-[clamp(46px,4vw,68px)] w-[clamp(46px,4vw,68px)] shrink-0 place-items-center rounded-[clamp(14px,1.2vw,20px)]" style={{ background: k.hap }}>
                      <Obj name={k.ikon} size={'76%'} shadow={false} style={k.id === 'pro' ? { filter: 'hue-rotate(48deg)' } : undefined} />
                      {k.id === 'pro' && <span className="absolute -left-[22%] -top-[24%] w-[44%]"><Obj name="sparkles" size={'100%'} shadow={false} /></span>}
                    </span>
                    <h2 className="mk-display text-center text-[clamp(21px,2.05vw,36px)] font-extrabold leading-[1.02] text-[#2d0f63]">
                      {k.ad}
                      {k.alt && <span className="block text-[0.64em] font-bold">{k.alt}</span>}
                    </h2>
                  </div>
                  <svg viewBox="0 0 400 24" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px h-[clamp(12px,1.3vw,22px)] w-full" aria-hidden>
                    <path d="M0 6C50 26 95 24 140 12S215 2 255 10s85 14 145-6v20H0z" fill="#fff" />
                  </svg>
                </div>

                <div className="flex flex-1 flex-col px-[clamp(12px,1.5vw,28px)] pb-[clamp(14px,1.4vw,24px)]">
                  {yillik && p && (
                    <p className="mt-1 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[clamp(15px,1.3vw,21px)] font-bold">
                      <s className="text-[#5d5677]" aria-label={`İndirimsiz fiyat ${tl(p.aylik * 12)}`}>{tl(p.aylik * 12)} / yıl</s>
                      <span className="mk-display rounded-full px-3 py-1 text-[0.92em] leading-none text-white" style={{ background: k.rozet }}>%{YILLIK_INDIRIM} İndirim</span>
                    </p>
                  )}
                  <p className="mk-display mx-auto mt-1.5 whitespace-nowrap rounded-full px-[clamp(18px,1.9vw,34px)] py-[clamp(5px,0.55vw,10px)] text-[clamp(26px,2.25vw,40px)] font-extrabold leading-none" style={{ background: k.hap, color: k.hapYazi }}>
                    {tl(p ? p[donem] : 0)}
                    <span className="text-[0.7em]"> / {yillik ? 'yıl' : 'ay'}</span>
                  </p>
                  <ul className="my-[clamp(12px,1vw,18px)] flex flex-1 flex-col justify-evenly gap-[clamp(7px,0.45vw,9px)]">
                    {k.maddeler.map((m) => (
                      <li key={m} className="flex items-center gap-[clamp(7px,0.8vw,15px)] text-[clamp(15px,1.15vw,20px)] font-bold leading-tight">
                        <Tik renk={k.tik} zemin={k.tikBg} />
                        {m}
                      </li>
                    ))}
                  </ul>
                  <button onClick={bas} disabled={!!bekle || bu}
                    className="mk-display min-h-[clamp(50px,3.6vw,60px)] w-full rounded-full px-2 text-[clamp(19px,1.75vw,30px)] font-bold leading-none shadow-[inset_0_2px_0_rgba(255,255,255,0.35),0_5px_12px_rgba(80,50,150,0.2)] transition active:scale-[0.98] disabled:opacity-70"
                    style={{ background: k.btn, color: k.btnYazi }}>
                    {bu ? 'Şu anki paketin' : bekle === k.id ? 'Açılıyor…' : k.dugme}
                  </button>
                </div>
              </section>
            )
          })}
        </div>

        <p className="mt-[clamp(18px,1.7vw,34px)] flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-[clamp(14px,1.25vw,20px)] font-bold text-[#4b4570]">
          <svg viewBox="0 0 24 24" width="1.35em" height="1.35em" aria-hidden><path d="M7 10V7a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" strokeWidth="2.6" /><rect x="4" y="10" width="16" height="12" rx="3" fill="currentColor" /><circle cx="12" cy="16" r="1.8" fill="#fff" /></svg>
          <span>Stripe Güvenli Ödeme</span><Nokta /><span>SSL</span><Nokta /><span>İstediğin Zaman İptal</span><Nokta /><a href="/satis" target="_blank" rel="noreferrer" className="underline underline-offset-4">Satış Sözleşmesi ve İade</a>
        </p>
      </div>
    </div>
  )
}

const Nokta = (): ReactNode => <span className="max-sm:hidden" aria-hidden>•</span>
const Tik = ({ renk, zemin }: { renk: string; zemin: string }) => (
  <span className="grid h-[1.45em] w-[1.6em] shrink-0 place-items-center rounded-full" style={{ background: zemin }} aria-hidden>
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke={renk} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.500 5 5 9-10.500" /></svg>
  </span>
)
/** başlığın iki yanındaki sarı ışın çizgileri (yalnızca geniş ekran) */
const Isin = ({ sol = false }: { sol?: boolean }) => (
  <svg viewBox="0 0 48 64" className={`absolute top-1/2 hidden h-[1.35em] pc:block ${sol ? 'right-full mr-[0.25em]' : 'left-full ml-[0.25em]'}`} style={{ transform: `translateY(-50%)${sol ? ' scaleX(-1)' : ''}` }} stroke="#ffb01f" strokeWidth="8" strokeLinecap="round" aria-hidden>
    <path d="M8 20 18 6M12 34l26-12M12 48l20 5" />
  </svg>
)
