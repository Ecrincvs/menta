/** Ada sayfasında etkinliklerin altındaki “Konu Tarama Testleri” bölümü */
import { PaketEtiketi } from '../components/PaketUyarisi'
import { taramaAc, taramaKilitli, useErisim } from '../odeme/erisim'
import { MOR, Ok } from '../screens/yolTasarim'
import { useGame } from '../state/store'
import { SORU_SAYISI, testKimligi } from './hesap'
import { testDuzeyi, testSayisi } from './kayit'
import { testYolu } from './yollar'

export function TaramaKartlari({ yolId, adaId }: { yolId: string; adaId: string }) {
  const n = testSayisi(yolId, adaId), yol = testYolu(yolId)
  const taramalar = useGame((s) => s.taramalar), yarim = useGame((s) => s.taramaYarim), rol = useGame((s) => s.rol)
  const erisim = useErisim()
  if (!n || !yol) return null
  const soru = SORU_SAYISI[yol.sinif]
  const siradaki = Array.from({ length: n }, (_, i) => i + 1).find((no) => !taramalar[testKimligi(yolId, adaId, no)])
  return (
    <section aria-label="Konu tarama testleri" className="rounded-[26px] border-[2.5px] border-[#c9b8f3] bg-white p-[clamp(14px,2vw,26px)] shadow-[0_5px_0_#c9b8f3,0_14px_24px_rgba(70,50,140,0.14)]">
      <h2 className="mk-display text-[clamp(21px,2.4vw,30px)] leading-tight">Konu Tarama Testleri</h2>
      <p className="text-[clamp(15px,1.5vw,18px)] font-bold leading-snug text-[#4a4f7a]">Üniteyi ne kadar öğrendin? Her testte {soru} soru var. Süre yok, istediğin soruya dönebilirsin.</p>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2">
        {Array.from({ length: n }, (_, i) => {
          const no = i + 1, id = testKimligi(yolId, adaId, no), k = taramalar[id], y = yarim[id], kilit = taramaKilitli(no, erisim, rol)
          const cevapli = y?.cevaplar.filter((c) => c !== null).length ?? 0
          const alt = y ? `Yarım kaldı: ${cevapli}/${soru} cevaplandı` : k ? `${k.dogru} doğru, ${k.yanlis} yanlış, ${k.bos} boş` : `${testDuzeyi(no)} · ${soru} soru`
          return (
            <li key={no}>
              <button
                onClick={() => void taramaAc(yolId, adaId, no)}
                aria-label={`${no}. Test, ${alt}${kilit ? ', Menta Plus ile açılır' : ''}`}
                className="flex min-h-[76px] w-full items-center gap-3 rounded-[20px] border-2 border-[#dccff5] bg-[#faf7ff] p-3 text-left transition active:scale-[0.98]"
              >
                <span className="mk-display grid h-[50px] w-[50px] shrink-0 place-items-center rounded-[16px] text-[25px] text-white" style={{ background: k ? 'linear-gradient(180deg,#4b9a2b,#3a7d1f)' : MOR }}>{no}</span>
                <span className="min-w-0 flex-1 leading-tight">
                  <span className="mk-display block text-[19px]">{no}. Test</span>
                  <span className="block text-[15px] font-bold text-[#4a4f7a]">{alt}</span>
                </span>
                {kilit ? <PaketEtiketi /> : (
                  <span className={`mk-display flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-full px-3.5 text-[15px] ${no === siradaki || y ? 'text-white' : 'border-2 border-[#cdbbf6] bg-white text-[#4a2fb0]'}`} style={no === siradaki || y ? { background: MOR } : undefined}>
                    {y ? 'Devam et' : k ? 'Yeniden' : 'Başla'} <Ok />
                  </span>
                )}
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
