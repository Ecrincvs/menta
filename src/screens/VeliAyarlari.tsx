/** EBEVEYN PANELİ parçaları: çocuk seçimi, kardeş ekleme/silme ve haftalık özet e-postası izni. */
import { useEffect, useState } from 'react'
import { Avatar } from '../characters/Avatar'
import { sfx } from '../audio/sfx'
import { cocugaGec } from '../bulut/hesap'
import { cocuklariGetir, EN_COK_KARDES, kardesEkle, kardesSil, useCocuklar, type Cocuk } from '../bulut/kardes'
import { oku } from '../bulut/uyelik'
import { AdOnerileri } from '../components/AdSecimi'
import type { Grade } from '../content/types'
import { useGame } from '../state/store'
import { DEFAULT_AVATAR } from '../characters/avatarTypes'

const SOFT = { color: '#5f5386' }
const DUGME = 'min-h-[48px] rounded-full bg-[linear-gradient(180deg,#8348de,#6a33d0)] px-6 text-[16px] font-semibold text-white transition active:scale-95 disabled:opacity-60'
const ACIK = 'min-h-[48px] rounded-full border-2 border-[#d9c6f6] bg-white px-5 text-[16px] font-semibold'
const altYazi = (c: Cocuk) => (c.sinif ? `${c.sinif}. sınıf` : 'Sınıf seçilmedi')

/** birkaç çocuk varsa panelin üstünde kimin bilgisine bakılacağı seçilir */
export function CocukSecimi() {
  const liste = useCocuklar(), acik = useGame((s) => s.cocuk)
  const [bekle, setBekle] = useState(false)
  const [hata, setHata] = useState('')
  useEffect(() => void cocuklariGetir(), [])
  if (liste.length < 2) return null
  const sec = async (id: string | null) => {
    if (bekle || id === acik) return
    sfx('tap'); setBekle(true); setHata('')
    const r = await cocugaGec(id)
    setBekle(false)
    if (!r.ok) setHata(r.hata ?? 'Geçilemedi.')
  }
  return (
    <div>
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Hangi çocuk?">
        {liste.map((c) => (
          <button key={c.id ?? 'ilk'} role="radio" aria-checked={c.id === acik} aria-label={c.ad} disabled={bekle} onClick={() => void sec(c.id)} className={`flex min-h-[52px] items-center gap-2.5 rounded-full border-2 py-1 pl-1.5 pr-5 text-[17px] font-semibold transition ${c.id === acik ? 'border-[#8040e0] bg-[#efe3fd]' : 'border-[#e3d5f8] bg-white'}`}>
            <span className="h-[42px] w-[42px] shrink-0 overflow-hidden rounded-full bg-[#ffd6e4]"><Avatar config={c.avatar ?? DEFAULT_AVATAR} bust still size={42} /></span>{c.ad}
          </button>
        ))}
      </div>
      <p role="status" className="pt-1.5 font-semibold text-[#b3261e] empty:hidden">{hata}</p>
    </div>
  )
}

