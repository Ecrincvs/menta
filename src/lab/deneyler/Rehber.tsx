/** Menta Rehberi kartı (4. ve 5. deney): konuşma balonu, tilki ve yapılacaklar. Telefonda yalnızca balon + tilki görünür. */
import type { ReactNode } from 'react'
import { Onay } from '../DeneyDuzeni'

export interface Grup { baslik: string; renk: string; maddeler: [boolean, string][] }
export function Rehber({ metin, hata, tilki, gruplar, alt, okunus, koyu }: { metin: string; hata?: boolean; tilki: string; gruplar: Grup[]; alt: ReactNode; /** ekran okuyucuya ilerleme */ okunus: string; /** koyu panel (uzay deneyi) */ koyu?: boolean }) {
  return (
    <aside data-yan aria-label="Menta Rehberi" className={`${koyu ? 'pc:!border-[#46638c] pc:!bg-[#22344f] pc:text-white ks:!border-[#46638c] ks:!bg-[#22344f]' : ''} relative z-10 order-1 pc:absolute pc:bottom-[4%] pc:right-[1.700%] pc:top-[4%] pc:flex pc:w-[clamp(222px,17.500%,440px)] pc:flex-col pc:overflow-hidden pc:rounded-[20px] pc:border-[3px] pc:border-[#f6e0c2] pc:bg-[#fffaf1] pc:shadow-[0_8px_22px_rgba(120,70,30,0.25)] ks:absolute ks:bottom-[4%] ks:right-[1.700%] ks:top-[4%] ks:w-[min(168px,21%)] ks:rounded-[16px] ks:border-2 ks:border-[#f3cfae] ks:bg-[#fffaf1] ks:p-1.5`}>
      <h2 className={`${koyu ? '!text-white' : ''} hidden px-[clamp(12px,1.100vw,26px)] pt-[clamp(8px,0.9vw,20px)] text-[clamp(16px,1.300vw,27px)] font-extrabold text-[#7a4314] pc:block`}>Menta Rehberi</h2>
      <div className="flex items-center gap-1.5 pc:min-h-0 pc:flex-1 pc:flex-col pc:gap-0 pc:border-b-2 pc:border-[#f3d8b8] pc:px-[clamp(10px,0.9vw,22px)] pc:pt-[clamp(6px,0.6vw,14px)] ks:h-full ks:flex-col ks:justify-between">
        <p aria-live="polite" className="order-2 flex text-[#3a2413] min-h-[42px] min-w-0 flex-1 items-center rounded-[16px] border-[2.500px] px-[clamp(9px,0.9vw,20px)] py-1 text-[clamp(13.500px,1.900vw,17px)] font-semibold leading-snug shadow-[0_4px_12px_rgba(140,80,30,0.16)] pc:order-1 pc:min-h-[5.600em] pc:w-full pc:flex-none pc:text-[clamp(13.500px,1.100vw,23px)] ks:order-1 ks:w-full ks:flex-none ks:px-1.5 ks:text-[12.500px]" style={{ borderColor: hata ? '#ff9a5c' : '#f3dcc0', background: hata ? '#fff3ea' : '#fff' }}>{metin}</p>
        <img src={tilki} alt="Menta" draggable={false} className="order-1 h-[clamp(46px,8.500vw,80px)] w-auto shrink-0 pc:order-2 pc:mt-1.5 pc:h-0 pc:min-h-0 pc:flex-1 pc:object-contain pc:object-bottom ks:order-2 ks:h-0 ks:min-h-0 ks:flex-1 ks:object-contain ks:object-bottom" />
      </div>
      <span className="sr-only" role="img" aria-label={okunus} />
      <div className="hidden shrink-0 flex-col gap-[clamp(4px,0.6vw,14px)] px-[clamp(12px,1.100vw,28px)] py-[clamp(7px,0.8vw,20px)] text-[clamp(14px,1.050vw,22px)] font-semibold pc:flex">
        {gruplar.map((g) => (
          <div key={g.baslik} className="border-b-2 border-[#f0dcc4] pb-[clamp(4px,0.5vw,12px)]">
            <h3 className="text-[clamp(13px,1vw,20px)] font-extrabold tracking-wide" style={{ color: g.renk }}>{g.baslik}</h3>
            <ul>{g.maddeler.map(([tamam, ad]) => <li key={ad} className="flex items-start gap-2 py-[1px] leading-snug"><Onay tamam={tamam} /> <span>{ad}</span></li>)}</ul>
          </div>
        ))}
        <p className={`font-bold ${koyu ? 'text-[#ffd27a]' : 'text-[#6b3a12]'}`}>{alt}</p>
      </div>
    </aside>
  )
}
