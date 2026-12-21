/**
 * EBEVEYN PANELİ (ebeveyn kapısı arkasında).
 * Tüm veriler cihazda tutulur; kişisel bilgi toplanmaz.
 */
import { useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BackButton, CandyButton } from '../components/ui/Controls'
import { Obj } from '../components/ui/Obj'
import { useGame } from '../state/store'
import { ODEME_ACIK } from '../odeme/ayar'
import { useKilit } from '../odeme/erisim'
import { PLANLAR, type Plan } from '../odeme/paketler'
import { GAMES, gameById } from '../content/games'
import { mastery } from '../learning/mastery'
import { GRADES } from '../content/grades'
import { BEDTIME_OPTIONS, BREAK_OPTIONS, DAILY_OPTIONS, dayKey } from '../state/screenTime'

const SKILL_LABELS: Record<string, string> = {
  'turkce.ses.ilkses': 'Ses farkındalığı (ilk/son ses)',
  'mat.toplama': 'Toplama ve çıkarma (somut)',
}

export function ParentScreen() {
  const st = useGame()
  const [confirm, setConfirm] = useState(false)
  const gm = GRADES.find((g) => g.grade === st.grade)
  const sessions = st.sessions
  const totalMin = Math.round(sessions.reduce((a, s) => a + s.seconds, 0) / 60)
  const avgAcc = sessions.length ? sessions.reduce((a, s) => a + s.accuracy, 0) / sessions.length : 0
  const bySubject = (sub: 'turkce' | 'matematik') => {
    const ss = sessions.filter((s) => gameById(s.gameId)?.subject === sub)
    return { n: ss.length, acc: ss.length ? ss.reduce((a, s) => a + s.accuracy, 0) / ss.length : 0 }
  }
  const tr = bySubject('turkce')
  const mat = bySubject('matematik')
  const skillRows = Object.entries(st.skills).map(([k, v]) => ({ key: k, label: SKILL_LABELS[k] ?? k, stat: v, m: mastery(v) }))
  const struggling = skillRows.filter((r) => r.stat.needsReview || (r.stat.attempts >= 6 && r.m < 0.5))

  // son 7 gün etkinlik
  const days = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (6 - i))
    const key = d.toISOString().slice(0, 10)
    const ss = sessions.filter((s) => s.date.slice(0, 10) === key)
    return { key, label: d.toLocaleDateString('tr-TR', { weekday: 'short' }), n: ss.length, min: Math.round(ss.reduce((a, s) => a + s.seconds, 0) / 60) }
  })
  const maxN = Math.max(1, ...days.map((d) => d.n))

  return (
    <div className="absolute inset-0 overflow-y-auto bg-[linear-gradient(180deg,#eef8ff,#fff8e9)]">
      <header className="sticky top-0 z-10 flex items-center gap-4 bg-white/80 p-3 backdrop-blur sm:p-4">
        <BackButton />
        <div>
          <h1 className="mk-display text-[28px] leading-none">Ebeveyn Paneli</h1>
          <p className="text-[14px] font-bold text-[var(--mk-ink-soft)]">
            {st.nickname} · {gm?.label ?? 'Sınıf seçilmedi'} · Veriler yalnızca bu cihazda saklanır
          </p>
        </div>
      </header>

      <main className="mx-auto grid max-w-[1100px] grid-cols-2 gap-[clamp(10px,2vw,16px)] p-[clamp(12px,3vw,16px)] md:grid-cols-4 [&>section]:col-span-2 md:[&>section]:col-span-4">
        <Kpi icon="trophy" label="Tamamlanan oyun" value={String(sessions.length)} />
        <Kpi icon="target" label="Ortalama başarı" value={`%${Math.round(avgAcc * 100)}`} />
        <Kpi icon="clock" label="Toplam süre" value={`${totalMin} dk`} />
        <Kpi icon="star" label="Kazanılan yıldız" value={String(st.stars)} />

        <ScreenTimeSection />

        <Bolum gerek="pro" baslik="Ders performansı" ikon="target" ozet={`Türkçe %${Math.round(tr.acc * 100)} · Matematik %${Math.round(mat.acc * 100)}`}>
          <Bar label="Türkçe" sub={`${tr.n} oyun`} value={tr.acc} color="var(--mk-red)" />
          <Bar label="Matematik" sub={`${mat.n} oyun`} value={mat.acc} color="var(--mk-purple)" />
        </Bolum>

        <Bolum gerek="plus" baslik="Son 7 gün" ikon="calendar" ozet={`${days.reduce((a, d) => a + d.n, 0)} oyun`}>
          <div className="flex h-[120px] items-end gap-2" role="img" aria-label="Son yedi günde oynanan oyun sayısı">
            {days.map((d) => (
              <div key={d.key} className="flex flex-1 flex-col items-center gap-1">
                <span className="text-[12px] font-black text-[var(--mk-ink-soft)]">{d.n || ''}</span>
                <div className="w-full rounded-t-lg bg-[var(--mk-turquoise)]" style={{ height: `${(d.n / maxN) * 80}px`, minHeight: d.n ? 6 : 2, opacity: d.n ? 1 : 0.25 }} />
                <span className="text-[12px] font-bold">{d.label}</span>
              </div>
            ))}
          </div>
        </Bolum>

        <Bolum gerek="pro" baslik="Beceri ustalığı" ikon="star" ozet={`${skillRows.length} beceri`}>
          {skillRows.length === 0 && <p className="font-bold text-[var(--mk-ink-soft)]">Henüz veri yok. Birkaç oyun oynandıktan sonra burada görünecek.</p>}
          {skillRows.map((r) => (
            <Bar key={r.key} label={r.label} sub={`Seviye ${r.stat.level} · ${r.stat.correct}/${r.stat.attempts} doğru`} value={r.m} color="var(--mk-green)" />
          ))}
        </Bolum>

        <Bolum gerek="pro" baslik="Zorlanılan konular ve öneriler" ikon="bulb" ozet={struggling.length ? `${struggling.length} konu` : 'Sorun yok'}>
          {struggling.length === 0 ? (
            <p className="font-bold text-[var(--mk-green-dark)]">Şu an belirgin bir zorlanma görünmüyor. Harika gidiyor!</p>
          ) : (
            <ul className="flex flex-col gap-2">
              {struggling.map((r) => (
                <li key={r.key} className="rounded-xl bg-[var(--mk-pastel-peach)] p-3 font-bold">
                  <b>{r.label}</b>: son denemelerde zorlanıyor. Uygulama bu konuyu otomatik olarak yeniden anlatıp daha kolay sorularla devam edecek. Evde de kısa tekrar önerilir
                  {r.key.startsWith('mat') ? ' (ör. masadaki nesneleri birlikte sayma).' : ' (ör. nesnelerin adını söyleyip ilk sesi bulma oyunu).'}
                </li>
              ))}
            </ul>
          )}
          <p className="mt-3 text-[13px] font-bold text-[var(--mk-ink-soft)]">
            Önerilen kullanım: günde 15–20 dakika. {ODEME_ACIK ? 'Uygulamada reklam ve açık sohbet yoktur. Abonelik isteğe bağlıdır; menüdeki “Abonelik” sayfasından yönetilir.' : 'Uygulamada reklam, sohbet veya uygulama içi satın alma yoktur.'}
          </p>
        </Bolum>

        <Bolum gerek="pro" baslik="Oyunlar" ikon="puzzle" ozet={`${Object.keys(st.gameResults).length} oyun oynandı`}>
          <div className="grid max-h-[60dvh] gap-2 overflow-y-auto pr-1 sm:grid-cols-2">
            {GAMES.filter((g) => g.available && st.gameResults[g.id]).length === 0 && <p className="font-bold text-[var(--mk-ink-soft)]">Henüz oynanan oyun yok.</p>}
            {GAMES.filter((g) => g.available && st.gameResults[g.id]).map((g) => {
              const r = st.gameResults[g.id]
              return (
                <div key={g.id} className="flex items-center gap-3 rounded-xl bg-white/70 p-2">
                  <Obj name={g.icon} size={40} shadow={false} />
                  <div className="flex-1">
                    <p className="mk-display text-[18px] leading-none">{g.title}</p>
                    <p className="text-[13px] font-bold text-[var(--mk-ink-soft)]">{r ? `${r.plays} kez oynandı · en iyi ${r.best}★ · son başarı %${Math.round(r.lastAccuracy * 100)}` : 'Henüz oynanmadı'}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </Bolum>
        <Bolum baslik="İlerlemeyi sıfırla" ikon="gear" ozet="Tüm ilerlemeyi siler">
          <div className="flex flex-wrap items-center gap-3">
            {confirm ? (
              <>
                <span className="font-black text-[var(--mk-red-dark)]">Tüm ilerleme silinecek. Emin misiniz?</span>
                <CandyButton color="red" onClick={() => st.resetProgress()}>
                  Evet, sil
                </CandyButton>
                <CandyButton color="sky" onClick={() => setConfirm(false)}>
                  Vazgeç
                </CandyButton>
              </>
            ) : (
              <CandyButton color="orange" onClick={() => setConfirm(true)} className="!min-h-[56px] !text-[18px]">
                İlerlemeyi sıfırla
              </CandyButton>
            )}
          </div>
        </Bolum>
      </main>
    </div>
  )
}

/** Açılır bölüm: başlık satırına dokununca içerik açılır/kapanır (uzun sayfa yerine menü) */
function Bolum({ baslik, ikon, ozet, acikBasla = false, gerek, children }: { /** bu bölümü açan en düşük paket (haftalık rapor: Plus, ayrıntılı rapor: Pro) */ gerek?: Plan; baslik: string; ikon: string; ozet?: string; acikBasla?: boolean; children: ReactNode }) {
  const [acik, setAcik] = useState(acikBasla)
  const { yeter } = useKilit()
  const go = useGame((s) => s.go)
  const kilit = gerek && !yeter(gerek) ? PLANLAR[gerek].ad : null
  return (
    <section className="mk-card overflow-hidden md:col-span-4">
      <button onClick={() => setAcik((a) => !a)} aria-expanded={acik} className="flex min-h-[60px] w-full items-center gap-3 px-4 py-2.5 text-left">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[14px] bg-[#ece6fb]">
          <Obj name={ikon} size={26} shadow={false} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="mk-display block text-[clamp(17px,2.2vw,22px)] leading-tight">{baslik}</span>
          {(kilit || ozet) && <span className="block truncate text-[13px] font-bold text-[var(--mk-ink-soft)]">{kilit ? `${kilit} ile açılır` : ozet}</span>}
        </span>
        <span className="mk-display grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#f3effd] text-[16px] transition" style={{ transform: acik ? 'rotate(180deg)' : undefined }} aria-hidden>
          ▾
        </span>
      </button>
      <AnimatePresence initial={false}>
        {acik && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <div className="px-4 pb-4 pt-1">
              {kilit ? (
                <div className="flex flex-wrap items-center gap-3">
                  <p className="font-bold">Bu rapor {kilit} paketinde.</p>
                  <CandyButton color="orange" onClick={() => go({ name: 'panel', sekme: 'abonelik' })} className="!min-h-[48px] !text-[17px]">Paketleri gör</CandyButton>
                </div>
              ) : (
                children
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

/** Ekran süresi: bugünkü kullanım, son 7 gün, sınır ayarları */
function ScreenTimeSection() {
  const { usage, limits, setLimits, extra, grantExtra } = useGame()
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
    <Bolum baslik="Ekran süresi" ikon="clock" ozet={`Bugün ${used} dk`}>
      <div className="mb-3">
        <p className="text-[14px] font-bold text-[var(--mk-ink-soft)]">Oyun ortasında kesilmez: mola ve süre sonu, açık oyun bitince gösterilir.</p>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <p className="mk-display text-[34px] leading-none">
            {used} dk
            <span className="ml-2 text-[16px] text-[var(--mk-ink-soft)]">{cap ? `/ ${cap} dk bugün` : 'bugün (sınır yok)'}</span>
          </p>
          {cap > 0 && (
            <div className="mt-2 h-3 overflow-hidden rounded-full bg-[#ece6f5]">
              <div className="h-full rounded-full" style={{ width: `${Math.min(100, (used / cap) * 100)}%`, background: used >= cap ? 'var(--mk-red)' : 'var(--mk-green)' }} />
            </div>
          )}
          <div className="relative mt-4 flex h-[110px] items-end gap-2" role="img" aria-label="Son yedi günde oynanan dakika">
            {limits.dailyMin > 0 && <div className="absolute inset-x-0 border-t-2 border-dashed border-[var(--mk-red)]/50" style={{ bottom: `${(limits.dailyMin / maxMin) * 80 + 20}px` }} />}
            {days.map((d) => (
              <div key={d.key} className="flex flex-1 flex-col items-center gap-1">
                <span className="text-[12px] font-black text-[var(--mk-ink-soft)]">{d.min || ''}</span>
                <div className="w-full rounded-t-lg bg-[var(--mk-sky)]" style={{ height: `${(d.min / maxMin) * 80}px`, minHeight: d.min ? 6 : 2, opacity: d.min ? 1 : 0.25 }} />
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
              <CandyButton color="sky" onClick={() => grantExtra(15)} className="!min-h-[48px] !px-5 !text-[16px]">
                Bugün için +15 dk
              </CandyButton>
              {extraToday > 0 && <span className="text-[14px] font-bold text-[var(--mk-ink-soft)]">Bugün verilen ek süre: {extraToday} dk</span>}
            </div>
          )}
        </div>
      </div>
    </Bolum>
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
            className={`min-h-[40px] rounded-xl px-3 text-[15px] font-extrabold transition ${o === value ? 'bg-[var(--mk-turquoise)] text-white shadow-[0_6px_16px_rgba(90,80,120,0.12)]' : 'bg-white/80 shadow-[0_6px_16px_rgba(90,80,120,0.12)]'}`}
          >
            {fmt(o)}
          </button>
        ))}
      </div>
    </div>
  )
}

function Kpi({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div className="mk-card flex min-w-0 items-center gap-2 p-3 sm:gap-3 sm:p-4">
      <span className="shrink-0 max-[350px]:[zoom:0.75]"><Obj name={icon} size={48} shadow={false} /></span>
      <div className="min-w-0 [overflow-wrap:anywhere]">
        <p className="mk-display text-[28px] leading-none">{value}</p>
        <p className="text-[14px] font-bold text-[var(--mk-ink-soft)]">{label}</p>
      </div>
    </div>
  )
}

function Bar({ label, sub, value, color }: { label: string; sub: string; value: number; color: string }) {
  return (
    <div className="mb-3">
      <div className="mb-1 flex justify-between">
        <span className="font-black">{label}</span>
        <span className="text-[13px] font-bold text-[var(--mk-ink-soft)]">
          {sub} · %{Math.round(value * 100)}
        </span>
      </div>
      <div className="h-4 overflow-hidden rounded-full bg-[#ece6f5]">
        <div className="h-full rounded-full" style={{ width: `${Math.round(value * 100)}%`, background: color }} />
      </div>
    </div>
  )
}