/** Ayarlar → Çocuklarım. Sunucuda kurulmadıysa hiç görünmez */
export function Cocuklarim({ Kart }: { Kart: (p: { baslik: string; ikon: 'aile'; children: React.ReactNode }) => React.ReactNode }) {
  const var_ = useGame((s) => s.cocuklar !== null), acik = useGame((s) => s.cocuk), liste = useCocuklar()
  const [form, setForm] = useState(false)
  const [ad, setAd] = useState('')
  const [sinif, setSinif] = useState<Grade | null>(null)
  const [oneri, setOneri] = useState<string[]>([])
  const [not, setNot] = useState('')
  const [bekle, setBekle] = useState(false)
  const [sil, setSil] = useState<Cocuk | null>(null)
  if (!var_) return null
  const ekle = async () => {
    if (bekle) return
    if (!ad.trim()) return setNot('Çocuğun takma adını yazın.')
    if (!sinif) return setNot('Çocuğun sınıfını seçin.')
    setBekle(true); setNot(''); setOneri([])
    const r = await kardesEkle(ad, sinif)
    setBekle(false)
    if (!r.ok) { setNot(r.hata); return setOneri(r.oneri) }
    sfx('correct'); setAd(''); setSinif(null); setForm(false); setNot('Eklendi. Girişte “Kim giriyor?” ekranında görünecek.')
  }
  const kaldir = async (c: Cocuk) => {
    if (bekle || !c.id) return
    setBekle(true); setNot('')
    // silinen çocuk açıksa önce ilk çocuğa geçilir
    const g = c.id === acik ? await cocugaGec(null) : { ok: true }
    const h = g.ok ? await kardesSil(c.id) : (g as { hata?: string }).hata ?? 'Silinemedi.'
    setBekle(false); setSil(null); setNot(h ?? `${c.ad} silindi.`)
  }
  return (
    <Kart baslik="Çocuklarım" ikon="aile">
      <p className="mb-3 font-medium" style={SOFT}>Kardeşler aynı hesabı kullanır. Her çocuğun ilerlemesi ve süre sınırı ayrıdır. Öğretmenin sınıf kodu yalnız ilk çocuk için geçerlidir.</p>
      <ul className="grid gap-2">
        {liste.map((c) => (
          <li key={c.id ?? 'ilk'} className="flex min-h-[60px] flex-wrap items-center gap-3 rounded-[18px] bg-[#f6eefe] px-3 py-1.5">
            <span className="h-[44px] w-[44px] shrink-0 overflow-hidden rounded-full bg-[#ffd6e4]"><Avatar config={c.avatar ?? DEFAULT_AVATAR} bust still size={44} /></span>
            <span className="min-w-0 flex-1"><b className="block truncate text-[17px] font-semibold">{c.ad}</b><span className="text-[14px] font-medium" style={SOFT}>{altYazi(c)}</span></span>
            {c.id && (sil?.id === c.id ? (
              <span className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-[#b3261e]">Bütün ilerlemesi silinecek.</span>
                <button disabled={bekle} onClick={() => void kaldir(c)} className="min-h-[48px] rounded-full bg-[#c22a4d] px-5 text-[16px] font-semibold text-white disabled:opacity-60">Evet, sil</button>
                <button onClick={() => setSil(null)} className={ACIK}>Vazgeç</button>
              </span>
            ) : <button aria-label={`${c.ad} adlı çocuğu sil`} onClick={() => { sfx('tap'); setNot(''); setSil(c) }} className={ACIK}>Sil</button>)}
          </li>
        ))}
      </ul>
      {form ? (
        <form className="mt-3 grid gap-3" onSubmit={(e) => { e.preventDefault(); void ekle() }}>
          <input autoFocus aria-label="Kardeşin takma adı" placeholder="Takma adı" value={ad} onChange={(e) => { setNot(''); setAd(e.target.value.slice(0, 16)) }} className="min-h-[52px] w-full max-w-[380px] rounded-[16px] border-2 border-[#d9c6f6] bg-white px-4 text-[17px] font-medium" />
          <AdOnerileri oneri={oneri} sec={(o) => { setNot(''); setAd(o) }} />
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Kardeşin sınıfı">
            {([1, 2, 3, 4] as Grade[]).map((g) => <button key={g} type="button" role="radio" aria-checked={sinif === g} onClick={() => { sfx('tap'); setNot(''); setSinif(g) }} className={`${ACIK} ${sinif === g ? '!border-[#6a33d0] !bg-[#6a33d0] text-white' : ''}`}>{g}. sınıf</button>)}
          </div>
          <div className="flex flex-wrap gap-2"><button type="submit" disabled={bekle} className={DUGME}>{bekle ? 'Bekle…' : 'Ekle'}</button><button type="button" onClick={() => { setForm(false); setNot(''); setOneri([]) }} className={ACIK}>Vazgeç</button></div>
        </form>
      ) : liste.length <= EN_COK_KARDES && <button onClick={() => { sfx('tap'); setNot(''); setForm(true) }} className={`${DUGME} mt-3 self-start`}>Kardeş ekle</button>}
      <p role="status" className="pt-2 font-semibold empty:hidden" style={SOFT}>{not}</p>
    </Kart>
  )
}

/** Ayarlar → Haftalık özet: velinin e-postasına haftada bir kısa özet; baştan kapalıdır. Sunucuda kurulmadıysa hiç görünmez */
export function HaftalikOzet({ Kart }: { Kart: (p: { baslik: string; ikon: 'takvim'; children: React.ReactNode }) => React.ReactNode }) {
  const [acik, setAcik] = useState<boolean | null>(null)
  const [not, setNot] = useState('')
  const [bekle, setBekle] = useState(false)
  useEffect(() => { void oku<boolean>('ozet_izni_oku').then((r) => { if (r.ok) setAcik(!!r.veri) }) }, [])
  if (acik === null) return null
  const degistir = async () => {
    if (bekle) return
    sfx('tap'); setBekle(true); setNot('')
    const r = await oku<boolean>('ozet_izni_yaz', { p_acik: !acik })
    setBekle(false)
    if (!r.ok) return setNot(r.hata)
    setAcik(!!r.veri); setNot(r.veri ? 'Açıldı. İlk özet bu haftanın sonunda gelir.' : 'Kapatıldı. Artık e-posta gelmez.')
  }
  return (
    <Kart baslik="Haftalık Özet E-postası" ikon="takvim">
      <p className="mb-3 font-medium" style={SOFT}>Haftada bir, hesabın e-postasına kısa bir özet gelir: kaç gün çalıştı, hangi konu iyi gidiyor, hangisinde zorlanıyor. Çalışılmayan haftada e-posta gelmez.</p>
      <button role="switch" aria-checked={acik} disabled={bekle} onClick={() => void degistir()} className={`self-start ${acik ? ACIK : DUGME}`}>{bekle ? 'Bekle…' : acik ? 'Özeti kapat' : 'Özeti aç'}</button>
      <p role="status" className="pt-2 font-semibold empty:hidden" style={SOFT}>{not}</p>
    </Kart>
  )
}

/** e-postadaki “Artık istemiyorum” bağlantısı (/?ozet-iptal=kod): giriş gerektirmez */
export function OzetIptal({ kod }: { kod: string }) {
  const [durum, setDurum] = useState('Bekleyin…')
  useEffect(() => { void oku<null>('ozet_iptal', { p_kod: kod }).then((r) => setDurum(r.ok ? 'Haftalık özet e-postası kapatıldı. İsterseniz Ebeveyn Paneli → Ayarlar’dan yeniden açabilirsiniz.' : 'Şu an kapatılamadı. İnternet bağlantınızı kontrol edip sayfayı yenileyin.')) }, [kod])
  return (
    <main className="fixed inset-0 grid place-items-center bg-[#f4f0ff] p-4 text-center text-[#1f1a4d]">
      <div className="w-[min(480px,100%)] rounded-[26px] bg-white p-7"><h1 className="mk-display text-[26px] font-semibold">Haftalık özet</h1><p role="status" className="my-5 text-[17px] font-medium">{durum}</p><a href="/" className="inline-block rounded-full bg-[#5b3fd6] px-6 py-3 font-semibold text-white">MentaDers’e git</a></div>
    </main>
  )
}
