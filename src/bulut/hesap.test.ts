import { describe, expect, it, vi } from 'vitest'
import { beklemeSuresi, hataYazi, kodTemizle } from './hesap'

/** Supabase AuthApiError benzeri nesne */
const hata = (message: string, code?: string) => Object.assign(new Error(message), { code })

describe('beklemeSuresi', () => {
  it('sunucunun bekletme süresini okur', () => {
    expect(beklemeSuresi(new Error('For security purposes, you can only request this after 27 seconds.'))).toBe(27)
    expect(beklemeSuresi(new Error('email rate limit exceeded'))).toBeUndefined()
    expect(beklemeSuresi(null)).toBeUndefined()
  })
})

describe('hataYazi', () => {
  it('sunucu hata kodunu metinden önce tanır', () => {
    expect(hataYazi(hata('Email not confirmed', 'email_not_confirmed'))).toContain('6 haneli kodu')
    expect(hataYazi(hata('For security purposes, you can only request this after 27 seconds.', 'over_email_send_rate_limit'))).toContain('az önce gönderdik')
    expect(hataYazi(hata('Token has expired or is invalid', 'otp_expired'))).toContain('süresi dolmuş')
    expect(hataYazi(hata('Invalid login credentials', 'invalid_credentials'))).toBe('E-posta ya da şifre yanlış.')
    expect(hataYazi(hata('New password should be different from the old password.', 'same_password'))).toContain('farklı')
  })
  it('kodu olmayan eski iletileri de çevirir', () => {
    expect(hataYazi(hata('Error sending confirmation email'))).toContain('gönderilemedi')
    expect(hataYazi(hata('Token has expired or is invalid'))).toContain('süresi dolmuş')
    expect(hataYazi(hata('Password should be at least 6 characters.'))).toBe('Şifre en az 6 karakter olmalı.')
    expect(hataYazi(hata('Password should contain at least one character of each: abc, 123'))).toContain('zayıf')
    expect(hataYazi(new TypeError('Failed to fetch'))).toContain('İnternete')
  })
  it('tanınmayan hatada nedeni gösteren kısa iz ekler', () => {
    const uyari = vi.spyOn(console, 'warn').mockImplementation(() => {})
    expect(hataYazi(hata('Something odd', 'unexpected_failure'))).toBe('İşlem yapılamadı. Biraz sonra yeniden dene. (unexpected_failure)')
    expect(hataYazi(hata('Database error saving new user'))).toMatch(/\(database_error_saving_new\)$/)
    uyari.mockRestore()
  })
})

describe('kodTemizle', () => {
  it('yalnızca rakamları bırakır', () => {
    expect(kodTemizle(' 482 065 ')).toBe('482065')
    expect(kodTemizle('48-20-65')).toBe('482065')
  })
})
