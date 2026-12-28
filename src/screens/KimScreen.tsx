/**
 * KİM GİRİYOR? — aile hesabıyla girişten sonra (veli ve çocuk aynı e-postayı kullanır).
 * Tasarım: docs/reference/kim-giriyor-referans.png (1697×927). Ölçüler --u ile: yatay ekranda resmin 1 pikseli, dik ekranda genişliğe göre.
 * Çocuk resmine dokunup oyuna girer; veli resmine dokunan Ebeveyn Paneli’ne girer (şifresiz; proje sahibi 2026-12-28).
 */
import { useEffect, useState } from 'react'
import { cocugaGec } from '../bulut/hesap'
import { cocuklariGetir, useCocuklar } from '../bulut/kardes'
import { DEFAULT_AVATAR } from '../characters/avatarTypes'
import { Avatar } from '../characters/Avatar'
import { Logo } from '../components/Logo'
import { hesaptanCik } from '../components/SettingsDialog'
import { evEkrani, useGame } from '../state/store'
import { sfx } from '../audio/sfx'

const K = '/assets/art/giris/katman'
/** referanstaki n piksel (en az min px) */
const u = (n: number, min = 0) => (min ? `max(${min}px, calc(${n} * var(--u)))` : `calc(${n} * var(--u))`)
const KART = 'flex min-w-0 flex-col items-center border-solid border-white text-center shadow-[0_16px_38px_rgba(96,72,170,0.17)] transition hover:-translate-y-1 active:scale-[0.98]'
const KART_OLCU = { borderWidth: u(6.5, 4), borderRadius: u(52, 24), padding: `${u(32, 12)} ${u(20, 6)} ${u(27, 12)}` }
const RESIM = 'grid aspect-square max-w-full shrink-0 place-items-center overflow-hidden rounded-full'
const AD = { fontSize: u(46, 21), marginTop: u(12, 6), lineHeight: 1.2 }
const ALT = { fontSize: u(25.5, 15), marginTop: u(16, 2), lineHeight: 1.35 }

