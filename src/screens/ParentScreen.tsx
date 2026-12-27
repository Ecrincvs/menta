/**
 * EBEVEYN PANELİ (referans: docs/reference/ebeveyn-paneli-referans.png).
 * Geniş ekranda solda menü, telefonda altta sekmeler. Bütün sayılar çocuğun gerçek kayıtlarındandır.
 * Veli ile çocuk aynı hesabı kullanır; panel veli şifresiyle açılır (VeliKapisi.tsx).
 */
import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { Avatar } from '../characters/Avatar'
import { bulutVar } from '../bulut/ayar'
import { Modal } from '../components/SettingsDialog'
import { SinifKarti } from '../components/UyelikKartlari'
import { PinBelirle } from '../components/VeliKapisi'
import { BackButton } from '../components/ui/Controls'
import { Obj } from '../components/ui/Obj'
import { GAMES, gameById } from '../content/games'
import { GRADES } from '../content/grades'
import { SUBJECTS } from '../content/subjects'
import { sfx } from '../audio/sfx'
import { Isilti, KutuResmi } from '../kutu/KutuZemin'
import { konuDurumu, konuSirasi } from '../tarama/hesap'
import { taramaAdi } from '../tarama/ad'
import { uniteYukle } from '../tarama/kayit'
import { mastery } from '../learning/mastery'
import { ODEME_ACIK } from '../odeme/ayar'
import { useKilit } from '../odeme/erisim'
import { PLANLAR, type Plan } from '../odeme/paketler'
import { BADGES, badgesFor } from '../rewards/badges'
import { BEDTIME_OPTIONS, BREAK_OPTIONS, DAILY_OPTIONS, dayKey } from '../state/screenTime'
import { useGame, type SessionLog } from '../state/store'
import { DERS_ADI, gunBitti, planBul } from '../plan/plan'
import { haftaBasi, haftaHedefleri } from './GorevlerSekmesi'

const INK = '#24095e'
const SOFT = '#5f5386'
const DUGME = 'min-h-[48px] rounded-full bg-[linear-gradient(180deg,#8348de,#6a33d0)] px-6 text-[16px] font-extrabold text-white shadow-[0_8px_18px_rgba(107,60,200,0.28)] transition active:scale-95'
const CERCEVE = 'rounded-[clamp(20px,1.7vw,28px)] border-2 border-[#ecdffb] bg-[#fdf9ff] shadow-[0_6px_18px_rgba(120,70,200,0.07)]'

type Sekme = 'ana' | 'hedef' | 'ayar' | 'etkinlik'
type Donem = 'hafta' | 'gecen' | 'hepsi'
const DONEMLER: [Donem, string][] = [['hafta', 'Bu Hafta'], ['gecen', 'Geçen Hafta'], ['hepsi', 'Bugüne Kadar']]

const SKILL_LABELS: Record<string, string> = {
  'turkce.ses.ilkses': 'Ses farkındalığı (ilk/son ses)',
  'mat.toplama': 'Toplama ve çıkarma (somut)',
}
const beceriAdi = (k: string) => SKILL_LABELS[k] ?? GAMES.find((g) => g.skill === k)?.title ?? (k === 'soru-kutusu' ? 'Soru Kutusu' : k)

/** `gun` (YYYY-AA-GG) + n gün */
const gunEkle = (gun: string, n: number) => new Date(new Date(`${gun}T00:00:00Z`).getTime() + n * 86400000).toISOString().slice(0, 10)
const aralik = (ss: SessionLog[], bas: string, son: string) => ss.filter((s) => s.date.slice(0, 10) >= bas && s.date.slice(0, 10) < son)
const toplam = (ss: SessionLog[], f: (s: SessionLog) => number) => ss.reduce((a, s) => a + f(s), 0)
const sureYaz = (dk: number) => (dk >= 60 ? `${Math.floor(dk / 60)} sa${dk % 60 ? ` ${dk % 60} dk` : ''}` : `${dk} dk`)
const yuzde = (x: number) => `%${Math.round(x * 100)}`
function zamanYaz(tarih: string) {
  const d = new Date(tarih)
  const fark = Math.round((new Date(new Date().toDateString()).getTime() - new Date(d.toDateString()).getTime()) / 86400000)
  const saat = d.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })
  return `${fark === 0 ? 'Bugün' : fark === 1 ? 'Dün' : d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' })}, ${saat}`
}

