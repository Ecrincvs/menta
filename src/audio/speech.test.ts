import { describe, expect, it } from 'vitest'
import '../content/games'
import { guvenliMetin } from './speech'

describe('çocuğa uygun seslendirme — kısa sesler tek başına okunmaz', () => {
  const tekBasinaKisa = (l: string[]) => l.filter((p) => p.replace(/[^\p{L}]/gu, '').length <= 3)
  it('tek ünlü ya da hece hiçbir zaman ayrı bir ses parçası olmaz', () => {
    for (const m of ['e', 'ı', 'o', 'ö', 'a', 'u', 'ü', 'i', 'he', 'oh', 'ba', 'e. e harfi. Küçük e, büyük e.', 'ba. Duyduğun heceyi bul: ba', 'at. Kayıp harfi bul.', 'el. Bu kelimede le sesi nerede? Başında mı, ortasında mı, sonunda mı?'])
      expect(tekBasinaKisa(guvenliMetin(m)), m).toEqual([])
  })
  it('yalnız harf taşıyıcı cümleyle okunur', () => {
    expect(guvenliMetin('ı')).toEqual(['ı sesi.'])
    expect(guvenliMetin('e')).toEqual(['e sesi.'])
    expect(guvenliMetin('ba')).toEqual(['Hadi söyleyelim: ba.'])
  })
  it('sonraki cümle sesi zaten söylüyorsa kısa parça atılır, söylemiyorsa başına eklenir', () => {
    expect(guvenliMetin('ba. Duyduğun heceyi bul: ba')).toEqual(['Duyduğun heceyi bul: ba'])
    expect(guvenliMetin('at. Kayıp harfi bul.')).toEqual(['at, Kayıp harfi bul.'])
  })
  it('tek başına ünsüz harf Türkçe adıyla okunur (l → le), sözcüklerin içi değişmez', () => {
    expect(guvenliMetin('l harfi. Küçük l, büyük L.')).toEqual(['le harfi.', 'Küçük le, büyük le.'])
    expect(guvenliMetin('Büyük k harfini bul!')).toEqual(['Büyük ke harfini bul!'])
    expect(guvenliMetin('Lale ile Kemal okula gitti.')).toEqual(['Lale ile Kemal okula gitti.'])
  })
  it('uzun cümleler olduğu gibi kalır', () => {
    expect(guvenliMetin('Resimlerin adını içinden söyle. Doğru resme dokun!')).toEqual(['Resimlerin adını içinden söyle.', 'Doğru resme dokun!'])
  })
})
