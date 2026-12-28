/**
 * KİŞİSEL ÇALIŞMA PLANIM (menü → Çalışma Planım; referans: docs/reference/calisma-plani-referans.png).
 * Planı `src/plan/plan.ts` kurar; kutucuklar elle değil, etkinlikler bitince işaretlenir. Menta Plus/Pro özelliğidir:
 * ücretsiz pakette konu durumu görünür, plan ve eksikler kilitlidir.
 */
import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { sfx } from '../audio/sfx'
import { Avatar } from '../characters/Avatar'
import { Modal, PanelDugme } from '../components/SettingsDialog'
import { Obj } from '../components/ui/Obj'
import { etkinlikAc, useKilit } from '../odeme/erisim'
import { sonYazi } from '../odev/odev'
import { DersSimge, HedefSimge, SaatSimge, TakvimResmi, TakvimSimge, UyariSimge, ZilSimge, Dalgalar } from '../plan/PlanCizim'
import { DERS_ADI, gunBitti, haftaBasi, haftaYazi, konuDurumu, konular, PLAN_ODUL, PLAN_SURUM, planBul, planEkle, planKur, siradakiEtkinlik, type HaftaPlani, type PlanTuru } from '../plan/plan'
import { useGame } from '../state/store'

const LACI = '#0b1a63'
const YAZI = '#2b3768'
const GUNLER = [['Pzt', 'Pazartesi'], ['Sal', 'Salı'], ['Çar', 'Çarşamba'], ['Per', 'Perşembe'], ['Cum', 'Cuma']]
const TUR: Record<PlanTuru, string> = { eksik: 'Eksiklerini Tamamla', pekistir: 'Konu Tekrarı', yeni: 'Yeni Etkinlikler' }
const KART = 'relative rounded-[clamp(20px,1.9vw,32px)] bg-white shadow-[0_8px_26px_rgba(60,90,180,0.10)]'
const BASLIK = 'mk-display text-[clamp(20px,1.85vw,32px)] tab:text-[23px] dik:text-[26px] font-extrabold leading-tight'
const yuzde = (x: number) => `%${Math.round(x * 100)}`