export function ParentScreen() {
  const go = useGame((s) => s.go)
  const misafir = useGame((s) => s.misafir)
  const [sekme, setSekme] = useState<Sekme>('ana')
  const kaydir = useRef<HTMLElement>(null)
  const ac = (s: Sekme) => { sfx('tap'); setSekme(s); kaydir.current?.scrollTo({ top: 0 }) }
  const menu: { ad: string; ikon: IkonAdi; aktif?: boolean; ac: () => void }[] = [
    { ad: 'Ana Sayfa', ikon: 'ev', aktif: sekme === 'ana' || sekme === 'etkinlik', ac: () => ac('ana') },
    { ad: 'Hedefler', ikon: 'hedef', aktif: sekme === 'hedef', ac: () => ac('hedef') },
    ...(ODEME_ACIK ? [{ ad: 'Abonelik', ikon: 'kart' as const, ac: () => { sfx('tap'); go({ name: 'panel', sekme: 'abonelik' }) } }] : []),
    { ad: 'Ayarlar', ikon: 'ayar', aktif: sekme === 'ayar', ac: () => ac('ayar') },
  ]

  return (
    <div className="absolute inset-0 flex bg-[#f9f2fe]" style={{ color: INK }}>
      <aside className="relative hidden w-[clamp(190px,15.6vw,280px)] shrink-0 flex-col overflow-hidden border-r-2 border-[#efe3fb] bg-[#fbf6fe] pc:flex">
        <p className="mk-display relative mx-auto mb-[clamp(24px,4vh,52px)] mt-[clamp(20px,3.4vh,34px)] text-[clamp(25px,2.2vw,38px)] leading-none" role="img" aria-label="MentaDers">
          Menta<span className="text-[#8a55ea]">Ders</span>
          <Isilti className="-right-[0.7em] -top-[0.5em] w-[0.7em]" />
        </p>
        <nav className="relative z-10 flex flex-col gap-[clamp(4px,1vh,12px)] px-[6%]" aria-label="Ebeveyn menüsü">
          {menu.map((m) => (
            <button key={m.ad} onClick={m.ac} aria-current={m.aktif ? 'page' : undefined} className={`flex min-h-[clamp(48px,6.2vh,60px)] items-center gap-[clamp(12px,1.4vw,24px)] rounded-full px-[10%] text-left text-[clamp(16px,1.25vw,21px)] font-bold ${m.aktif ? 'bg-[#eadafd] text-[#5a21b6]' : 'hover:bg-white'}`}>
              <Ikon ad={m.ikon} renk={m.aktif ? '#8040e0' : '#7d68a8'} className="w-[1.6em] shrink-0" />
              {m.ad}
            </button>
          ))}
        </nav>
        <svg aria-hidden viewBox="0 0 260 200" className="absolute inset-x-0 bottom-0 w-full"><path d="M0 12Q24 14 36 30Q58-8 88 6Q116 20 112 52Q150 60 150 200H0Z" fill="#f0e4fd" /><path d="M0 128Q92 118 134 172Q200 140 260 184V200H0Z" fill="#e2d0fb" /></svg>
        <KutuResmi ad="kitaplar" className="absolute bottom-[clamp(38px,4vw,62px)] left-[12%] w-[76%] [@media(max-height:560px)]:hidden" />
      </aside>

      <main ref={kaydir} className="relative min-w-0 flex-1 overflow-y-auto overflow-x-hidden">
        <div className="mx-auto flex w-full max-w-[1500px] flex-col gap-[clamp(10px,1.1vw,18px)] px-[clamp(12px,1.8vw,30px)] pb-[104px] pt-[clamp(8px,0.8vw,14px)] pc:pb-6 ks:pb-[72px]">
          <header className="flex items-center gap-[clamp(10px,1vw,18px)]">
            <BackButton onClick={sekme === 'etkinlik' ? () => ac('ana') : undefined} />
            <span className="hidden h-[clamp(52px,4.3vw,72px)] w-[clamp(52px,4.3vw,72px)] shrink-0 place-items-center rounded-full bg-[#eadafd] min-[480px]:grid"><Ikon ad="aile" renk="#8a4df0" className="w-[62%]" /></span>
            <div className="min-w-0">
              <h1 className="mk-display text-[clamp(23px,2.1vw,36px)] leading-tight">Ebeveyn Paneli</h1>
              <p className="text-[clamp(13px,1.15vw,19px)] font-semibold leading-snug" style={{ color: SOFT }}>Çocuğunuzun öğrenme yolculuğunu buradan takip edebilirsiniz.</p>
            </div>
          </header>
              {sekme === 'ana' && <AnaSayfa tumu={() => ac('etkinlik')} />}
              {sekme === 'hedef' && <Hedefler />}
              {sekme === 'etkinlik' && <Etkinlikler />}
              {sekme === 'ayar' && <ScreenTimeSection />}
              {sekme === 'ayar' && <>{!misafir && <Baglar />}<Sifirla /></>}
        </div>
      </main>

      <nav className="absolute inset-x-0 bottom-0 z-20 flex justify-around border-t-2 border-[#ecdffb] bg-[#fdf9ff] px-2 pb-[max(8px,env(safe-area-inset-bottom))] pt-2 shadow-[0_-6px_20px_rgba(120,70,200,0.08)] pc:hidden ks:pb-[max(4px,env(safe-area-inset-bottom))] ks:pt-1" aria-label="Ebeveyn menüsü">
        {menu.map((m) => (
          <button key={m.ad} onClick={m.ac} aria-current={m.aktif ? 'page' : undefined} className={`flex min-h-[58px] min-w-0 max-w-[150px] flex-1 flex-col items-center justify-center gap-1 rounded-[18px] text-[clamp(12px,3.2vw,15px)] font-bold leading-none ks:min-h-[46px] ks:flex-row ks:gap-2 ks:text-[14px] ${m.aktif ? 'bg-[#eadafd] text-[#5a21b6]' : ''}`}>
            <Ikon ad={m.ikon} renk={m.aktif ? '#8040e0' : '#7d68a8'} className="w-[24px]" />
            {m.ad}
          </button>
        ))}
      </nav>
    </div>
  )
}

/* ================================ AİLE HESABI ================================ */
function VeliSifresi() {
  const [acik, setAcik] = useState(false)
  const [not, setNot] = useState('')
  return (
    <Kart baslik="Veli Şifresi" ikon="aile">
      <p className="mb-3 font-semibold" style={{ color: SOFT }}>Bu panel 4 haneli veli şifresiyle açılır. Çocuğunuz aynı hesapla oynar, şifreyi bilmeden süre sınırını değiştiremez.</p>
      <button onClick={() => { sfx('tap'); setNot(''); setAcik(true) }} className={DUGME}>Veli şifresini değiştir</button>
      {not && <p role="status" className="mt-2 font-bold text-[#17632b]">{not}</p>}
      {acik && <Modal onClose={() => setAcik(false)} label="Veli şifresi"><PinBelirle onTamam={() => { setAcik(false); setNot('Yeni veli şifresi kaydedildi.') }} onCancel={() => setAcik(false)} /></Modal>}
    </Kart>
  )
}

/** veli şifresi + öğretmenin sınıfı */
const Baglar = () => (
  <div className="grid grid-cols-1 items-start gap-[clamp(10px,1.3vw,22px)] min-[900px]:grid-cols-2">
    <VeliSifresi />
    {bulutVar && <Kart baslik="Sınıfım" ikon="kitap"><SinifKarti /></Kart>}
  </div>
)

