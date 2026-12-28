/** HATA SINIRI — beklenmedik bir hatada beyaz sayfa yerine açıklama ve “Yeniden yükle” düğmesi. */
import { Component, type ReactNode } from 'react'

const DENENDI = 'mk-yeniden-yukleme'
/** yeni sürüm yayınlanınca eski sayfanın istediği dosya sunucuda kalmaz: sayfa bir kez kendiliğinden yenilenir (döngü olmaz) */
export function yuklemeHatasiniDinle() {
  window.addEventListener('vite:preloadError', () => {
    if (!navigator.onLine) return
    try {
      if (Date.now() - Number(sessionStorage.getItem(DENENDI) ?? 0) < 60_000) return
      sessionStorage.setItem(DENENDI, String(Date.now()))
    } catch {
      return
    }
    location.reload()
  })
}

export class HataSiniri extends Component<{ children: ReactNode }, { hata: boolean }> {
  state = { hata: false }
  static getDerivedStateFromError() {
    return { hata: true }
  }
  componentDidCatch(e: unknown) {
    console.error('[uygulama]', e)
  }
  render() {
    if (!this.state.hata) return this.props.children
    return (
      <div role="alert" className="grid h-full min-h-dvh place-items-center bg-[#dcebfd] p-5 text-center text-[#0f2a52]">
        <div className="flex max-w-[440px] flex-col items-center gap-4 rounded-[28px] bg-white p-7">
          <h1 className="mk-display text-[28px] font-semibold leading-tight">Bir şeyler ters gitti</h1>
          <p className="text-[17px] font-medium leading-snug">{navigator.onLine ? 'Sayfayı yeniden yükle. Kaydedilen ilerlemen silinmez.' : 'İnternet bağlantın yok gibi görünüyor. Bağlanınca sayfayı yeniden yükle. Kaydedilen ilerlemen silinmez.'}</p>
          <button onClick={() => location.assign('/')} className="mk-display min-h-[52px] rounded-full bg-[#1f6fe0] px-8 text-[18px] font-semibold text-white">Yeniden yükle</button>
        </div>
      </div>
    )
  }
}
