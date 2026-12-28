/** Ders şeridinde derse dokununca açılan ön gösterim: uygulamadan gerçek bir örnek soru, üye olmadan çözülür (proje sahibi 2026-12-27; Türkçe okuma, öbür dersler eşleştirme). */
import { useEffect, useRef } from 'react'
import type { SubjectId } from '../../content/types'
import type { DeneAdi } from './Dene'
import { DeneCerceve } from './DeneCerceve'

export const ORNEKLER: Partial<Record<SubjectId, { ne: DeneAdi; ad: string; sinif: string; bitti: string }>> = {
  turkce: { ne: 'turkce', ad: 'Türkçe', sinif: '1. sınıf okuma', bitti: 'Metni okudun, soruları çözdün!' },
  matematik: { ne: 'matematik', ad: 'Matematik', sinif: '3. sınıf eşleştirme', bitti: 'Bütün eşleri buldun!' },
  fen: { ne: 'fen', ad: 'Fen Bilimleri', sinif: '3. sınıf eşleştirme', bitti: 'Bütün eşleri buldun!' },
  hayat: { ne: 'hayat', ad: 'Hayat Bilgisi', sinif: '3. sınıf eşleştirme', bitti: 'Bütün eşleri buldun!' },
}

export function DersOrnegi({ ders, kapat, uyeOl, derseGit }: { ders: SubjectId; kapat: () => void; uyeOl: () => void; derseGit: () => void }) {
  const kutu = useRef<HTMLDialogElement>(null)
  useEffect(() => { if (!kutu.current?.open) kutu.current?.showModal() }, [])
  const o = ORNEKLER[ders]!
  return (
    <dialog ref={kutu} aria-label={`${o.ad} örnek soru`} onCancel={(e) => { e.preventDefault(); kapat() }} onClick={(e) => { if (e.target === e.currentTarget) kapat() }}
      className="m-auto h-[min(860px,calc(100dvh-24px))] max-h-none w-[min(1240px,calc(100vw-24px))] max-w-none overflow-hidden rounded-[clamp(20px,2.2vw,30px)] bg-white p-0 text-[#16265c] backdrop:bg-[#10204a]/70 ks:h-dvh ks:w-screen ks:rounded-none">
      <div className="flex h-full flex-col">
        <div className="flex shrink-0 items-center justify-between gap-3 py-1.5 pl-5 pr-2 ks:py-0">
          <h2 className="mk-display min-w-0 text-[clamp(18px,1.7vw,24px)] leading-tight">{o.ad} <span className="text-[0.82em] text-[#44527f]">{o.sinif}</span></h2>
          <button onClick={kapat} aria-label="Örnek soruyu kapat" className="grid h-12 w-12 shrink-0 place-items-center rounded-full hover:bg-[#fff0e4] ks:h-11 ks:w-11"><svg viewBox="0 0 24 24" width="26" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden><path d="M6 6l12 12M18 6 6 18" /></svg></button>
        </div>
        <div className="relative min-h-0 flex-1">
          <DeneCerceve ne={o.ne} ad="Örnek soru" zemin="/assets/art/backgrounds/bg-forest.webp" bitti={o.bitti} uyeOl={uyeOl} tekrar="Yeniden Çöz" diger={{ ad: `${o.ad} Dersine Git`, ac: derseGit }} cik={kapat} />
        </div>
      </div>
    </dialog>
  )
}
