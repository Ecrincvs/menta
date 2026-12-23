/**
 * KİM GİRİYOR? — aile hesabıyla girişten sonra (veli ve çocuk aynı e-postayı kullanır).
 * Çocuk resmine dokunup oyuna girer; veli 4 haneli şifresiyle Ebeveyn Paneli’ni açar.
 */
import { AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { Avatar } from '../characters/Avatar'
import { Logo } from '../components/Logo'
import { hesaptanCik, Modal } from '../components/SettingsDialog'
import { ParentGate } from '../components/VeliKapisi'
import { evEkrani, useGame } from '../state/store'
import { sfx } from '../audio/sfx'

const K = '/assets/art/giris/katman'
const KART = 'flex min-w-0 flex-col items-center gap-[clamp(6px,1.4vmin,14px)] rounded-[clamp(26px,5vmin,44px)] border-[clamp(4px,0.8vmin,8px)] border-white/85 px-[clamp(8px,2vmin,24px)] pb-[clamp(14px,2.6vmin,28px)] pt-[clamp(14px,3vmin,32px)] text-center shadow-[0_14px_34px_rgba(80,60,150,0.16)] transition hover:-translate-y-1 active:scale-[0.98]'
const RESIM = 'grid aspect-square w-[clamp(96px,30vmin,270px)] max-w-full place-items-center overflow-hidden rounded-full'

export function KimScreen() {
  const { nickname, avatar, grade, go } = useGame()
  const bilgi = useGame((s) => (s.screen.name === 'kim' ? s.screen.bilgi : undefined))
  const [kapi, setKapi] = useState(false)
  return (
    <div className="absolute inset-0 overflow-y-auto overflow-x-hidden bg-[linear-gradient(180deg,#b9cbff_0%,#e3dcfd_38%,#f1e6fd_72%,#e9e4fd_100%)] text-[#1f1a4d]">
      <div aria-hidden className="pointer-events-none fixed inset-0">
        <img src={`${K}/bulut-buyuk.webp`} alt="" className="absolute left-[6%] top-[9%] w-[clamp(110px,15vw,260px)]" />
        <img src={`${K}/bulut-orta.webp`} alt="" className="absolute right-[5%] top-[15%] w-[clamp(80px,11vw,200px)]" />
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[clamp(44px,6vw,92px)] w-full"><path d="M0 62Q230 4 520 52T1010 40Q1250 4 1440 58V120H0Z" fill="#c3dc72" /><path d="M0 92Q300 40 700 82T1440 84V120H0Z" fill="#9cc653" /></svg>
        <img src={`${K}/bitki-sol.webp`} alt="" className="absolute bottom-0 left-0 w-[clamp(90px,14vw,240px)]" />
        <img src={`${K}/bitki-sag.webp`} alt="" className="absolute bottom-0 right-0 w-[clamp(90px,14vw,240px)]" />
      </div>
      <main className="relative mx-auto flex min-h-full w-full max-w-[860px] flex-col items-center justify-center gap-[clamp(10px,2.6vmin,28px)] px-4 py-[clamp(10px,2.4vmin,28px)]">
        <span className="text-[clamp(22px,4vmin,38px)] ks:hidden"><Logo size="ham" /></span>
        <h1 className="mk-display text-center text-[clamp(28px,6vmin,56px)] leading-tight">Kim giriyor?</h1>
        {bilgi && <p role="status" className="max-w-[560px] rounded-[18px] bg-white/90 px-5 py-2.5 text-center text-[16px] font-bold leading-snug">{bilgi}</p>}
        <div className="grid w-full grid-cols-2 gap-[clamp(12px,3vmin,32px)]">
          <button onClick={() => { sfx('whoosh'); useGame.setState({ screen: evEkrani(), history: [] }) }} aria-label={`Çocuk: ${nickname}`} className={`${KART} bg-[#f8f1fd]`}>
            <span className={`${RESIM} bg-[#ffd6e4]`}><Avatar config={avatar} bust still size={270} style={{ width: '100%', height: '100%' }} /></span>
            <span className="mk-display max-w-full truncate text-[clamp(21px,4.4vmin,38px)] leading-tight">{nickname}</span>
            <span className="text-[clamp(15px,2.4vmin,20px)] font-semibold text-[#3f416e]">{grade ? `Çocuk · ${grade}. sınıf` : 'Çocuk'}</span>
          </button>
          <button onClick={() => { sfx('tap'); setKapi(true) }} aria-label="Veli: Ebeveyn Paneli" className={`${KART} bg-[#fdf4ef]`}>
            <span className={`${RESIM} bg-[#fddcc8]`}><img src="/assets/art/giris/uye-veli.webp" alt="" draggable={false} className="h-full w-full object-cover object-[82%_100%]" /></span>
            <span className="mk-display text-[clamp(21px,4.4vmin,38px)] leading-tight">Veli</span>
            <span className="text-[clamp(15px,2.4vmin,20px)] font-semibold text-[#3f416e]">Ebeveyn Paneli</span>
          </button>
        </div>
        <button onClick={() => { sfx('tap'); hesaptanCik() }} className="min-h-[46px] rounded-full border-[1.5px] border-[#cdbbf6] bg-white/85 px-6 text-[16px] font-bold text-[#6a4fd8]">Hesaptan çık</button>
      </main>
      <AnimatePresence>
        {kapi && <Modal onClose={() => setKapi(false)} label="Veli girişi"><ParentGate belirle onPass={() => go({ name: 'parent' })} onCancel={() => setKapi(false)} /></Modal>}
      </AnimatePresence>
    </div>
  )
}
