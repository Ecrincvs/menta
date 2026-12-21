# Asset Lisans Kaydı

Her harici asset burada kayıtlı olmalıdır. Lisansı belirsiz içerik projeye girmez.

| Klasör / Dosya | Kaynak | Lisans | Not |
|---|---|---|---|
| `objects/*.png` | Microsoft Fluent Emoji (3D stil) — https://github.com/microsoft/fluentui-emoji | MIT © Microsoft Corporation | 256×256 PNG, değiştirilmeden kullanılıyor. Lisans metni: `objects/LICENSE-fluentui-emoji.txt` |
| `objects/trflag.png` | Türk bayrağı simgesi — proje için SVG'den çizildi (Fluent stiline uyumlu) | Proje sahibi | Harici kaynak yok |
| `art/characters/*.webp`, `art/backgrounds/*.webp` | OpenAI görsel modelleriyle (gpt-image-1.5 / gpt-image-2) proje için üretildi; tarifler `scripts/art/prompts.mjs`, kayıt `art/generation-log.jsonl` | OpenAI kullanım koşullarına göre çıktıların hakları kullanıcıya aittir | Özgün karakterler; bilinen bir markayı taklit etmez |
| Maskot "Fındık" (SVG yedek), çocuk avatarları, 3D dünya, UI | Minik Kaşifler projesi için özgün olarak kodla üretildi (SVG / Three.js) | Proje sahibi | Harici kaynak yok |
| `art/ui/maceraya-basla.webp` | Proje sahibinin sağladığı buton görseli ("Parlak Mor Macera Butonu"); boyutlandırılıp webp'ye çevrildi | Proje sahibi | Karşılama ekranındaki "Maceraya Başla" butonu |
| Yazı tipleri: Baloo 2, Nunito | Google Fonts | SIL Open Font License 1.1 | CDN üzerinden yükleniyor |
| Ses efektleri | Web Audio API ile çalışma anında sentezleniyor (`src/audio/sfx.ts`) | Proje sahibi | Dosya yok |
| Sesli yönergeler | Tarayıcının Web Speech API (tr-TR) sesi | Cihazın sesi | Profesyonel seslendirme ile değiştirilecek |

## Eğitim Paneli ve hazır kaşifler (kullanıcının verdiği referans görsellerden kırpıldı)
- `art/panel/*.webp` ← `docs/reference/egitim-paneli-referans.png` (`node scripts/art/panel-kirp.mjs`)
- `art/characters/kasif-*.webp` (9 kaşif, tam boy + baş-omuz) ← `docs/reference/karakter-seti-referans.png` (`node scripts/art/karakter-kirp.mjs`)
- Kaynak: proje sahibinin kendi ürettirdiği görseller; düşük çözünürlüklü kırpmalar, ayrı ve temiz dosyalar gelince değiştirilecek.

## Kod kitaplığı: chess.js
- Satranç kuralları (geçerli hamle, şah, mat, pat) için `chess.js` 1.4.0 kullanılır. Lisans: BSD-2-Clause, ücretsiz. Kaynak: https://github.com/jhlywa/chess.js
- Satranç taşları görsel dosya değil, yazı tipindeki standart Unicode satranç simgeleridir.

## MentaDers logosu ve giriş sayfası
- `public/assets/art/logo-tilki.webp`: kullanıcının sağladığı "MentaDers Tilki Logosu" görselinden kesildi (referans: `docs/reference/mentaclass-logo-referans.png`). Giriş sayfası tasarım referansı: `docs/reference/mentaclass-giris-referans.png`.

## Kod kitaplığı: pdf.js
- Ödevlendirmede öğretmenin yüklediği PDF’ten metin çıkarmak için `pdfjs-dist` 4.10 kullanılır (Mozilla, Apache-2.0, ücretsiz). Dosya yalnızca tarayıcıda okunur; hiçbir yere gönderilmez.

## Yazı tipleri (paket içinde)
- **Baloo 2** — Ek Type; SIL Open Font License 1.1; kaynak: npm `@fontsource/baloo-2`
- **Nunito** — Vernon Adams ve Nunito Project yazarları; SIL Open Font License 1.1; kaynak: npm `@fontsource/nunito`

## E-posta görselleri (`public/assets/eposta/`)
- `findik-zarf.jpg`, `cayir.jpg` — proje sahibinin Google Gemini ile ürettiği doğrulama e-postası tasarımından (2026-12-20) kesildi; projeye ait özgün maskot Fındık. Kayıt ve şifre yenileme e-posta şablonlarında kullanılır (`docs/eposta/`).

## Abonelik sayfası üst görseli
- `public/assets/art/panel/abonelik-hero.webp`: proje sahibinin sağladığı abonelik tasarımından (`docs/reference/abonelik-aylik-referans.png`, 2026-12-21) `scripts/art/abonelik-kirp.mjs` ile kesildi.