export function KimScreen() {
  const go = useGame((s) => s.go), acik = useGame((s) => s.cocuk), cocuklar = useCocuklar()
  const [bekle, setBekle] = useState(false)
  const [hata, setHata] = useState('')
  useEffect(() => void cocuklariGetir(), [])
  const gir = async (id: string | null) => {
    if (bekle) return
    sfx('whoosh'); setHata('')
    if (id !== acik) {
      setBekle(true)
      const r = await cocugaGec(id)
      setBekle(false)
      if (!r.ok) return setHata(r.hata ?? 'Geçilemedi.')
    }
    useGame.setState({ screen: evEkrani(), history: [] })
  }
  const cok = cocuklar.length > 1
  const bilgi = useGame((s) => (s.screen.name === 'kim' ? s.screen.bilgi : undefined))
  return (
    <div className="absolute inset-0 overflow-y-auto overflow-x-hidden bg-[linear-gradient(180deg,#c5cffe_0%,#d9d9fd_22%,#e7dffc_49%,#eee6fd_80%,#eee7fd_100%)] text-[#150b42] [--u:calc(100vw/900)] landscape:[--u:min(calc(100vw/1697),calc(100dvh/927))]">
      <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
        <img src={`${K}/bulut-buyuk.webp`} alt="" className="absolute left-[-2.500%] top-[0.8%] w-[clamp(120px,15vw,300px)]" />
        <img src={`${K}/bulut-orta.webp`} alt="" className="absolute right-[-1.500%] top-[7.500%] w-[clamp(84px,12.800vw,250px)]" />
        <svg viewBox="0 0 1697 60" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[clamp(26px,3.500vw,68px)] w-full"><path d="M0 16C240 0 420 14 640 38S1010 46 1200 18S1560 2 1697 15V60H0Z" fill="#c4dc73" /><path d="M0 51C230 37 480 38 740 60H0Z" fill="#9fc854" /></svg>
        <img src={`${K}/bitki-sol.webp`} alt="" className="absolute bottom-0 left-0 w-[clamp(64px,8vw,150px)] -translate-x-[62%]" />
        <img src={`${K}/bitki-sag.webp`} alt="" className="absolute bottom-0 right-0 w-[clamp(84px,9vw,170px)] translate-x-[46%]" />
      </div>
      <main className="relative mx-auto flex min-h-full w-full flex-col items-center justify-center" style={{ maxWidth: `calc(${u(1301)} + 32px)`, padding: `${u(18, 8)} 16px ${u(66, 30)}` }}>
        <span className="ks:hidden" style={{ fontSize: u(42, 24), marginBottom: u(34, 10) }}><Logo size="ham" /></span>
        <h1 className="mk-display text-center" style={{ fontSize: u(63, 28), lineHeight: 1.2, marginBottom: u(32, 10) }}>Kim giriyor?</h1>
        {bilgi && <p role="status" className="max-w-[560px] rounded-[18px] bg-white/90 px-5 py-2.5 text-center text-[16px] font-bold leading-snug" style={{ marginBottom: u(22, 10) }}>{bilgi}</p>}
        {hata && <p role="alert" className="mb-3 rounded-[18px] bg-white px-5 py-2.5 text-center text-[16px] font-semibold text-[#b3261e]">{hata}</p>}
        <div className={`grid w-full grid-cols-2 ${cok ? 'landscape:[grid-template-columns:repeat(var(--n),minmax(0,1fr))]' : ''}`} style={{ gap: u(33, 12), ['--n' as string]: cocuklar.length + 1 }}>
          {cocuklar.map(({ id, ad: nickname, sinif: grade, avatar }) => (
          <button key={id ?? 'ilk'} disabled={bekle} onClick={() => void gir(id)} aria-label={`Çocuk: ${nickname}`} className={`${KART} bg-[#f5eefe]`} style={KART_OLCU}>
            <span className={`${RESIM} bg-[#c3def8]`} style={{ width: u(318, 96) }}><Avatar config={avatar ?? DEFAULT_AVATAR} bust still size={318} style={{ width: '100%', height: '100%' }} /></span>
            {/* uzun takma ad kesilmesin: dar kartta harf sayısına göre küçülür */}
            <span className="flex w-full items-center justify-center [container-type:inline-size]" style={{ marginTop: AD.marginTop, height: `calc(${AD.fontSize} * 1.2)` }}><span className="mk-display block min-w-0 truncate" style={{ lineHeight: AD.lineHeight, fontSize: `min(${AD.fontSize}, max(14px, ${Math.round(1650 / Math.max(6, nickname.length)) / 10}cqw))` }}>{nickname}</span></span>
            <span className="font-semibold" style={ALT}>{grade ? `Çocuk · ${grade}. sınıf` : 'Çocuk'}</span>
          </button>
          ))}
          <button onClick={() => { sfx('tap'); go({ name: 'parent' }) }} aria-label="Veli: Ebeveyn Paneli" className={`${KART} bg-[#fef6f1] ${cok && cocuklar.length % 2 === 0 ? 'portrait:col-span-2 portrait:mx-auto portrait:w-1/2' : ''}`} style={KART_OLCU}>
            <span className={`${RESIM} bg-[#d7d5ed]`} style={{ width: u(318, 96) }}><img src="/assets/art/giris/kim-veli.webp" alt="" draggable={false} className="h-full w-full scale-[1.015] object-cover" /></span>
            <span className="mk-display" style={AD}>Veli</span>
            <span className="font-semibold" style={ALT}>Ebeveyn Paneli</span>
          </button>
        </div>
        <button onClick={() => { sfx('tap'); hesaptanCik() }} className="rounded-full border-[1.5px] border-[#ccc2f4] bg-[#fcf8fe] font-bold text-[#5b3bc4]" style={{ minHeight: u(71, 44), padding: `0 ${u(39, 22)}`, fontSize: u(25, 16), marginTop: u(29, 10) }}>Hesaptan çık</button>
      </main>
    </div>
  )
}