/* ================================ ANA SAYFA ================================ */
function AnaSayfa({ tumu }: { tumu: () => void }) {
  const st = useGame()
  const [donem, setDonem] = useState<Donem>('hafta')
  const sinif = st.grade
  const dersler = SUBJECTS.filter((s) => sinif && s.grades.includes(sinif))
  const buHafta = haftaBasi()
  const bas = donem === 'gecen' ? gunEkle(buHafta, -7) : buHafta
  const hafta = aralik(st.sessions, bas, gunEkle(bas, 7))
  const secili = donem === 'hepsi' ? st.sessions : hafta
  const onceki = aralik(st.sessions, gunEkle(bas, -7), bas)
  // kayıt son 100 oturumla sınırlı: önceki hafta eksik kalmış olabilir → o zaman fark gösterilmez
  const farkVar = donem !== 'hepsi' && onceki.length > 0 && !(st.sessions.length >= 100 && st.sessions[0].date.slice(0, 10) >= gunEkle(bas, -7))
  const etkinlik = donem === 'hepsi' ? Math.max(secili.length, Object.values(st.gameResults).reduce((a, r) => a + r.plays, 0)) : secili.length
  const yildiz = donem === 'hepsi' ? st.stars : toplam(secili, (s) => s.stars)
  const hedefler = haftaHedefleri(donem === 'hepsi' ? aralik(st.sessions, buHafta, gunEkle(buHafta, 7)) : hafta, dersler)
  const hedefOran = hedefler.reduce((a, h) => a + h.ilerleme / h.hedef, 0) / hedefler.length
  const gunler = Array.from({ length: 7 }, (_, i) => Math.round(toplam(aralik(st.sessions, gunEkle(bas, i), gunEkle(bas, i + 1)), (s) => s.seconds) / 60))
  const bugunSira = donem === 'gecen' ? 6 : (new Date().getUTCDay() + 6) % 7
  const son = [...st.sessions].reverse().slice(0, 3)
  const rozetler = badgesFor(sinif)
  const kazanilan = BADGES.filter((b) => st.badges[b.id]).sort((a, b) => st.badges[b.id].localeCompare(st.badges[a.id])).slice(0, 4)
  const gosterilen = [...kazanilan, ...rozetler.filter((b) => !st.badges[b.id])].slice(0, 5)

  return (
    <>
      <section className="relative overflow-hidden rounded-[clamp(20px,1.7vw,28px)] bg-[linear-gradient(100deg,#eee0fd,#f4eafe_60%,#ecdefd)] px-[clamp(16px,2.2vw,38px)] py-[clamp(14px,1.4vw,24px)] pr-[clamp(130px,30vw,500px)]">
        <svg aria-hidden viewBox="0 0 300 90" className="absolute bottom-0 right-0 w-[clamp(130px,26vw,430px)]"><path d="M0 90Q40 10 110 40Q170 0 300 50V90Z" fill="#e4d3fb" /></svg>
        <div className="absolute bottom-0 right-[clamp(8px,4vw,70px)] w-[clamp(108px,17.5vw,300px)]"><Isilti className="-left-[8%] -top-[6%] w-[15%] -scale-x-100" /><KutuResmi ad="kitaplar" className="w-full" /></div>
        <h2 className="mk-display relative z-10 text-[clamp(23px,2.5vw,42px)] leading-tight">Merhaba,</h2>
        <p className="relative z-10 text-[clamp(14px,1.35vw,22px)] font-semibold leading-snug" style={{ color: SOFT }}>Çocuğunuzun öğrenme ilerlemesini aşağıda görebilirsiniz.</p>
      </section>

      <div className="flex flex-wrap items-center gap-[clamp(8px,1.3vw,22px)]">
        <div className={`${CERCEVE} flex min-h-[60px] min-w-0 flex-[1_1_130px] max-[345px]:basis-full items-center gap-3 !rounded-full py-1 pl-3 pr-3 min-[560px]:max-w-[320px]`}>
          <span className="h-[52px] w-[52px] shrink-0 overflow-hidden rounded-full bg-[#ffd6e4]"><Avatar config={st.avatar} bust still size={52} /></span>
          <span className="min-w-0"><span className="block truncate text-[clamp(16px,1.3vw,21px)] font-extrabold leading-tight">{st.nickname || 'Kaşif'}</span><span className="block text-[14px] font-semibold leading-tight" style={{ color: SOFT }}>{GRADES.find((g) => g.grade === sinif)?.label ?? 'Sınıf seçilmedi'}</span></span>
        </div>
        <label className={`${CERCEVE} relative flex min-h-[60px] flex-[1_1_156px] items-center gap-2 !rounded-full pl-3 min-[560px]:max-w-[290px] min-[560px]:gap-3 min-[560px]:pl-4`}>
          <Ikon ad="takvim" renk="#7d68a8" className="w-[26px] shrink-0 max-[380px]:w-[20px]" />
          <span className="sr-only">Dönem</span>
          <select value={donem} onChange={(e) => setDonem(e.target.value as Donem)} className="min-h-[52px] w-full cursor-pointer appearance-none truncate rounded-full bg-transparent pr-7 text-[clamp(15px,1.2vw,19px)] font-extrabold">
            {DONEMLER.map(([id, ad]) => <option key={id} value={id}>{ad}</option>)}
          </select>
          <svg viewBox="0 0 20 20" className="pointer-events-none absolute right-3 w-[16px]" aria-hidden><path d="M4 7l6 6 6-6" fill="none" stroke="#7d68a8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </label>
      </div>

      <div className="grid grid-cols-2 gap-[clamp(8px,1.1vw,20px)] min-[900px]:grid-cols-4 ks:grid-cols-4">
        <Sayi ikon="kitap" renk="#8a4df0" zemin="#fdedfb" kutu="#f0dffd" ad="Tamamlanan Etkinlik" deger={etkinlik.toLocaleString('tr-TR')} fark={farkVar ? etkinlik - onceki.length : 0} />
        <Sayi ikon="yildiz" renk="#ffb01f" zemin="#fff6e8" kutu="#fdeed6" ad="Kazanılan Yıldız" deger={yildiz.toLocaleString('tr-TR')} fark={farkVar ? yildiz - toplam(onceki, (s) => s.stars) : 0} />
        <Sayi ikon="saat" renk="#3b8df5" zemin="#ebf0fe" kutu="#dce7fd" ad={donem === 'hepsi' && st.sessions.length >= 100 ? 'Süre (son 100 etkinlik)' : 'Toplam Çalışma Süresi'} deger={sureYaz(Math.round(toplam(secili, (s) => s.seconds) / 60))} />
        <Sayi ikon="hedef" renk="#f5426c" zemin="#fdebf6" kutu="#fedbe9" ad={donem === 'hepsi' ? 'Bu Haftaki Hedef' : 'Hedef Tamamlama'} deger={yuzde(hedefOran)} />
      </div>

      <div className="grid grid-cols-1 gap-[clamp(10px,1.3vw,22px)] min-[900px]:grid-cols-[minmax(0,1fr)_minmax(0,1.14fr)]">
        <Kart baslik="Derslere Göre İlerleme" ikon="cubuk" gerek="pro" not="Doğru cevap oranı">
          <ul>
            {dersler.map((d) => {
              const ss = secili.filter((s) => gameById(s.gameId)?.subject === d.id)
              const oran = ss.length ? toplam(ss, (s) => s.accuracy) / ss.length : 0
              return (
                <li key={d.id} className="flex min-h-[46px] items-center gap-[clamp(8px,1vw,16px)] border-t-2 border-[#f3e9fc]">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[11px]" style={{ background: d.pastel }}><Obj name={d.icon} size={24} shadow={false} /></span>
                  <span className="w-[clamp(84px,8.4vw,140px)] shrink-0 text-[clamp(14px,1.1vw,18px)] font-bold leading-tight">{d.short}</span>
                  <Cubuk oran={oran} ad={d.short} />
                  <span className="w-[46px] shrink-0 text-right text-[clamp(14px,1.1vw,18px)] font-extrabold tabular-nums">{ss.length ? yuzde(oran) : '–'}</span>
                </li>
              )
            })}
          </ul>
        </Kart>
        <Kart baslik="Haftalık Çalışma Süresi" ikon="grafik" gerek="plus" not={donem === 'gecen' ? 'Geçen hafta' : 'Bu hafta'}>
          <Grafik key={donem} dakikalar={gunler} sonGun={bugunSira} />
        </Kart>
        <Kart baslik="Son Etkinlikler" ikon="saat" dugme={{ ad: 'Tümünü Gör', ac: tumu }}>
          {son.length === 0 ? <Bos>Henüz tamamlanan etkinlik yok.</Bos> : (
            <ul className="flex flex-col gap-2">
              {son.map((s, i) => (
                <li key={s.date + i} className="flex min-h-[46px] items-center gap-[clamp(10px,1.4vw,24px)] rounded-[14px] bg-[#f6eefe] px-[clamp(10px,1.2vw,20px)] py-1.5">
                  <Ikon ad="tik" renk="#4fb50c" className="w-[28px] shrink-0" />
                  <span className="min-w-0 flex-1 text-[clamp(14px,1.1vw,18px)] font-bold leading-tight">{s.gameId === 'soru-kutusu' ? 'Soru Kutusu' : s.gameId.startsWith('tarama:') ? taramaAdi(s.gameId.slice(7)) : (gameById(s.gameId)?.title ?? 'Etkinlik')}</span>
                  <span className="shrink-0 text-[clamp(13px,1.05vw,17px)] font-semibold" style={{ color: SOFT }}>{zamanYaz(s.date)}</span>
                </li>
              ))}
            </ul>
          )}
        </Kart>
        <Kart baslik="Rozetler ve Başarımlar" ikon="kupa" dugme={{ ad: 'Tüm Rozetleri Gör', ac: () => { sfx('tap'); st.go({ name: 'hazine', tab: 'rozet' }) } }}>
          <ul className="flex justify-around gap-2">
            {gosterilen.map((b, i) => {
              const var_ = !!st.badges[b.id]
              return (
                <li key={b.id} className={`flex min-w-0 flex-1 flex-col items-center gap-1.5 text-center ${i > 2 ? 'max-[479px]:hidden' : ''}`}>
                  <span className="relative grid h-[clamp(58px,4.8vw,80px)] w-[clamp(58px,4.8vw,80px)] place-items-center rounded-[24px]" style={{ background: var_ ? ['#fdeed6', '#fedbe9', '#dcebfd', '#eedffd'][i % 4] : '#f0ebf7' }}>
                    <Obj name={b.icon} size="60%" shadow={false} gri={!var_} />
                    {!var_ && <Ikon ad="kilit" renk="#8f83ac" className="absolute -bottom-1 -right-1 w-[24px] rounded-full bg-white p-[3px]" />}
                  </span>
                  <span className="text-[clamp(13px,1vw,17px)] font-bold leading-tight" style={{ color: var_ ? INK : SOFT }}>{b.title}</span>
                </li>
              )
            })}
          </ul>
        </Kart>
      </div>
    </>
  )
}

