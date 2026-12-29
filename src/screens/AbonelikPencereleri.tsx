/** Abonelik sayfasının pencereleri: sipariş özeti ve sözleşme onayı, satın alan velinin fatura bilgisi, aboneliği yönetme (hesap şifresinden sonra açılır). */
import { useState, type FormEvent } from 'react'
import { SatisMetni, satisIndir } from '../components/SatisBelgeleri'
import { PanelDugme } from '../components/SettingsDialog'
import type { Abonelik, Fatura } from '../odeme/odeme'

const ALANLAR: { ad: keyof Fatura; yazi: string; tamamla: string; en: number; yarim?: boolean }[] = [
  { ad: 'ad', yazi: 'Ad', tamamla: 'given-name', en: 60, yarim: true },
  { ad: 'soyad', yazi: 'Soyad', tamamla: 'family-name', en: 60, yarim: true },
  { ad: 'adres', yazi: 'Adres', tamamla: 'street-address', en: 160 },
  { ad: 'sehir', yazi: 'Şehir', tamamla: 'address-level1', en: 60, yarim: true },
  { ad: 'postaKodu', yazi: 'Posta kodu', tamamla: 'postal-code', en: 5, yarim: true },
]

/** Siparişten hemen önce: paket, vergiler dahil fiyat, yenileme, cayma hakkı ve ödeme yükümlülüğü (Mesafeli Sözleşmeler Yön. m. 6–8) */
export function SiparisOnayi({ ad, donem, fiyat, maddeler, mesgul, hata, onayla, vazgec }: { ad: string; donem: 'ay' | 'yıl'; fiyat: string; maddeler: string[]; mesgul: boolean; hata?: string; onayla: () => void; vazgec: () => void }) {
  const [belge, setBelge] = useState(false)
  const [onay, setOnay] = useState(false)
  const [eksik, setEksik] = useState(false)
  if (belge) return (
    <div className="flex max-h-[70dvh] flex-col gap-3">
      <div data-satis-metni className="overflow-y-auto pr-1"><SatisMetni /></div>
      <div className="grid shrink-0 grid-cols-2 gap-2.5">
        <PanelDugme onClick={satisIndir}>Kopyasını indir</PanelDugme>
        <PanelDugme tur="ana" onClick={() => setBelge(false)}>Geri</PanelDugme>
      </div>
    </div>
  )
  return (
    <div className="flex flex-col gap-3">
      <h2 className="mk-display text-center text-[26px] leading-tight">Sipariş Özeti</h2>
      <div className="rounded-[16px] border-2 border-[#cdbbf6] bg-white px-4 py-3">
        <p className="mk-display flex flex-wrap items-baseline justify-between gap-x-3 text-[20px]"><span>{ad}</span><span>{fiyat} / {donem}</span></p>
        <p className="text-[16px] font-semibold leading-snug">{maddeler.join(' · ')}</p>
      </div>
      <ul className="ml-5 list-disc text-[16px] font-semibold leading-snug">
        <li>Bütün vergiler dahildir, ek masraf yoktur.</li>
        <li>Siz iptal edene kadar her {donem} {fiyat} alınır.</li>
        <li>14 gün içinde cayabilirsiniz, ödemenin tamamı iade edilir.</li>
      </ul>
      <label className="flex items-start gap-3 text-[16px] font-semibold leading-snug">
        <input type="checkbox" checked={onay} onChange={(e) => { setOnay(e.target.checked); setEksik(false) }} aria-label="Satış sözleşmesi onayı" className="mt-0.5 h-6 w-6 shrink-0 accent-[#5a2fd0]" />
        <span><button type="button" onClick={(e) => { e.preventDefault(); setBelge(true) }} className="text-left font-extrabold text-[#5a2fd0] underline">Ön bilgilendirme ve satış sözleşmesini</button> okudum, onaylıyorum.</span>
      </label>
      <p className="text-center text-[16px] font-bold leading-snug">Siparişi onaylamak, ödeme yükümlülüğü altına girmek demektir.</p>
      {(eksik || hata) && <p role="alert" className="text-center font-black text-[var(--mk-red-dark)]">{eksik ? 'Devam etmek için sözleşmeyi okuyup kutuyu işaretleyin.' : hata}</p>}
      <div className="grid grid-cols-2 gap-2.5">
        <PanelDugme onClick={() => { if (!mesgul) vazgec() }}>Vazgeç</PanelDugme>
        <PanelDugme tur="ana" onClick={() => { if (mesgul) return; if (onay) onayla(); else setEksik(true) }}>{mesgul ? 'Açılıyor…' : 'Siparişi onayla'}</PanelDugme>
      </div>
    </div>
  )
}

