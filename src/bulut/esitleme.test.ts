/** Hesap açılışı ve eşitleme: sahte sunucuyla (gerçek istek yok). */
import { beforeEach, describe, expect, it, vi } from 'vitest'

// testler tarayıcısız çalışır: gereken kadar tarayıcı ortamı
vi.hoisted(() => {
  const m = new Map<string, string>()
  const olay = { addEventListener: () => {}, removeEventListener: () => {} }
  Object.assign(globalThis, {
    localStorage: { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k), clear: () => m.clear() },
    window: { ...olay, location: { hash: '', search: '' } }, document: { ...olay, cookie: '', visibilityState: 'visible' }, location: { hash: '', search: '', pathname: '/' },
  })
})
const s = vi.hoisted(() => ({
  satir: {} as Record<string, { veri: Record<string, unknown>; guncel: string }>,
  uid: 'aile1',
  cevrimdisi: false,
}))
vi.mock('./ayar', () => ({ bulutVar: true }))
vi.mock('@supabase/supabase-js', () => ({
  createClient: () => {
    const ag = () => { if (s.cevrimdisi) throw new TypeError('Failed to fetch') }
    return {
      auth: { onAuthStateChange: () => {}, getSession: async () => ({ data: { session: { user: { id: s.uid, email: 'a@b.co', user_metadata: { rol: 'ogrenci' } } } }, error: null }), signOut: async () => ({}) },
      rpc: async () => ({ data: { ok: true }, error: null }),
      from: () => ({
        select: () => ({ eq: (_: string, u: string) => ({ maybeSingle: async () => { ag(); return { data: s.satir[u] ? structuredClone(s.satir[u]) : null, error: null } } }) }),
        upsert: async (r: { user_id: string; veri: Record<string, unknown>; guncel: string }) => { ag(); s.satir[r.user_id] = structuredClone({ veri: r.veri, guncel: r.guncel }); return { error: null } },
        update: (r: { veri: Record<string, unknown>; guncel: string }) => ({ eq: (_: string, u: string) => ({ eq: (__: string, g: string) => ({ select: async () => { ag(); if (s.satir[u]?.guncel !== g) return { data: [], error: null }; s.satir[u] = structuredClone(r); return { data: [{}], error: null } } }) }) }),
      }),
    }
  },
}))
/** uygulamayı kapatıp açar: bellek gider, cihazdaki kayıt kalır */
const ac = async () => {
  vi.resetModules()
  const { useGame } = await import('../state/store')
  const h = await import('./hesap')
  return { useGame, h, sonuc: await h.oturumuAc(() => {}) }
}
beforeEach(() => { localStorage.clear(); s.satir = {}; s.uid = 'aile1'; s.cevrimdisi = false })