/** çocuğun bu haftaki çalışma planı (çocuk planını ilk açtığında kurulur) */
function PlanKarti() {
  const plan = useGame((s) => planBul(s.planlar, haftaBasi(), s.grade))
  const biten = plan?.gunler.filter((_, i) => gunBitti(plan, i)).length ?? 0
  return (
    <Kart baslik="Haftalık Çalışma Planı" ikon="takvim" gerek="plus" not={plan && `${biten} / ${plan.gunler.length} gün tamamlandı`}>
      {!plan ? <Bos>Çocuğunuz Çalışma Planım sayfasını açınca bu haftanın planı burada görünür.</Bos> : (
        <ul className="flex flex-col gap-2">
          {plan.gunler.map((g, i) => {
            const n = g.etkinlikler.filter((e) => plan.biten.includes(e)).length
            return (
              <li key={i} className="flex items-center gap-3 rounded-[14px] bg-[#f6eefe] px-4 py-2.5 font-semibold">
                <b className="w-[2.6em] shrink-0">{['Pzt', 'Sal', 'Çar', 'Per', 'Cum'][i]}</b>
                <span className="min-w-0 flex-1"><b>{DERS_ADI[g.ders]}</b>: {g.konu}</span>
                <span className={`shrink-0 text-[14px] ${n === g.etkinlikler.length ? 'font-extrabold text-[#3f8f0c]' : ''}`}>{n === g.etkinlikler.length ? 'Bitti ✓' : `${n}/${g.etkinlikler.length}`}</span>
              </li>
            )
          })}
        </ul>
      )}
    </Kart>
  )
}

