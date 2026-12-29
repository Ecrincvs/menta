# Asset Lisans Kaydı

Her harici asset burada kayıtlı olmalıdır. Lisansı belirsiz içerik projeye girmez.

| Klasör / Dosya | Kaynak | Lisans | Not |
|---|---|---|---|
| `objects/*.png` | Microsoft Fluent Emoji (3D stil) — https://github.com/microsoft/fluentui-emoji | MIT © Microsoft Corporation | 256×256 PNG, değiştirilmeden kullanılıyor. Lisans metni: `objects/LICENSE-fluentui-emoji.txt` |
| `objects/bottle.png` | Su şişesi — proje sahibinin deney görselinden (`art/lab/08/plastik-sise.webp`) | Proje sahibi | Fluent’teki şampanya şişesinin yerine (2026-12-29) |
| `objects/glassbottle.png`, `oil.png`, `cork.png` | Cam şişe, zeytinyağı, mantar tıpa — proje için çizildi (`scripts/art/siseler.mjs`) | Proje sahibi | Harici kaynak yok |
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

## Menta Lab
- `art/lab/01/*.webp` ← `docs/reference/lab-01-fasulye.jpg` (`python scripts/art/lab-01-fasulye.py`): proje sahibinin Gemini görselinden kesildi (2026-12-21).
- `art/lab/02/*` ← `docs/reference/lab-02-yuzme.jpg` ve `lab-02-yuzme-sade.jpg` (`python scripts/art/lab-02-yuzme.py`): proje sahibinin Gemini görsellerinden kesildi (2026-12-21); `top.svg` kodla çizildi.
- `art/lab/03/*.webp` ← `docs/reference/lab-03-renkler.jpg` (`python scripts/art/lab-03-renkler.py`): proje sahibinin Gemini görselinden kesildi (2026-12-21).
- `art/lab/04/*.webp` ← `docs/reference/lab-04-besinler-bos.png`, `art/lab/05/*.webp` ← `docs/reference/lab-05-trafik.jpg` (`python scripts/art/lab-04-besinler.py`, `lab-05-trafik.py`): proje sahibinin Gemini görsellerinden kesildi (2026-12-21).
- `art/lab/06/*.webp` ← `docs/reference/lab-06-gizemli-kutu.png`, `art/lab/07/*.webp` ← `docs/reference/lab-07-valizler.png` (`scripts/art/lab-06-gizemli-kutu.py`, `lab-07-mevsimler.py`): proje sahibinin görsellerinden kesildi (2026-12-21).
- `art/lab/09/*.webp` ← `docs/reference/lab-09-pusula.jpg` (`scripts/art/lab-09-pusula.py`): proje sahibinin görsellerinden kesildi (2026-12-21).
- `art/lab/10/*.webp` ← `docs/reference/lab-10-dogal-yapay.jpg` (`scripts/art/lab-10-dogal-yapay.py`): proje sahibinin görsellerinden kesildi (2026-12-21).
- `art/lab/08/*.webp` ← `docs/reference/lab-08-geri-donusum.jpg` (`scripts/art/lab-08-geri-donusum.py`): proje sahibinin görsellerinden kesildi (2026-12-21).
- `art/lab/11/*.webp` ← `docs/reference/lab-11-tatlar.jpg` (`scripts/art/lab-11-tatlar.py`): proje sahibinin görsellerinden kesildi (2026-12-21).
- `art/lab/12/*.webp` ← `docs/reference/lab-12-kuvvet.jpg` (`scripts/art/lab-12-kuvvet.py`): proje sahibinin görsellerinden kesildi (2026-12-21).
- `art/lab/13/*` ← `docs/reference/lab-13-haller.jpg` (`scripts/art/lab-13-haller.py`): proje sahibinin görsellerinden kesildi (2026-12-21).
- `art/lab/14/*` ← `docs/reference/lab-14-ses.jpg` (`scripts/art/lab-14-ses.py`): proje sahibinin görsellerinden kesildi (2026-12-21).
- `art/lab/15/*` ← `docs/reference/lab-15-golge.jpg` (`scripts/art/lab-15-golge.py`): proje sahibinin görsellerinden kesildi (2026-12-21).
- `art/lab/16/*` ← `docs/reference/lab-16-miknatis.jpg` (`scripts/art/lab-16-miknatis.py`): proje sahibinin görsellerinden kesildi (2026-12-21); `atac.svg` kodla çizildi.
- `art/lab/17/*` ← `docs/reference/lab-17-surtunme.jpg` (`scripts/art/lab-17-surtunme.py`): proje sahibinin görsellerinden kesildi (2026-12-21).
- `art/lab/18/*` ← `docs/reference/lab-18-besin-testi.jpg` (`scripts/art/lab-18-besin.py`): proje sahibinin görsellerinden kesildi (2026-12-21); `kagit.svg` kodla çizildi.
- `art/lab/19/*` ← `docs/reference/lab-19-devre.jpg` (`scripts/art/lab-19-devre.py`): proje sahibinin görsellerinden kesildi (2026-12-21); `i-ampul.svg` ve `i-kablo.svg` kodla çizildi, masa kenarı 18. deneyin resminden.
- `art/lab/20/uzay.webp`, `ay.webp`, `tilki.webp` ← `docs/reference/lab-20-dunya.jpg` (`scripts/art/lab-20-dunya.py`): proje sahibinin görsellerinden kesildi (2026-12-21). `art/lab/20/dunya.webp`: NASA Blue Marble, “Land shallow topo 2048.jpg” haritasından küreye çevrildi — kamu malı (Public domain), https://commons.wikimedia.org/wiki/File:Land_shallow_topo_2048.jpg
- `art/lab/*.webp` ← `docs/reference/menta-lab-referans.jpg` (`node scripts/art/lab-kirp.mjs`): proje sahibinin Gemini ile ürettirdiği görselden kırpıldı (2026-12-21). Pusula harfleri ve geri dönüşüm kutusu renkleri doğru bilgiye göre düzeltildi.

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

