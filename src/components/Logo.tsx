/**
 * "MentaClass" logosu: tilki başı + lacivert "Menta" + mor "Class" (referans: docs/reference/mentaclass-logo-referans.png)
 * size="ham": yazı boyutunu kapsayıcıdan alır (giriş sayfasındaki ölçülü yerleşim için).
 */
export function Logo({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' | 'panel' | 'ham' }) {
  const fs = size === 'ham' ? '' : size === 'lg' ? 'text-[clamp(34px,4.6vw,60px)]' : size === 'panel' ? 'text-[clamp(17px,1.55vw,24px)]' : size === 'sm' ? 'text-[clamp(20px,2.3vw,28px)]' : 'text-[clamp(21px,2.1vw,30px)]'
  return (
    <div className={`mk-display inline-flex select-none items-center gap-[0.2em] whitespace-nowrap leading-none ${fs}`} aria-label="MentaClass" role="img">
      <img src="/assets/art/logo-tilki.webp" alt="" draggable={false} className="h-[1.7em] w-auto shrink-0" />
      <span aria-hidden>
        <span className="text-[#1f1a4d]">Menta</span>
        <span className="text-[#7b5fe0]">Class</span>
      </span>
    </div>
  )
}
