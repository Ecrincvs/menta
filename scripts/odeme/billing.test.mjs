import { describe, expect, it } from 'vitest'
import { PAKETLER } from '../../src/odeme/paketler.ts'
import { billingIstemcisi, fiyatFarklari, fiyatKodu } from './billing.mjs'

const planlar = PAKETLER.map((p) => ({ code: fiyatKodu(p.kod), amount: { amountMinor: String(p.tutar), currency: 'TRY' }, interval: p.donem === 'yillik' ? 'year' : 'month', intervalCount: 1 }))
const ortam = { BILLING_API_URL: 'https://ornek.test', BILLING_CLIENT_ID: 'cli_test_x', BILLING_SECRET_KEY: 'sk_test_x' }

describe('billing', () => {
  it('fiyat kodları panelle aynı', () => expect(PAKETLER.map((p) => fiyatKodu(p.kod))).toEqual(['MENTA_PLUS_AYLIK', 'MENTA_PLUS_YILLIK', 'MENTA_PRO_AYLIK', 'MENTA_PRO_YILLIK']))
  it('aynı fiyatlarda fark yok; eksik, yanlış tutar, para birimi ve dönem yakalanır', () => {
    expect(fiyatFarklari(planlar)).toEqual([])
    expect(fiyatFarklari(planlar.slice(1))).toHaveLength(1)
    expect(fiyatFarklari([{ ...planlar[0], amount: { amountMinor: '1', currency: 'EUR' }, interval: 'year' }, ...planlar.slice(1)])).toHaveLength(3)
  })
  it('canlı ya da eksik anahtar kabul edilmez', () => {
    expect(() => billingIstemcisi(ortam)).not.toThrow()
    expect(() => billingIstemcisi({ ...ortam, BILLING_CLIENT_ID: 'cli_live_x' })).toThrow()
    expect(() => billingIstemcisi({ ...ortam, BILLING_SECRET_KEY: '' })).toThrow()
  })
  it('yayında yalnız canlı istemci kimliği; boşluk temizlenir, hata anahtarı yazmaz', () => {
    const canli = (ek) => () => billingIstemcisi({ ...ortam, BILLING_CLIENT_ID: 'cli_live_x', BILLING_SECRET_KEY: 'gizli', ...ek }, {}, true)
    expect(canli({})).not.toThrow()
    expect(canli({ BILLING_CLIENT_ID: ' cli_live_x\n' })).not.toThrow()
    expect(canli({ BILLING_SECRET_KEY: 'sk_test_x' })).not.toThrow()
    expect(canli({ BILLING_CLIENT_ID: 'cli_test_x' })).toThrow('test kimliği')
    expect(canli({ BILLING_CLIENT_ID: 'cokgizli', BILLING_SECRET_KEY: 'cli_live_x' })).toThrow(/^(?!.*cokgizli).*başka bir değer/)
    expect(canli({ BILLING_SECRET_KEY: 'cli_live_x' })).toThrow('BILLING_SECRET_KEY')
  })
})

it('satış herkese açılmadan önce satıcı bilgisi doldurulmuş olmalı (ön bilgilendirmede zorunlu)', async () => {
  const { ODEME_HERKESE } = await import('../../src/odeme/ayar.ts')
  const { saticiTamam } = await import('../../src/odeme/satis.ts')
  if (ODEME_HERKESE) expect(saticiTamam()).toBe(true)
})