## Soru Kutusu görselleri (`public/assets/art/kutu/`)
- `tilki.webp`, `kutu.webp`, `kup.webp`: proje sahibinin sağladığı Soru Kutusu tasarımından (`docs/reference/soru-kutusu-referans.png`, 2026-12-22) `scripts/art/kutu-kirp.py` ile kesildi.
- `kitaplar.webp`: aynı betikle, proje sahibinin sağladığı ebeveyn paneli tasarımından (`docs/reference/ebeveyn-paneli-referans.png`, 2026-12-22) kesildi.

## Zıpla Geç sahnesi (`public/assets/art/zipla/`)
- `manzara.webp`, `kopru.webp`: proje sahibinin sağladığı oyun tasarımından (`docs/reference/zipla-referans.png`, 2026-12-22) `scripts/art/zipla-kirp.py` ile hazırlandı.

## Solucan oyunu görselleri (`public/assets/art/yilan/`)
- Bütün dosyalar: proje sahibinin Google Gemini ile ürettirip sağladığı oyun tasarımından (`docs/reference/yilan-referans.jpeg`, 2026-12-22) `scripts/art/yilan-kirp.py` ile kesildi.
- `orman.webp`, `orman-dik.webp`: proje sahibinin Google Gemini ile ürettirip sağladığı arka plan (`docs/reference/yilan-arka-plan.jpeg`, 2026-12-22).

## Labirent, Fırlat, Kanat Çırp ve Kaşif Koşusu görselleri (`public/assets/art/oyun/`)
- Hepsi proje sahibinin sağladığı dört oyun tasarımından (`docs/reference/{labirent,firlat,kanat,kosu}-referans.jpeg`, 2026-12-22) `scripts/art/oyunlar-kirp.py` ile kesildi. Koşu sahnesinin ağaç tepeleri ve ufku `docs/reference/yilan-arka-plan.jpeg` görselinden (proje sahibi) alındı.

## Ders yolu ve etkinlik zemini (`public/assets/art/yol/`)
- `zemin.webp`, `zemin-dik.webp`: proje sahibinin Google Gemini ile ürettirip sağladığı arka plan (`docs/reference/yol-zemin.jpeg`, 2026-12-22); küçültüldü, dik ekran için kırpıldı.

## Canlı giriş sahnesi katmanları (`art/giris/katman/`)
`scripts/art/giris-katman.py` ile kesildi. Kaynaklar proje sahibinin görselleridir: giriş arka planı (`docs/reference/mentaclass-giris-arka-plan.png`) ve aynı tilkinin gözü açık hâli, yaprak ve kelebek (`tilki-gozu-acik.png`, `giris-yaprak-kelebek.png`, `giris-kelebek.png`, 2026-12-23). Kuşlar ve çimen tutamları kodla çizilir.