export function FaturaFormu({ mesgul, hata, gonder, vazgec }: { mesgul: boolean; hata?: string; gonder: (f: Fatura) => void; vazgec: () => void }) {
  const [f, setF] = useState<Fatura>({ ad: '', soyad: '', adres: '', sehir: '', postaKodu: '' })
  const [eksik, setEksik] = useState('')
  const yolla = (e: FormEvent) => {
    e.preventDefault()
    if (mesgul) return
    if (f.ad.trim().length < 2 || f.soyad.trim().length < 2) return setEksik('Adınızı ve soyadınızı yazın.')
    if (f.adres.trim().length < 5 || f.sehir.trim().length < 2) return setEksik('Adresinizi ve şehrinizi yazın.')
    if (!/^\d{5}$/.test(f.postaKodu)) return setEksik('Posta kodu 5 rakamdır.')
    setEksik('')
    gonder(f)
  }
  return (
    <form onSubmit={yolla} className="flex flex-col gap-3">
      <h2 className="mk-display text-center text-[26px] leading-tight">Fatura Bilgileri</h2>
      <p className="text-center text-[16px] font-bold leading-snug">Fatura, ödemeyi yapan velinin adına kesilir. Çocuğunuzun bilgilerini yazmayın.</p>
      <div className="grid grid-cols-2 gap-x-2.5 gap-y-3">
        {ALANLAR.map((a, i) => (
          <label key={a.ad} className={`flex min-w-0 flex-col gap-1 text-[15px] font-extrabold ${a.yarim ? '' : 'col-span-2'}`}>
            {a.yazi}
            <input name={a.ad} value={f[a.ad]} maxLength={a.en} autoFocus={i === 0} autoComplete={a.tamamla} inputMode={a.ad === 'postaKodu' ? 'numeric' : undefined}
              onChange={(e) => setF({ ...f, [a.ad]: a.ad === 'postaKodu' ? e.target.value.replace(/\D/g, '') : e.target.value })}
              className="h-12 w-full rounded-[14px] border-2 border-[#cdbbf6] bg-white px-3 text-[17px] font-bold outline-none focus:border-[#6a45e0]" />
          </label>
        ))}
      </div>
      <p className="text-center text-[14px] font-bold leading-snug text-[#4b4570]">Bu bilgiler yalnızca ödeme ve fatura için AICirkit’e gönderilir, MentaDers hesabınıza kaydedilmez. Kartınızı sonraki adımda Stripe’ın sayfasında yazarsınız.</p>
      {(eksik || hata) && <p role="alert" className="text-center font-black text-[var(--mk-red-dark)]">{eksik || hata}</p>}
      <div className="grid grid-cols-2 gap-2.5">
        <PanelDugme onClick={vazgec}>Vazgeç</PanelDugme>
        <button type="submit" disabled={mesgul} className="mk-display min-h-[52px] rounded-full bg-[linear-gradient(180deg,#7446ea,#5a2fd0)] px-4 text-[18px] leading-tight text-white disabled:opacity-60">{mesgul ? 'Açılıyor…' : 'Ödemeye geç'}</button>
      </div>
    </form>
  )
}

export function AbonelikYonet({ ab, bitis, mesgul, hata, kart, iptal, kapat }: { ab: Abonelik; bitis: string; mesgul: boolean; hata?: string; kart: () => void; iptal: (geriAl: boolean) => void; kapat: () => void }) {
  const [sor, setSor] = useState(false)
  const yap = (f: () => void) => () => { if (!mesgul) f() }
  return (
    <div className="flex flex-col gap-3 text-center">
      <h2 className="mk-display text-[26px] leading-tight">{sor ? 'İptal edilsin mi?' : 'Aboneliği Yönet'}</h2>
      {sor ? (
        <>
          <p className="text-[17px] font-bold leading-snug">Yeni ödeme alınmaz. Paket{bitis && `, ${bitis} tarihine kadar`} açık kalır.</p>
          <PanelDugme tur="sil" onClick={yap(() => { setSor(false); iptal(false) })}>Evet, iptal et</PanelDugme>
          <PanelDugme onClick={() => setSor(false)}>Vazgeç</PanelDugme>
        </>
      ) : (
        <>
          <p className="text-[16px] font-bold leading-snug">{ab.iptalEdilecek ? `Abonelik iptal edildi${bitis && `, ${bitis} tarihinde bitecek`}.` : 'Başka bir pakete geçmek için önce bu aboneliği iptal edin. Süresi bitince yeni paketi alabilirsiniz.'}</p>
          {hata && <p role="alert" className="font-black text-[var(--mk-red-dark)]">{hata}</p>}
          <PanelDugme tur="ana" onClick={yap(kart)}>{mesgul ? 'Bekle…' : 'Kartı değiştir'}</PanelDugme>
          {ab.iptalEdilecek ? <PanelDugme onClick={yap(() => iptal(true))}>İptalden vazgeç</PanelDugme> : <PanelDugme onClick={yap(() => setSor(true))}>Aboneliği iptal et</PanelDugme>}
          <PanelDugme onClick={kapat}>Kapat</PanelDugme>
        </>
      )}
    </div>
  )
}