/** son çözülen konu tarama testleri: doğru/yanlış/boş ve tekrar isteyen konular */
function TaramaKarti() {
  const taramalar = useGame((s) => s.taramalar)
  const son = Object.entries(taramalar).sort(([, a], [, b]) => b.tarih.localeCompare(a.tarih)).slice(0, 5)
  const [adlar, setAdlar] = useState<Record<string, string>>({})
  const birimler = [...new Set(son.map(([id]) => id.replace(/-\d+$/, '')))].join()
  useEffect(() => {
    let acik = true
    // konu adları soru bankasındadır; yalnız bu kart açılınca okunur
    void Promise.all(birimler.split(',').filter(Boolean).map(async (b) => {
      const [yol, ada] = b.split('-')
      return Object.entries((await uniteYukle(yol, ada))?.konular ?? {}).map(([k, x]) => [`${b}|${k}`, x.ad])
    })).then((l) => { if (acik) setAdlar(Object.fromEntries(l.flat())) }).catch(() => {})
    return () => { acik = false }
  }, [birimler])
  return (
    <Kart baslik="Konu Tarama Testleri" ikon="tik" not={son.length ? 'Son çözülen testler' : undefined}>
      {!son.length ? <Bos>Çocuğunuz ünite sonundaki testleri çözünce sonuçlar ve tekrar edilmesi gereken konular burada görünür.</Bos> : (
        <ul className="flex flex-col gap-2">
          {son.map(([id, k]) => {
            const zayif = konuSirasi(k).filter(([, x]) => konuDurumu(x) !== 'tamam').map(([ad]) => adlar[`${id.replace(/-\d+$/, '')}|${ad}`]).filter(Boolean)
            return (
              <li key={id} className="rounded-[14px] bg-[#f6eefe] px-4 py-2.5 font-semibold">
                <p className="flex items-baseline justify-between gap-3"><b className="min-w-0">{taramaAdi(id)}</b><span className="shrink-0 text-[14px]" style={{ color: SOFT }}>{zamanYaz(k.tarih)}</span></p>
                <p className="tabular-nums">{k.dogru} doğru · {k.yanlis} yanlış · {k.bos} boş</p>
                {zayif.length > 0 && <p className="text-[15px]" style={{ color: SOFT }}>Tekrar edilecek konular: {zayif.join(', ')}</p>}
              </li>
            )
          })}
        </ul>
      )}
    </Kart>
  )
}

/* ================================ HEDEFLER ================================ */
function Hedefler() {
  const st = useGame()
  const dersler = SUBJECTS.filter((s) => st.grade && s.grades.includes(st.grade))
  const hafta = haftaBasi()
  const hedefler = haftaHedefleri(aralik(st.sessions, hafta, gunEkle(hafta, 7)), dersler)
  const beceriler = Object.entries(st.skills).map(([key, stat]) => ({ key, stat, m: mastery(stat) }))
  const zor = beceriler.filter((r) => r.stat.needsReview || (r.stat.attempts >= 6 && r.m < 0.5))
  return (
    <div className="grid grid-cols-1 items-start gap-[clamp(10px,1.3vw,22px)] min-[900px]:grid-cols-2">
      <Kart baslik="Haftalık Hedefler" ikon="hedef">
        <ul className="flex flex-col gap-3">
          {hedefler.map((h) => (
            <li key={h.id}>
              <p className="flex justify-between gap-3 font-bold"><span>{h.is}</span><span className="shrink-0 tabular-nums">{h.ilerleme}/{h.hedef}</span></p>
              <div className="mt-1 flex"><Cubuk oran={h.ilerleme / h.hedef} ad={h.ad} /></div>
            </li>
          ))}
        </ul>
      </Kart>
      <PlanKarti />
      <TaramaKarti />
      <Kart baslik="Soru Kutusu" ikon="kutu" not={`${st.soruKutusu.length} soru bekliyor · ${st.kutuOgrenilen} soru öğrenildi`}>
        <p className="mb-3 font-semibold" style={{ color: SOFT }}>Yanlış yapılan sorular burada birikir. Benzerleri iki kez doğru çözülünce soru kutudan çıkar.</p>
        <ul className="flex flex-col gap-2">
          {[...st.soruKutusu].sort((a, b) => b.yanlis - a.yanlis).slice(0, 6).map((k) => (
            <li key={k.id} className="flex items-center gap-3 rounded-[14px] bg-[#f6eefe] px-4 py-2.5 font-semibold">
              <span className="min-w-0 flex-1"><b>{gameById(k.gameId)?.title}</b>: {k.q.prompt}</span>
              <span className="shrink-0 text-[14px]" style={{ color: SOFT }}>{k.yanlis} yanlış</span>
            </li>
          ))}
        </ul>
      </Kart>
      <Kart baslik="Beceri Ustalığı" ikon="yildiz" gerek="pro">
        {beceriler.length === 0 && <Bos>Birkaç etkinlik yapıldıktan sonra burada görünecek.</Bos>}
        <ul className="flex max-h-[420px] flex-col gap-3 overflow-y-auto pr-1">
          {beceriler.map((r) => (
            <li key={r.key}>
              <p className="flex justify-between gap-3 font-bold"><span>{beceriAdi(r.key)}</span><span className="shrink-0 text-[14px]" style={{ color: SOFT }}>{r.stat.correct}/{r.stat.attempts} doğru · {yuzde(r.m)}</span></p>
              <div className="mt-1 flex"><Cubuk oran={r.m} ad={beceriAdi(r.key)} /></div>
            </li>
          ))}
        </ul>
      </Kart>
      <Kart baslik="Zorlanılan Konular ve Öneriler" ikon="ampul" gerek="pro">
        {zor.length === 0 ? (
          <p className="font-bold text-[#3f8f0c]">Şu an belirgin bir zorlanma görünmüyor. Harika gidiyor!</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {zor.map((r) => (
              <li key={r.key} className="rounded-[14px] bg-[#fff1e3] p-3 font-semibold">
                <b>{beceriAdi(r.key)}</b>: son denemelerde zorlanıyor. Uygulama bu konuyu yeniden anlatıp daha kolay sorularla devam edecek. Evde de kısa tekrar önerilir
                {r.key.startsWith('mat') ? ' (ör. masadaki nesneleri birlikte sayma).' : ' (ör. konuyla ilgili birlikte konuşma).'}
              </li>
            ))}
          </ul>
        )}
        <p className="mt-3 text-[14px] font-semibold" style={{ color: SOFT }}>
          Önerilen kullanım: günde 15–20 dakika. {ODEME_ACIK ? 'Uygulamada reklam ve açık sohbet yoktur. Abonelik isteğe bağlıdır; “Abonelik” sayfasından yönetilir.' : 'Uygulamada reklam, sohbet veya uygulama içi satın alma yoktur.'}
        </p>
      </Kart>
    </div>
  )
}

function Etkinlikler() {
  const sonuc = useGame().gameResults
  const liste = GAMES.filter((g) => g.available && sonuc[g.id])
  return (
    <Kart baslik="Bütün Etkinlikler" ikon="kitap" gerek="pro" not={`${liste.length} etkinlik`}>
      {liste.length === 0 && <Bos>Henüz tamamlanan etkinlik yok.</Bos>}
      <ul className="grid gap-2 min-[700px]:grid-cols-2">
        {liste.map((g) => {
          const r = sonuc[g.id]
          return (
            <li key={g.id} className="flex items-center gap-3 rounded-[14px] bg-[#f6eefe] p-2.5">
              <Obj name={g.icon} size={38} shadow={false} />
              <div className="min-w-0"><p className="font-extrabold leading-tight">{g.title}</p><p className="text-[14px] font-semibold" style={{ color: SOFT }}>{r.plays} kez yapıldı · en iyi {r.best}★ · son başarı {yuzde(r.lastAccuracy)}</p></div>
            </li>
          )
        })}
      </ul>
    </Kart>
  )
}