export function CalismaPlani() {
  const st = useGame()
  const { grade, planlar, gameResults, go } = st
  const { yeter } = useKilit()
  const acik = yeter('plus')
  const buHafta = haftaBasi()
  const [secili, setSecili] = useState<string | null>(null)
  const [zil, setZil] = useState(false)

  // haftanın planı ilk açılışta bir kez kurulur; sınıf değişince yenilenir
  const simdiki = planBul(planlar, buHafta, grade)
  useEffect(() => {
    if (!grade || simdiki) return
    const s = useGame.getState()
    s.planlarYaz(planEkle(s.planlar, planKur(buHafta, { sinif: grade, gameResults: s.gameResults, sessions: s.sessions, letterIdx: s.letterIdx, zayif: s.zayif })))
  }, [grade, simdiki, buHafta])

  const haftalar = planlar.filter((p) => p.surum === PLAN_SURUM && p.sinif === grade && p.hafta <= buHafta).map((p) => p.hafta).sort()
  const hafta = secili && haftalar.includes(secili) ? secili : buHafta
  const sira = haftalar.indexOf(hafta)
  const plan = planBul(planlar, hafta, grade)
  const durum = useMemo(() => (grade ? konuDurumu(konular({ sinif: grade, gameResults, zayif: st.zayif })) : null), [grade, gameResults, st.zayif])
  if (!grade || !durum) return null

  const odevler = st.odevler.filter((o) => !st.odevSonuc[o.id])
  const eksikler = durum.eksikler.slice(0, 3)
  const planEksik = plan ? plan.gunler.filter((g) => g.tur !== 'yeni').length : 0
  const hedef = plan?.hedef ?? 80
  const kaydir = (n: number) => () => { sfx('tap'); setSecili(haftalar[sira + n]) }

  return (
    <div className="relative flex min-h-full flex-1 flex-col px-[clamp(12px,1.7vw,30px)] pb-[clamp(10px,min(1.300vw,2vh),24px)] pt-[clamp(10px,min(1.200vw,2vh),22px)]" style={{ color: LACI }}>
      <Dalgalar />
      <header className="relative flex flex-wrap items-center gap-x-[clamp(10px,1.4vw,24px)] gap-y-3">
        <TakvimSimge className="w-[clamp(42px,3.500vw,60px)] shrink-0" />
        <div className="min-w-0 flex-1 max-[359px]:[&_h1]:text-[20px]">
          <h1 className="mk-display text-[clamp(23px,2.600vw,46px)] tab:text-[30px] font-extrabold leading-tight">Kişisel Çalışma Planım</h1>
          <p className="text-[clamp(14px,1.45vw,25px)] tab:text-[17px] font-semibold leading-snug" style={{ color: YAZI }}>Eksiklerine göre senin için özel olarak hazırlandı.</p>
        </div>
        <div className="flex items-center gap-[clamp(8px,1.4vw,24px)] max-[700px]:w-full">
          <div className="flex h-[clamp(48px,4vw,66px)] items-center rounded-full bg-white px-1 shadow-[0_5px_16px_rgba(60,90,180,0.12)] max-[700px]:flex-1 max-[700px]:justify-between" role="group" aria-label="Hafta">
            <Ok yon="sol" ad="Önceki hafta" kapali={sira <= 0} bas={kaydir(-1)} />
            <span className="whitespace-nowrap px-1 text-center text-[clamp(16px,1.500vw,26px)] font-extrabold max-[359px]:text-[15px] tab:text-[19px]" aria-live="polite">{haftaYazi(hafta)}</span>
            <Ok yon="sag" ad="Sonraki hafta" kapali={sira < 0 || sira >= haftalar.length - 1} bas={kaydir(1)} />
          </div>
          <button onClick={() => { sfx('tap'); setZil(true) }} aria-label={odevler.length ? `Bildirimler: ${odevler.length} ödevin var` : 'Bildirimler'} className="relative grid h-[clamp(48px,4vw,66px)] w-[clamp(48px,4vw,66px)] shrink-0 place-items-center rounded-full bg-white shadow-[0_5px_16px_rgba(60,90,180,0.12)] transition active:scale-95">
            <ZilSimge />
            {odevler.length > 0 && <span className="absolute -right-1 -top-1 grid h-6 min-w-6 place-items-center rounded-full bg-[#ef4444] px-1 text-[13px] font-black text-white">{odevler.length}</span>}
          </button>
          <button onClick={() => { sfx('tap'); go({ name: 'avatar' }) }} aria-label="Profilim" className="max-[380px]:hidden h-[clamp(48px,4.300vw,72px)] w-[clamp(48px,4.300vw,72px)] shrink-0 overflow-hidden rounded-full bg-[#ffd39a] transition active:scale-95 [&_img]:h-full [&_img]:w-full">
            <Avatar config={st.avatar} bust still size={72} />
          </button>
        </div>
      </header>

      <div className="relative mt-[clamp(10px,min(1.400vw,2.200vh),26px)] grid flex-1 grid-cols-1 dik:grid-cols-2 dik:grid-rows-[auto_1fr_auto] gap-[clamp(10px,min(1.400vw,2.200vh),26px)] min-[700px]:landscape:grid-cols-[1.25fr_1fr] min-[700px]:landscape:grid-rows-[auto_1fr]">
        {/* karşılama */}
        <section className={`${KART} flex items-center gap-[clamp(8px,1.4vw,26px)] p-[clamp(12px,1.300vw,24px)]`}>
          <TakvimResmi className="w-[clamp(104px,min(11.500vw,19vh),230px)] shrink-0 max-[359px]:w-[80px]" />
          <div className="min-w-0">
            <h2 className="mk-display break-words text-[clamp(21px,2.300vw,40px)] tab:text-[27px] font-extrabold leading-tight">Merhaba {st.nickname || 'Kaşif'}!</h2>
            <p className="mt-1 text-[clamp(15px,1.450vw,25px)] tab:text-[18px] font-semibold leading-snug" style={{ color: YAZI }}>
              {durum.genel === null ? 'Bu hafta sınıfının konularıyla başlıyoruz. Etkinlik yaptıkça planın sana göre şekillenecek.'
                : eksikler.length ? 'Son etkinliklerine göre bazı konularda desteğe ihtiyacın var. Bu hafta bu konulara odaklanacağız.'
                  : 'Bütün konularda çok iyi gidiyorsun! Bu hafta yeni konulara geçiyoruz.'}
            </p>
          </div>
        </section>

        {/* konu durumu */}
        <section className={`${KART} flex flex-col p-[clamp(12px,1.300vw,24px)]`}>
          <h2 className={BASLIK}>Konu Durumun</h2>
          <div className="flex flex-1 items-center justify-center gap-[clamp(14px,2.200vw,42px)] max-[359px]:gap-2.5 tab:gap-3">
            <Halka durum={durum} />
            <ul className="flex flex-col gap-[clamp(6px,1vw,18px)] min-w-0 whitespace-nowrap max-[359px]:whitespace-normal max-[359px]:text-[14px] text-[clamp(15px,1.400vw,24px)] tab:text-[16px] font-semibold" style={{ color: YAZI }}>
              {([['#4a9dfb', 'İyi', durum.iyi], ['#ffc857', 'Orta', durum.orta], ['#ff9a3c', 'Geliştirilmeli', durum.gelistir]] as const).map(([r, ad, n]) => (
                <li key={ad} className="flex items-center gap-[0.500em]"><span className="h-[1em] w-[1em] shrink-0 rounded-full" style={{ background: r }} />{ad} ({n} konu)</li>
              ))}
            </ul>
          </div>
        </section>

        {/* haftanın planı */}
        <section className={`${KART} flex flex-col p-[clamp(10px,1.100vw,20px)] dik:col-span-2`} aria-label="Haftalık plan">
          <h2 className={`${BASLIK} mb-[clamp(6px,0.700vw,12px)] flex items-center gap-[clamp(8px,1vw,18px)] px-1`}><HedefSimge className="w-[clamp(30px,2.700vw,46px)]" />{hafta === buHafta ? 'Bu Haftaki Çalışma Planın' : 'O Haftaki Çalışma Planın'}</h2>
          <Kilitli acik={acik} yazi="Haftalık çalışma planın Menta Plus ve Menta Pro’da!">
            <ol className="flex flex-1 flex-col gap-[clamp(6px,0.450vw,8px)]">
              {plan?.gunler.map((_, i) => <Gun key={i} plan={plan} i={i} bugun={hafta === buHafta && (new Date().getUTCDay() + 6) % 7 === i} buHafta={hafta === buHafta} />)}
            </ol>
          </Kilitli>
        </section>

        <div className="flex flex-col gap-[clamp(10px,min(1.400vw,2.200vh),26px)] dik:col-span-2 dik:flex-row [&>*]:dik:w-0 [&>*]:dik:flex-1">
          {/* eksikler */}
          <section className={`${KART} flex flex-1 flex-col p-[clamp(12px,1.200vw,22px)]`}>
            <h2 className={`${BASLIK} mb-[clamp(6px,0.700vw,12px)] flex items-center gap-[clamp(8px,1vw,18px)]`}><UyariSimge className="w-[clamp(30px,2.600vw,44px)]" />Öne Çıkan Eksiklerin</h2>
            <Kilitli acik={acik} yazi="Eksiklerin Menta Plus ile burada!">
              {eksikler.length ? (
                <ul className="flex flex-1 flex-col justify-evenly rounded-[18px] border-2 border-[#f3eef4] bg-[#fffaf8] px-[clamp(10px,1vw,18px)] py-1">
                  {eksikler.map((k, i) => {
                    const kotu = k.basari! < 0.5
                    return (
                      <li key={k.ders + k.ad} className={`flex items-start gap-[clamp(8px,0.900vw,16px)] py-[clamp(5px,min(0.550vw,0.900vh),12px)] ${i ? 'border-t-2 border-[#f0ebf2]' : ''}`}>
                        <span className="mk-display grid h-[clamp(24px,1.800vw,32px)] w-[clamp(24px,1.800vw,32px)] shrink-0 place-items-center rounded-full text-[clamp(15px,1.200vw,21px)] font-black leading-none text-white" style={{ background: kotu ? '#fb5a52' : '#ffb01f' }} aria-hidden>!</span>
                        <div className="min-w-0 flex-1">
                          <p className="text-[clamp(14px,1.200vw,21px)] tab:text-[17px] font-semibold leading-tight" style={{ color: YAZI }}><b className="font-extrabold" style={{ color: LACI }}>{DERS_ADI[k.ders]}</b> – {k.ad}</p>
                          <div className="mt-1 flex items-center gap-3">
                            <span className="h-[clamp(9px,0.800vw,14px)] flex-1 overflow-hidden rounded-full bg-[#e9e8f1]"><span className="block h-full rounded-full" style={{ width: `${Math.max(3, k.basari! * 100)}%`, background: kotu ? '#ff7168' : '#ffb056' }} /></span>
                            <span className="w-[3em] shrink-0 text-right text-[clamp(15px,1.200vw,21px)] font-bold tabular-nums tab:text-[18px]">{yuzde(k.basari!)}</span>
                          </div>
                        </div>
                      </li>
                    )
                  })}
                </ul>
              ) : (
                <p className="grid flex-1 place-items-center rounded-[18px] bg-[#f2f7ff] p-4 text-center text-[clamp(15px,1.250vw,21px)] tab:text-[18px] font-bold" style={{ color: YAZI }}>{durum.genel === null ? 'Birkaç etkinlik yapınca zorlandığın konular burada görünür.' : 'Şu an eksiğin yok. Harikasın!'}</p>
              )}
            </Kilitli>
          </section>

          {/* hedef */}
          <section className="relative flex items-center gap-3 rounded-[clamp(20px,1.900vw,32px)] border-4 border-white bg-[linear-gradient(100deg,#eef3ff,#dfeaff)] px-[clamp(10px,1.100vw,20px)] py-[clamp(8px,min(0.700vw,1.200vh),16px)] shadow-[0_8px_26px_rgba(60,90,180,0.12)]">
            <div className="min-w-0 flex-1">
              <h2 className={`${BASLIK} flex items-center gap-[clamp(8px,0.800vw,14px)]`}><HedefSimge className="w-[clamp(28px,2.500vw,42px)]" />Bu Haftanın Hedefi</h2>
              <p className="mt-1 text-[clamp(15px,1.250vw,22px)] tab:text-[18px] font-semibold leading-snug" style={{ color: YAZI }}>
                {planEksik && acik ? `Eksik olduğun ${planEksik} konuyu tamamlayıp başarı oranını %${hedef}’in üzerine çıkarmak!` : `Planındaki etkinlikleri bitirip başarı oranını %${hedef}’in üzerine çıkarmak!`}
              </p>
            </div>
            <TakvimResmi tek className="w-[clamp(72px,min(6vw,10vh),108px)] shrink-0" />
          </section>
        </div>
      </div>

      {zil && (
        <Modal onClose={() => setZil(false)} label="Bildirimler">
          <h2 className="mk-display mb-3 text-center text-[26px]">Bildirimler</h2>
          {odevler.length ? (
            <ul className="mb-3 flex flex-col gap-2">
              {odevler.map((o) => (
                <li key={o.id}>
                  <button onClick={() => { sfx('whoosh'); setZil(false); go({ name: 'odev', id: o.id }) }} className="flex min-h-[56px] w-full items-center gap-3 rounded-[18px] border-2 border-[#d6e4fd] bg-white px-3 py-2 text-left font-bold">
                    <Obj name="memo" size={34} shadow={false} />
                    <span className="min-w-0 flex-1"><span className="block truncate text-[17px]">{o.baslik}</span><span className="block text-[14px]" style={{ color: YAZI }}>{sonYazi(o.son) || 'Ödevin seni bekliyor'}</span></span>
                  </button>
                </li>
              ))}
            </ul>
          ) : <p className="mb-4 text-center text-[17px] font-bold">Yeni bildirimin yok.</p>}
          <PanelDugme onClick={() => setZil(false)}>Kapat</PanelDugme>
        </Modal>
      )}
    </div>
  )
}

