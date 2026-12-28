import { describe, expect, it, vi } from 'vitest'

const cevap = vi.hoisted(() => ({ r: { ok: true, veri: { bos: true } } as unknown, cagri: [] as string[] }))
vi.mock('./ayar', () => ({ bulutVar: true }))
vi.mock('./uyelik', () => ({ oku: async (ad: string) => { cevap.cagri.push(ad); return cevap.r } }))
import { adAnahtari, adBos, adDegistir } from './takmaAd'
import { useGame } from '../state/store'

describe('takma ad', () => {
  it('harf büyüklüğü, boşluk ve Türkçe harf farkı aynı ad sayılır', () => {
    for (const a of ['Ecrin', 'ecrin', 'ECRİN', ' E c-rin']) expect(adAnahtari(a)).toBe('ecrin')
    expect(adAnahtari('IŞIK')).toBe(adAnahtari('ışık'))
    expect(adAnahtari('Ecrin 2')).not.toBe(adAnahtari('Ecrin'))
  })
  it('alınmış adda öneriler gelir; uygulamanın kendi adları hiç verilmez', async () => {
    cevap.r = { ok: true, veri: { bos: false, oneri: ['Ecrin Pati'] } }
    expect(await adBos('Ecrin')).toMatchObject({ ok: false, alinmis: true, oneri: ['Ecrin Pati'] })
    cevap.r = { ok: true, veri: { bos: true } }
    expect((await adBos('Fındık')).ok).toBe(false)
    expect((await adBos('E')).ok).toBe(false)
  })
  it('sunucuda henüz kurulmadıysa ad engellenmez', async () => {
    cevap.r = { ok: false, hata: 'Bu bölüm sunucuda henüz açılmadı.' }
    expect(await adBos('Ecrin')).toEqual({ ok: true })
  })
  it('alınmış ada geçilmez, eski ad kalır', async () => {
    useGame.setState({ nickname: 'Ada', rol: 'ogrenci', hesap: 'u1', misafir: false })
    cevap.r = { ok: true, veri: { ok: false, neden: 'alinmis', oneri: [] } }
    expect((await adDegistir('Ecrin')).ok).toBe(false)
    expect(useGame.getState().nickname).toBe('Ada')
    cevap.r = { ok: true, veri: { ok: true } }
    await adDegistir('Ecrin')
    expect(useGame.getState().nickname).toBe('Ecrin')
  })
})