## Üyelik kartı resimleri (`art/giris/uye-*.webp`)
Proje sahibinin verdiği görselden (`docs/reference/uyelik-referans.png`) `scripts/art/uyelik-kirp.py` ile kesildi.

## Yarışma Modu resimleri (`art/yarisma/*.webp`)
Proje sahibinin verdiği görselden (`docs/reference/yarisma-mavi-referans.png`) `scripts/art/yarisma-kirp.py` ile kesildi; tabletteki amblem düz yuvarlakla değiştirildi. Simgeler kodda çizildi.

## Profil resimleri (`art/profil/*.webp`)
Proje sahibinin verdiği görsellerden (`docs/reference/profil-referans.png`, `profil-telefon-referans.png`) `scripts/art/profil-kirp.py` ile kesildi; başların yanındaki çizgiler ve seçim işareti temizlendi. Menü simgeleri kodda çizildi.

## Oyunlar sekmesi resimleri (`art/oyunlar/*.webp`)
Proje sahibinin verdiği görselden (`docs/reference/oyunlar-referans.png`) `scripts/art/oyunlar-sekme-kirp.py` ile kesildi. Simgeler kodda çizildi.

## Mavi giriş sahnesi (`art/giris/mavi/*.webp`)
`art/giris` resimlerinin `scripts/art/giris-mavi.py` ile yeniden renklendirilmiş hâli.

## “Kim giriyor?” anne-baba resmi
- `public/assets/art/giris/kim-veli.webp`: proje sahibinin sağladığı tasarımdan (`docs/reference/kim-giriyor-referans.png`, 2026-12-23) `scripts/art/kim-kirp.py` ile kesildi.

## Tanıtım filmi
- `public/assets/video/tanitim.mp4`, `tanitim.webp` (2026-12-27): açılış ve kapanıştaki tilki klipleri proje sahibinin sağladığı videolar (Gemini ile üretilmiş); ortası uygulamanın kendi ekran kayıtları. Sesler ElevenLabs: anlatıcı “Sevimino” (kütüphane), tilki proje sahibinin kendi hesabına eklediği çocuk sesi; müzik koddan sentezlendi (`tanitim/muzik.mjs`, `tanitim/giris-kurgu.py`).

## Ana sayfa kartları
- `public/assets/art/ana/*.webp` (2026-12-28): proje sahibinin sağladığı tasarımdan (`docs/reference/ana-sayfa-referans.png`) `scripts/art/ana-kirp.py` ile kesildi; görsel önce yerelde Real-ESRGAN (BSD-3) ile 4 kat netleştirildi, bozulan küçük ayrıntılar kodla yeniden çizildi. `simge-*.svg`: projeye özgü çizim.

## Tanıtım sayfasının üst kısmı
- `public/assets/art/tanitim/ust-*.webp` (2026-12-28): proje sahibinin sağladığı tasarımdan (`docs/reference/tanitim-referans-3.png`) `scripts/art/tanitim-3-kirp.py` ile kesildi; görsel önce yerelde Real-ESRGAN (BSD-3) ile 4 kat netleştirildi. `ust-kapak.webp` tanıtım filminin 1,45. saniyesindeki karedir.
- `public/assets/art/tanitim/manzara.webp`, `masal-*.webp`, `ust-{ders,oyun,plan,test}.webp` (2026-12-28, yenilendi): proje sahibinin sağladığı görsellerden (`docs/reference/tanitim-zemin-5.png`, `tanitim-referans-4.png`); yerelde Real-ESRGAN (BSD-3) ile netleştirildi, kesim `scripts/art/tanitim-4-kirp.py`.

## Testler sayfası simgeleri
- `public/assets/art/testler/*.webp` (2026-12-28): proje sahibinin sağladığı tasarımdan (`docs/reference/testler-referans-3.png`; deney şişesi ve küre `ana-sayfa-referans.png`) `scripts/art/testler-kirp.py` ile kesildi; önce yerelde Real-ESRGAN (BSD-3) ile 4 kat netleştirildi.

## Üyelik sayfası resimleri
- `public/assets/art/giris/{uye-*,cali-*}.webp` (2026-12-28): proje sahibinin sağladığı tasarımdan (`docs/reference/uyelik-referans-2.png`) `scripts/art/uyelik-kirp.py` ile kesildi; önce yerelde Real-ESRGAN (BSD-3) ile 4 kat netleştirildi.