const Ok = ({ yon, ad, kapali, bas }: { yon: 'sol' | 'sag'; ad: string; kapali: boolean; bas: () => void }) => (
  <button onClick={bas} disabled={kapali} aria-label={ad} className="grid h-11 w-11 shrink-0 place-items-center rounded-full disabled:opacity-30 max-[359px]:w-8">
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#2f7fe6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={yon === 'sol' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} /></svg>
  </button>
)

function Gun({ plan, i, bugun, buHafta }: { plan: HaftaPlani; i: number; bugun: boolean; buHafta: boolean }) {
  const g = plan.gunler[i]
  const anahtar = `plan:${plan.hafta}:${i}`
  const alindi = useGame((s) => s.gorevOdul.includes(anahtar))
  const odulAl = useGame((s) => s.gorevOdulAl)
  const bitti = gunBitti(plan, i)
  const yapilan = g.etkinlikler.filter((e) => plan.biten.includes(e)).length
  const ders = DERS_ADI[g.ders]
  return (
    <li className={`flex flex-1 items-center gap-2 rounded-[clamp(14px,1.200vw,20px)] pr-[clamp(6px,0.800vw,14px)] ${bitti ? 'bg-[#eefaf0]' : 'bg-[#f6f8ff]'}`}>
      <button onClick={() => void etkinlikAc(siradakiEtkinlik(plan, i))} aria-current={bugun ? 'date' : undefined}
        aria-label={`${GUNLER[i][1]}${bugun ? ' (bugün)' : ''}: ${ders}, ${g.konu}. ${bitti ? 'Tamamlandı' : `${yapilan}/${g.etkinlikler.length} etkinlik yapıldı, yaklaşık ${g.dk} dakika`}`}
        className="flex min-h-[clamp(56px,min(4.100vw,7.200vh),78px)] min-w-0 flex-1 items-center gap-[clamp(8px,1.300vw,26px)] rounded-[inherit] px-[clamp(5px,0.500vw,9px)] py-[clamp(4px,0.300vw,7px)] text-left transition active:scale-[0.99]">
        <span className={`mk-display grid h-[clamp(42px,3.300vw,58px)] w-[clamp(46px,4.400vw,76px)] shrink-0 place-items-center rounded-[clamp(12px,1vw,18px)] text-[clamp(16px,1.500vw,26px)] tab:text-[19px] dik:text-[21px] font-extrabold ${bugun ? 'bg-[#ffe3c7] text-[#f26a0f]' : 'bg-[#e2edff] text-[#1f5fc0]'}`}>{GUNLER[i][0]}</span>
        <DersSimge ders={g.ders} className="w-[clamp(34px,3.100vw,54px)] shrink-0 max-[359px]:hidden" />
        <span className="min-w-0 flex-1">
          <span className="mk-display block text-[clamp(16px,1.450vw,25px)] tab:text-[20px] dik:text-[23px] font-extrabold leading-tight">{ders}</span>
          <span className="block text-[clamp(13px,1.050vw,19px)] tab:text-[16.5px] dik:text-[19px] font-semibold leading-tight" style={{ color: YAZI }}>{g.konu} – {TUR[g.tur]}</span>
        </span>
        {!bitti && (
          <span className="flex shrink-0 flex-col items-end text-[clamp(14px,1.250vw,22px)] tab:text-[18px] dik:text-[21px] font-semibold leading-tight" style={{ color: YAZI }}>
            <span className="flex items-center gap-1.5 max-[359px]:[&>svg]:hidden"><SaatSimge />{g.dk} dk</span>
            {yapilan > 0 && <span className="text-[0.800em] font-extrabold text-[#1f8a3b]">{yapilan}/{g.etkinlikler.length} bitti</span>}
          </span>
        )}
        <span aria-hidden className={`grid h-[clamp(28px,2.300vw,40px)] w-[clamp(28px,2.300vw,40px)] shrink-0 place-items-center rounded-[clamp(8px,0.700vw,12px)] border-[3px] ${bitti ? 'border-[#35b257] bg-[#35b257]' : 'border-[#a9b8dc] bg-white'}`}>
          {bitti && <svg viewBox="0 0 24 24" width="80%" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.500l5 5 9-11" /></svg>}
        </span>
      </button>
      {bitti && !alindi && buHafta && (
        <button onClick={() => { sfx('correct'); odulAl(anahtar, PLAN_ODUL) }} className="mk-display flex min-h-[44px] shrink-0 items-center gap-1 rounded-full bg-[linear-gradient(180deg,#ff9a3c,#f97316)] px-3 text-[clamp(14px,1.150vw,19px)] font-bold text-white shadow-[0_4px_10px_rgba(242,106,15,0.300)]" aria-label={`Ödülünü al: ${PLAN_ODUL} çiçek`}>
          +{PLAN_ODUL} <Obj name="flower" size={22} shadow={false} />
        </button>
      )}
    </li>
  )
}

function Halka({ durum }: { durum: ReturnType<typeof konuDurumu> }) {
  const n = durum.iyi + durum.orta + durum.gelistir
  const C = 2 * Math.PI * 41
  let bas = 0
  return (
    <div className="relative aspect-square w-[clamp(112px,min(8.800vw,15vh),168px)] tab:w-[128px] shrink-0" role="img" aria-label={durum.genel === null ? 'Henüz sonuç yok' : `Genel başarı ${yuzde(durum.genel)}`}>
      <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden>
        <circle cx="50" cy="50" r="41" fill="none" stroke="#e8edf8" strokeWidth="12" />
        {n > 0 && ([[durum.iyi, '#4a9dfb'], [durum.gelistir, '#ff9a3c'], [durum.orta, '#ffc857']] as const).map(([s, r]) => {
          const uz = (s / n) * C, o = bas
          bas += uz
          return s > 0 && <circle key={r} cx="50" cy="50" r="41" fill="none" stroke={r} strokeWidth="12" strokeDasharray={`${uz} ${C - uz}`} strokeDashoffset={-o} />
        })}
      </svg>
      <div className="absolute inset-0 grid place-content-center text-center" aria-hidden>
        <span className="mk-display text-[clamp(22px,2.150vw,37px)] font-extrabold leading-none">{durum.genel === null ? '–' : yuzde(durum.genel)}</span>
        <span className="mt-1 text-[clamp(11px,0.950vw,16px)] tab:text-[13.5px] font-semibold leading-none" style={{ color: YAZI }}>Genel Başarı</span>
      </div>
    </div>
  )
}

/** ücretsiz pakette içerik bulanık görünür, üstünde Menta Plus kartı durur */
function Kilitli({ acik, yazi, children }: { acik: boolean; yazi: string; children: ReactNode }) {
  const go = useGame((s) => s.go)
  if (acik) return children
  return (
    <div className="relative flex min-h-[170px] flex-1 flex-col overflow-hidden rounded-[18px]">
      <div className="flex flex-1 flex-col opacity-60 blur-[5px]" inert aria-hidden>{children}</div>
      <div className="absolute inset-0 grid place-content-center justify-items-center gap-2 bg-white/45 p-3 text-center">
        <Obj name="crown" size={46} shadow={false} />
        <p className="mk-display max-w-[420px] text-[clamp(17px,1.500vw,25px)] font-extrabold leading-tight">{yazi}</p>
        <button onClick={() => { sfx('tap'); go({ name: 'panel', sekme: 'abonelik' }) }} className="mk-display min-h-[46px] rounded-full bg-[linear-gradient(180deg,#ff8b28,#f86508)] px-6 text-[17px] font-bold text-white shadow-[0_5px_12px_rgba(242,106,15,0.300)] transition active:scale-95">Paketleri gör</button>
      </div>
    </div>
  )
}