describe('hesap eşitleme', { timeout: 30_000 }, () => {
  it('internetsiz oynanan ilerleme, uygulama kapanıp açılınca kaybolmaz', async () => {
    s.satir.aile1 = { veri: { nickname: 'Ada', grade: 2, stars: 10 }, guncel: '2026-01-01T00:00:00.000Z' }
    let a = await ac()
    expect(a.sonuc).toBe('acik')
    a.useGame.setState({ oturum: true })
    s.cevrimdisi = true
    a.useGame.setState({ stars: 16 })
    await a.h.simdiGonder()
    a = await ac() // hâlâ çevrimdışı: hesaptan çıkılmaz
    expect(a.sonuc).toBe('cevrimdisi')
    expect([a.useGame.getState().oturum, a.useGame.getState().stars]).toEqual([true, 16])
    s.cevrimdisi = false
    a = await ac()
    expect(a.useGame.getState().stars).toBe(16)
    expect(s.satir.aile1.veri.stars).toBe(16)
  })
  it('aynı cihazda ikinci aile, birinci ailenin hiçbir bilgisini almaz', async () => {
    let a = await ac()
    a.useGame.setState({ nickname: 'Ada', stars: 50, odevler: [{ id: 'o1' }] as never, limits: { dailyMin: 15, bedtime: '20:00' } })
    await a.h.simdiGonder()
    s.uid = 'aile2'
    s.satir.aile2 = { veri: { nickname: 'Can', grade: 1, stars: 3 }, guncel: '2026-01-01T00:00:00.000Z' } // eski sürümden kalma, alanları eksik kayıt
    a = await ac()
    const g = a.useGame.getState()
    expect([g.nickname, g.stars, g.odevler, g.limits.dailyMin]).toEqual(['Can', 3, [], 0])
    expect(s.satir.aile2.veri.odevler ?? []).toEqual([])
    expect(s.satir.aile1.veri.stars).toBe(50)
  })
  it('panelden sıfırlama yalnız ilerlemeyi siler; hesap açık kalır', async () => {
    const a = await ac()
    a.useGame.setState({ oturum: true, nickname: 'Ada', stars: 9, limits: { dailyMin: 30, bedtime: '' } })
    a.useGame.getState().resetProgress()
    const g = a.useGame.getState()
    expect([g.oturum, g.hesap, g.nickname, g.stars, g.limits.dailyMin]).toEqual([true, 'aile1', 'Ada', 0, 30])
  })
  it('kardeşe geçince ilerlemeler karışmaz; açılışta son oynayan çocuk gelir', async () => {
    s.satir.aile1 = { veri: { nickname: 'Ada', grade: 3, stars: 10, limits: { dailyMin: 30, bedtime: '' } }, guncel: '2026-01-01T00:00:00.000Z' }
    s.satir.k1 = { veri: { nickname: 'Defne', grade: 1 }, guncel: '2026-01-01T00:00:00.000Z' }
    let a = await ac()
    a.useGame.setState({ oturum: true, stars: 14 })
    expect((await a.h.cocugaGec('k1')).ok).toBe(true)
    expect([a.useGame.getState().nickname, a.useGame.getState().stars, a.useGame.getState().limits.dailyMin, a.useGame.getState().oturum]).toEqual(['Defne', 0, 0, true])
    expect(s.satir.aile1.veri.stars).toBe(14)
    a.useGame.setState({ stars: 3 })
    await a.h.simdiGonder()
    a = await ac()
    expect([a.useGame.getState().cocuk, a.useGame.getState().stars]).toEqual(['k1', 3])
    s.cevrimdisi = true
    a.useGame.setState({ stars: 5 })
    expect((await a.h.cocugaGec(null)).ok).toBe(false) // gönderilemeyen ilerleme kaybolmasın diye geçilmez
    expect([a.useGame.getState().nickname, a.useGame.getState().stars]).toEqual(['Defne', 5])
    s.cevrimdisi = false
    expect((await a.h.cocugaGec(null)).ok).toBe(true)
    expect([a.useGame.getState().nickname, a.useGame.getState().stars, a.useGame.getState().limits.dailyMin]).toEqual(['Ada', 14, 30])
    expect([s.satir.k1.veri.stars, s.satir.aile1.veri.stars, s.satir.aile1.veri.nickname]).toEqual([5, 14, 'Ada'])
  })
  it('başka cihazdan silinen kardeş açıksa ilk çocuğa dönülür', async () => {
    s.satir.aile1 = { veri: { nickname: 'Ada', grade: 3, stars: 10 }, guncel: '2026-01-01T00:00:00.000Z' }
    s.satir.k1 = { veri: { nickname: 'Defne', grade: 1, stars: 2 }, guncel: '2026-01-01T00:00:00.000Z' }
    let a = await ac()
    await a.h.cocugaGec('k1')
    delete s.satir.k1
    a = await ac()
    expect([a.useGame.getState().cocuk, a.useGame.getState().nickname, a.useGame.getState().stars, s.satir.aile1.veri.stars]).toEqual([null, 'Ada', 10, 10])
  })
  it('misafir denemesi ailenin süre sınırını silmez', async () => {
    const a = await ac()
    const { misafirBasla, misafirBitir } = await import('../state/store')
    a.useGame.setState({ stars: 9, limits: { dailyMin: 30, bedtime: '20:00' } })
    misafirBasla(); a.useGame.setState({ stars: 99 }); misafirBitir()
    expect([a.useGame.getState().stars, a.useGame.getState().limits]).toEqual([9, { dailyMin: 30, bedtime: '20:00' }])
  })
})
