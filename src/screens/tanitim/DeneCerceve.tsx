/** Tanıtım sayfasında oynanan gerçek oyun/deney penceresi (içi: Dene.tsx). Yaklaşınca yüklenir; bitince ücretsiz üyelik önerilir. */
import { useEffect, useRef, useState } from 'react'
import { sfx } from '../../audio/sfx'
import type { DeneAdi, DeneHaber } from './Dene'

export function DeneCerceve({ ne, ad, zemin, bitti: yazi, uyeOl, diger, tekrar = 'Yeniden Oyna', cik }: { ne: DeneAdi; ad: string; /** yüklenirken görünen resim */ zemin: string; bitti: string; uyeOl: () => void; diger?: { ad: string; ac: () => void }; tekrar?: string; /** içerideki geri düğmesi; verilmezse deneme baştan açılır */ cik?: () => void }) {
  const kok = useRef<HTMLDivElement>(null)
  const [yakin, setYakin] = useState(false)
  const [hazir, setHazir] = useState(false)
  const [bitti, setBitti] = useState(false)
  const [tur, setTur] = useState(0)
  const cikis = useRef(cik)
  cikis.current = cik
  /** dar yerde oyun küçültülür ki düğmeleri sığsın; koşuda pencere en az 620 yüksek sayılır ki yol yassı görünmesin */
  const [olcek, setOlcek] = useState(1)
  useEffect(() => {
    const g = new ResizeObserver(([x]) => { const { width: w, height: h } = x.contentRect; if (w && h) setOlcek(w <= h ? Math.min(1, w / 340) : ne === 'kosu' ? Math.min(h / (h < 400 ? 390 : 620), w / 641) : Math.min(1, h / (w > 1000 ? 700 : 360))) })
    g.observe(kok.current!)
    return () => g.disconnect()
  }, [])
  useEffect(() => {
    const g = new IntersectionObserver(([x]) => { if (x.isIntersecting) { setYakin(true); g.disconnect() } }, { rootMargin: '300px' })
    g.observe(kok.current!)
    return () => g.disconnect()
  }, [])
  useEffect(() => {
    const al = (e: MessageEvent<DeneHaber>) => {
      // gönderen, denemenin adından tanınır: Safari (iPhone, iPad, Mac) `e.source` olarak çerçeveyi değil bu sayfayı verir, o denetimle hiçbir örnek açılmıyordu
      if (e.origin !== location.origin || e.data?.ne !== ne) return
      const h = e.data?.mentaDene
      if (h === 'hazir') setHazir(true)
      if (h === 'bitti') setBitti(true)
      if (h === 'cik' && cikis.current) cikis.current()
      else if (h === 'cik') { setHazir(false); setTur((t) => t + 1) }
    }
    window.addEventListener('message', al)
    return () => window.removeEventListener('message', al)
  }, [ne])
  return (
    <div ref={kok} className="absolute inset-0 overflow-hidden bg-[#cfe5fd]">
      <img src={zemin} alt="" draggable={false} className="absolute inset-0 h-full w-full object-cover" />
      {!hazir && <p role="status" className="mk-display absolute inset-x-0 top-1/2 mx-auto w-max -translate-y-1/2 rounded-full bg-white px-6 py-2.5 text-[18px]">{ad} açılıyor…</p>}
      {yakin && <iframe key={tur} title={ad} src={`/?dene=${ne}`} style={{ width: `${100 / olcek}%`, height: `${100 / olcek}%`, transform: olcek !== 1 ? `scale(${olcek})` : undefined }} className={`absolute left-0 top-0 max-w-none origin-top-left border-0 transition-opacity duration-300 ${hazir ? '' : 'opacity-0'}`} inert={bitti} />}
      {bitti && (
        <div className="absolute inset-0 grid place-items-center overflow-y-auto bg-[#10204a]/60 p-3">
          <div role="status" className="w-full max-w-[470px] rounded-[24px] bg-white px-5 py-[clamp(14px,2vw,24px)] text-center">
            <p className="mk-display text-[clamp(21px,2.1vw,28px)] leading-tight">{yazi}</p>
            <p className="mt-1 text-[clamp(16px,1.25vw,18px)] leading-snug text-[#33406f]">Ücretsiz üye olursan yıldızların ve ilerlemen kaydedilir.</p>
            <div className="mt-3.5 flex flex-wrap justify-center gap-2.5">
              <button onClick={uyeOl} className="mk-tn-dugme min-h-[48px] px-6 text-[18px]">Ücretsiz Üye Ol</button>
              <button onClick={() => { sfx('tap'); setBitti(false); setHazir(false); setTur((t) => t + 1) }} className="mk-tn-cizgi min-h-[48px] px-5 text-[17px]">{tekrar}</button>
              {diger && <button onClick={diger.ac} className="mk-tn-cizgi min-h-[48px] px-5 text-[17px]">{diger.ad}</button>}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