/* ================================ AYARLAR ================================ */
function Sifirla() {
  const sifirla = useGame((s) => s.resetProgress)
  const [emin, setEmin] = useState(false)
  const acik = 'min-h-[48px] rounded-full border-2 border-[#d9c6f6] bg-white px-6 text-[16px] font-extrabold'
  return (
    <Kart baslik="İlerlemeyi Sıfırla" ikon="ayar">
      <div className="flex flex-wrap items-center gap-3">
        {emin ? (
          <>
            <span className="font-extrabold text-[#c22a4d]">Tüm ilerleme silinecek. Emin misiniz?</span>
            <button onClick={() => sifirla()} className="min-h-[48px] rounded-full bg-[#d93a5e] px-6 text-[16px] font-extrabold text-white">Evet, sil</button>
            <button onClick={() => setEmin(false)} className={acik}>Vazgeç</button>
          </>
        ) : (
          <button onClick={() => setEmin(true)} className={acik}>İlerlemeyi sıfırla</button>
        )}
      </div>
    </Kart>
  )
}

/** Ekran süresi: bugünkü kullanım, son 7 gün, sınır ayarları */
function ScreenTimeSection() {
  const v = useGame()
  const { usage, limits, extra, setLimits, grantExtra } = v
  const today = dayKey()
  const used = Math.round((usage[today] ?? 0) / 60)
  const extraToday = extra.day === today ? extra.min : 0
  const cap = limits.dailyMin > 0 ? limits.dailyMin + extraToday : 0
  const days = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (6 - i))
    const key = dayKey(d)
    return { key, label: d.toLocaleDateString('tr-TR', { weekday: 'short' }), min: Math.round((usage[key] ?? 0) / 60) }
  })
  const maxMin = Math.max(limits.dailyMin || 0, 10, ...days.map((d) => d.min))

  return (
    <Kart baslik="Ekran Süresi" ikon="saat">
      <div className="mb-3">
        <p className="text-[14px] font-bold text-[#5f5386]">Oyun ortasında kesilmez: mola ve süre sonu, açık oyun bitince gösterilir.</p>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <p className="mk-display text-[34px] leading-none">
            {used} dk
            <span className="ml-2 text-[16px] text-[#5f5386]">{cap ? `/ ${cap} dk bugün` : 'bugün (sınır yok)'}</span>
          </p>
          {cap > 0 && (
            <div className="mt-2 h-3 overflow-hidden rounded-full bg-[#eadbfd]">
              <div className="h-full rounded-full" style={{ width: `${Math.min(100, (used / cap) * 100)}%`, background: used >= cap ? 'var(--mk-red)' : 'var(--mk-green)' }} />
            </div>
          )}
          <div className="relative mt-4 flex h-[110px] items-end gap-2" role="img" aria-label="Son yedi günde oynanan dakika">
            {limits.dailyMin > 0 && <div className="absolute inset-x-0 border-t-2 border-dashed border-[var(--mk-red)]/50" style={{ bottom: `${(limits.dailyMin / maxMin) * 80 + 20}px` }} />}
            {days.map((d) => (
              <div key={d.key} className="flex flex-1 flex-col items-center gap-1">
                <span className="text-[12px] font-black text-[#5f5386]">{d.min || ''}</span>
                <div className="w-full rounded-t-lg bg-[#a567fc]" style={{ height: `${(d.min / maxMin) * 80}px`, minHeight: d.min ? 6 : 2, opacity: d.min ? 1 : 0.25 }} />
                <span className="text-[12px] font-bold">{d.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <OptionRow label="Günlük süre sınırı" value={limits.dailyMin} options={DAILY_OPTIONS} fmt={(v) => (v ? `${v} dk` : 'Sınırsız')} onPick={(v) => setLimits({ dailyMin: v })} />
          <OptionRow label="Mola hatırlatıcısı" value={limits.breakEvery} options={BREAK_OPTIONS} fmt={(v) => (v ? `${v} dk'da bir` : 'Kapalı')} onPick={(v) => setLimits({ breakEvery: v })} />
          <OptionRow label="Uyku saati (sabah 06:00'ya kadar)" value={limits.bedtime} options={BEDTIME_OPTIONS} fmt={(v) => v || 'Kapalı'} onPick={(v) => setLimits({ bedtime: v })} />
          {(limits.dailyMin > 0 || limits.bedtime) && (
            <div className="flex flex-wrap items-center gap-2">
              <button onClick={() => grantExtra(15)} className={DUGME}>
                Bugün için +15 dk
              </button>
              {extraToday > 0 && <span className="text-[14px] font-bold text-[#5f5386]">Bugün verilen ek süre: {extraToday} dk</span>}
            </div>
          )}
        </div>
      </div>
    </Kart>
  )
}

function OptionRow<T extends string | number>({ label, value, options, fmt, onPick }: { label: string; value: T; options: T[]; fmt: (v: T) => string; onPick: (v: T) => void }) {
  return (
    <div>
      <p className="mb-1 text-[15px] font-black">{label}</p>
      <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label={label}>
        {options.map((o) => (
          <button
            key={String(o)}
            role="radio"
            aria-checked={o === value}
            onClick={() => onPick(o)}
            className={`min-h-[44px] rounded-xl px-3 text-[15px] font-extrabold transition ${o === value ? 'bg-[#7a3dca] text-white shadow-[0_6px_16px_rgba(90,80,120,0.12)]' : 'bg-white shadow-[0_6px_16px_rgba(90,80,120,0.12)]'}`}
          >
            {fmt(o)}
          </button>
        ))}
      </div>
    </div>
  )
}


/* ================================ PARÇALAR ================================ */
function Kart({ baslik, ikon, not, gerek, dugme, children }: { baslik: string; ikon: IkonAdi; not?: string; /** bu raporu açan en düşük paket (haftalık rapor: Plus, ayrıntılı rapor: Pro) */ gerek?: Plan; dugme?: { ad: string; ac: () => void }; children: ReactNode }) {
  const { yeter } = useKilit()
  const go = useGame((s) => s.go)
  const kilit = gerek && !yeter(gerek) ? PLANLAR[gerek].ad : null
  return (
    <section className={`${CERCEVE} flex min-w-0 flex-col p-[clamp(12px,1.2vw,20px)]`} aria-label={baslik}>
      <div className="mb-[clamp(8px,0.8vw,14px)] flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-[14px] bg-[#efe1fd]"><Ikon ad={ikon} renk="#8a4df0" className="w-[62%]" /></span>
        <h2 className="mk-display min-w-0 flex-[1_1_54%] text-[clamp(18px,1.5vw,25px)] leading-tight">{baslik}</h2>
        {not && !kilit && <span className="text-[14px] font-semibold" style={{ color: SOFT }}>{not}</span>}
        {dugme && <button onClick={dugme.ac} className="min-h-[44px] shrink-0 text-[clamp(14px,1.05vw,17px)] font-extrabold text-[#7a2fe0]">{dugme.ad} →</button>}
      </div>
      {kilit ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-3 rounded-[18px] bg-[#f6eefe] p-5 text-center">
          <Ikon ad="kilit" renk="#8a4df0" className="w-[38px]" />
          <p className="text-[16px] font-bold">Bu rapor {kilit} ile açılır.</p>
          <button onClick={() => go({ name: 'panel', sekme: 'abonelik' })} className={DUGME}>Paketleri gör</button>
        </div>
      ) : children}
    </section>
  )
}

const Bos = ({ children }: { children: ReactNode }) => <p className="rounded-[14px] bg-[#f6eefe] p-4 text-center font-semibold" style={{ color: SOFT }}>{children}</p>

const Cubuk = ({ oran, ad }: { oran: number; ad: string }) => (
  <span className="block h-[14px] min-w-0 flex-1 overflow-hidden rounded-full bg-[#eadbfd]" role="progressbar" aria-label={ad} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(oran * 100)}>
    <span className="block h-full rounded-full bg-[linear-gradient(90deg,#a567fc,#8a4df0)]" style={{ width: `${Math.round(oran * 100)}%` }} />
  </span>
)

function Sayi({ ikon, renk, zemin, kutu, ad, deger, fark = 0 }: { ikon: IkonAdi; renk: string; zemin: string; kutu: string; ad: string; deger: string; fark?: number }) {
  return (
    <div className="flex min-w-0 items-center gap-[clamp(8px,1.4vw,24px)] rounded-[clamp(20px,1.7vw,28px)] border-2 border-[#efe0f8] p-[clamp(10px,1.2vw,22px)] shadow-[0_6px_18px_rgba(120,70,200,0.07)]" style={{ background: `linear-gradient(180deg,#fdf8ff,${zemin})` }}>
      <span className="grid h-[clamp(42px,4.2vw,72px)] w-[clamp(42px,4.2vw,72px)] shrink-0 place-items-center rounded-[clamp(14px,1.4vw,22px)]" style={{ background: kutu }}><Ikon ad={ikon} renk={renk} className="w-[62%]" /></span>
      <div className="min-w-0">
        <p className="text-[clamp(13px,1.05vw,18px)] font-semibold leading-tight">{ad}</p>
        <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <span className="mk-display text-[clamp(21px,2.1vw,37px)] leading-tight">{deger}</span>
          {fark > 0 && <span className="rounded-full bg-[#dcf7cf] px-2 py-0.5 text-[clamp(12px,1vw,16px)] font-extrabold text-[#2f8a06]" aria-label={`önceki haftadan ${fark} fazla`}>↑ +{fark}</span>}
        </p>
      </div>
    </div>
  )
}

/** haftalık çalışma süresi çizgisi; güne dokununca o günün süresi görünür */
function Grafik({ dakikalar, sonGun }: { dakikalar: number[]; sonGun: number }) {
  const kutu = useRef<HTMLDivElement>(null)
  const [w, setW] = useState(560)
  const id = useId()
  const enCok = Math.max(...dakikalar)
  const [sec, setSec] = useState(() => (enCok ? dakikalar.indexOf(enCok) : sonGun))
  useEffect(() => {
    const o = new ResizeObserver(([e]) => setW(Math.max(240, e.contentRect.width)))
    if (kutu.current) o.observe(kutu.current)
    return () => o.disconnect()
  }, [])
  const H = 208, sol = 50, sag = 22, ust = 36, alt = 30
  const adim = [5, 10, 15, 30, 60, 120, 180].find((a) => a * 4 >= enCok) ?? Math.ceil(enCok / 240) * 60
  const x = (i: number) => sol + 14 + (i * (w - sol - sag - 14)) / 6
  const y = (dk: number) => H - alt - (dk / (adim * 4)) * (H - ust - alt)
  const nokta = dakikalar.slice(0, sonGun + 1)
  const cizgi = nokta.map((d, i) => { if (!i) return `M${x(0)} ${y(d)}`; const m = (x(i - 1) + x(i)) / 2; return `C${m} ${y(nokta[i - 1])} ${m} ${y(d)} ${x(i)} ${y(d)}` }).join('')
  const etiket = sureYaz(dakikalar[sec]), ew = etiket.length * 8.5 + 22, ex = Math.min(w - ew - 2, Math.max(sol, x(sec) - ew / 2))
  const GUN = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz']
  return (
    <div ref={kutu} className="w-full">
      <svg width={w} height={H} viewBox={`0 0 ${w} ${H}`} className="block max-w-full" role="img" aria-label={`Günlük çalışma süresi: ${nokta.map((d, i) => `${GUN[i]} ${sureYaz(d)}`).join(', ')}`}>
        <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a567fc" stopOpacity="0.34" /><stop offset="1" stopColor="#a567fc" stopOpacity="0.05" /></linearGradient></defs>
        {[0, 1, 2, 3, 4].map((k) => (
          <g key={k}>
            <line x1={sol} x2={w - 4} y1={y(k * adim)} y2={y(k * adim)} stroke="#ebdff8" strokeWidth="1.5" />
            <text x={sol - 8} y={y(k * adim) + 5} textAnchor="end" fontSize="13.5" fontWeight="600" fill={SOFT}>{k === 0 ? '0' : adim >= 60 ? `${(k * adim) / 60} sa` : `${k * adim} dk`}</text>
          </g>
        ))}
        {nokta.length > 1 && <path d={`${cizgi}L${x(nokta.length - 1)} ${y(0)}L${x(0)} ${y(0)}Z`} fill={`url(#${id})`} />}
        <path d={cizgi} fill="none" stroke="#8033e8" strokeWidth="3.5" strokeLinecap="round" />
        {GUN.map((g, i) => (
          <g key={g} onClick={() => i <= sonGun && setSec(i)} onPointerEnter={() => i <= sonGun && setSec(i)} style={{ cursor: i <= sonGun ? 'pointer' : undefined }}>
            <rect x={x(i) - (w - sol) / 14} y={0} width={(w - sol) / 7} height={H} fill="transparent" />
            {i <= sonGun && <circle cx={x(i)} cy={y(dakikalar[i])} r={i === sec ? 7 : 5.5} fill="#fff" stroke="#8033e8" strokeWidth="3.5" />}
            <text x={x(i)} y={H - 6} textAnchor="middle" fontSize="14" fontWeight={i === sec ? 800 : 600} fill={i === sec ? INK : SOFT}>{g}</text>
          </g>
        ))}
        <g pointerEvents="none">
          <path d={`M${x(sec) - 7} ${y(dakikalar[sec]) - 19}h14l-7 8Z`} fill="#8a3ff0" />
          <rect x={ex} y={y(dakikalar[sec]) - 46} width={ew} height="28" rx="8" fill="#8a3ff0" />
          <text x={ex + ew / 2} y={y(dakikalar[sec]) - 27} textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#fff">{etiket}</text>
        </g>
      </svg>
    </div>
  )
}

/** panel simgeleri (24×24); [çizgi, dolgu] */
const IKONLAR = {
  ev: ['M4 11 12 4l8 7v8.500a1.5 1.5 0 0 1-1.5 1.500h-13A1.5 1.5 0 0 1 4 19.500ZM10 21v-5h4v5'],
  hedef: ['M20.5 11a9 9 0 1 1-7.5-7.500M16.5 12A4.7 4.7 0 1 1 12 7.300M12 12l5.5-5.500M17.5 6.500V3.500l-1 1v3h3l1.5-1.500h-3'],
  kart: ['M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM3 9.500h18M9 13h6'],
  ayar: ['M12 8.700a3.3 3.3 0 1 0 0 6.6 3.3 3.3 0 0 0 0-6.600ZM10.3 3h3.400l.6 2.5 1.9 1.1 2.5-.7 1.7 2.9-1.8 1.800v2.800l1.8 1.8-1.7 2.9-2.5-.7-1.9 1.1-.6 2.500h-3.400l-.6-2.5-1.9-1.1-2.5.7-1.7-2.9 1.8-1.800v-2.800L3.6 8.800l1.7-2.9 2.5.7 1.9-1.100Z'],
  takvim: ['M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM3 10h18M8 3v4M16 3v4'],
  kitap: ['M12 6.500C9.5 4.5 6 4.5 2.5 5v13.500c3.5-.5 7-.5 9.5 1.5 2.5-2 6-2 9.5-1.500V5C18 4.5 14.5 4.5 12 6.500ZM12 6.500V20'],
  saat: ['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM12 7.500V12l3 2'],
  kutu: ['M12 3 20.5 7.500v9L12 21l-8.5-4.500v-9ZM3.5 7.5 12 12l8.5-4.500M12 12v9'],
  ampul: ['M9 18h6M10 21h4M12 3a6.5 6.5 0 0 0-3.8 11.800c.6.5.8 1.2.8 1.900v.3h6v-.3c0-.7.2-1.4.8-1.900A6.5 6.5 0 0 0 12 3Z'],
  kupa: ['M8 21h8M12 16.500V21M7 5H3.500v2A4 4 0 0 0 7.5 11M17 5h3.500v2a4 4 0 0 1-4 4', 'M7 3h10v7a5 5 0 0 1-10 0Z'],
  yildiz: ['', 'M12 2.800l2.8 5.8 6.4.9-4.6 4.5 1.1 6.300L12 17.300l-5.7 3 1.1-6.300L2.8 9.500l6.4-.9Z'],
  cubuk: ['', 'M5.5 4A1.5 1.5 0 0 1 7 5.500v13a1.5 1.5 0 0 1-3 0v-13A1.5 1.5 0 0 1 5.5 4ZM12 4a1.5 1.5 0 0 1 1.5 1.500v13a1.5 1.5 0 0 1-3 0v-13A1.5 1.5 0 0 1 12 4ZM18.5 4A1.5 1.5 0 0 1 20 5.500v13a1.5 1.5 0 0 1-3 0v-13A1.5 1.5 0 0 1 18.5 4Z'],
  grafik: ['', 'M4 13h3.500v7H4ZM10.2 5h3.500v15h-3.500ZM16.5 9.500H20V20h-3.500Z'],
  kilit: ['M8 11V8a4 4 0 0 1 8 0v3', 'M6.5 10.500h11A1.5 1.5 0 0 1 19 12v7a1.5 1.5 0 0 1-1.5 1.500h-11A1.5 1.5 0 0 1 5 19v-7a1.5 1.5 0 0 1 1.5-1.500Z'],
  aile: ['', 'M12 5a3.3 3.3 0 1 1 0 6.600A3.3 3.3 0 0 1 12 5ZM5 7.500a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM19 7.500a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM12 12.800c3.2 0 5.3 2 5.3 5V20H6.700v-2.200c0-3 2.1-5 5.3-5ZM5 13.500c.7 0 1.3.1 1.8.3-1 1.1-1.5 2.5-1.5 4.200H1v-.8c0-2.2 1.7-3.7 4-3.700ZM19 13.500c2.3 0 4 1.5 4 3.700v.8h-4.300c0-1.7-.5-3.1-1.5-4.2.5-.2 1.1-.3 1.8-.3Z'],
  tik: ['', 'M12 2.500a9.5 9.5 0 1 1 0 19 9.5 9.5 0 0 1 0-19Z'],
} satisfies Record<string, string[]>
type IkonAdi = keyof typeof IKONLAR
function Ikon({ ad, renk, className }: { ad: IkonAdi; renk: string; className?: string }) {
  const [cizgi, dolgu] = IKONLAR[ad] as string[]
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      {dolgu && <path d={dolgu} fill={renk} />}
      {cizgi && <path d={cizgi} fill={renk} fillOpacity={ad === 'kilit' || ad === 'kupa' ? 0 : 0.16} stroke={renk} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />}
      {ad === 'tik' && <path d="M7.5 12.300l3 3 6-6.3" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  )
}
