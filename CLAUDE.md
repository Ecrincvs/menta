# Minik Kaşifler — Proje Rehberi

1–4. sınıf öğrencileri için 3D oyun dünyasında oyunla öğrenme platformu. Arayüz, içerik ve yorumlar Türkçe.
Öncelik sırası: **görsel kalite → çocuk deneyimi → eğitici oyun mekaniği**.

## Komutlar
- `npm run dev` — geliştirme sunucusu (http://localhost:5173)
- `npm test` — öğrenme çekirdeği birim testleri (vitest)
- `npm run typecheck` / `npm run build`
- `npm run art -- --only <id>` — OpenAI ile referans kalitesinde görsel üretimi (ücretli; önce kullanıcıya tutarı bildir, bkz. raster-art-pipeline skill)
- `npm run build && npm run sinif` — Yarışma Modu sınıf sunucusu (okul ağında, port 5174): uygulamayı ve yarışma odalarını açar; öğrenciler aynı Wi-Fi'den kodla/QR ile katılır. Veri okul dışına çıkmaz, sohbet yok (`scripts/yarisma-sunucu.mjs`)
- `npm run lab-test` — dev sunucusu açıkken Menta Lab’daki 20 deneyi baştan sona çözer (`CIHAZ=telefon`, `SADECE=id,id`)
- `npm run smoke` — dev sunucusu açıkken gerçek Chrome ile uçtan uca test: tüm ekranları gezer, iki oyunu baştan sona oynar, `screenshots/` klasörüne görüntü alır, konsol hatası varsa başarısız olur. **Her geliştirme aşamasından sonra çalıştır ve görüntülere bak.**

## Mimari
- `src/App.tsx` — ekran yönetimi (zustand `screen`), karşılama + dünya ekranlarında kalıcı 3D katman
- `src/world/` — React Three Fiber dünyası (`WorldScene.tsx`, `parts/`). Etiketler DOM'da, `LabelProjector` ile yansıtılır (drei `<Html>` KULLANMA: React 19 ile kök sökme yarışı yaratıyor)
- `src/characters/` — maskot **Fındık** (SVG rig, 10 poz) ve çocuk avatarı (özelleştirilebilir)
- `src/screens/` — karşılama, sınıf seçimi, dünya katmanı, ders dünyası, avatar, ebeveyn paneli
- `src/games/` — `GameShell` + `useRoundEngine` ortak çatısı; oyunlar `registry` ile lazy yüklenir
- `src/learning/` — saf fonksiyonlar: ustalık/uyarlanabilir seviye (`mastery.ts`), soru üreticileri (`questions.ts`), tohumlu rng
- `src/content/games.ts` — etkinlik kataloğu (sınıf + MEB kodu + tema); `src/content/generators/` — sınıfa göre soru üreticileri; `docs/meb/` resmî program metinleri
- `src/games/quiz/` — ortak oyun motoru (seçmeli, baloncuk, hikâye, tren, sepetlere ayırma)
- `src/yarisma/` — Yarışma Modu çekirdeği: `motor.ts` (puan/sıralama/karakter rakip, saf), `sorular.ts` (ders üreticilerinden + Mantık/Genel Kültür havuzu), `oda.ts` (oda yöneticisi + ağ istemcisi); ekranlar `src/screens/yarisma/` (referans `docs/reference/yarisma-modu-referans.png`)
- `src/art/` — sanat yuvaları (raster illüstrasyon varsa onu, yoksa SVG/3D yedeği gösterir); `src/world/PaintedWorld.tsx` boyanmış ana dünya
- `src/kitaplar/` — MentaBooks: `tipler.ts` (paketler, sınır, filtre; saf), `veri.ts` (Supabase), `parcalar.tsx`, `SponsorluAlan.tsx`; ekranlar `KitaplarSekmesi`, `KitapEkranlari`, `OgretmenMagaza`, `YoneticiPaneli`; şema `docs/bulut/mentabooks.sql` (yetki ve yükleme sınırı veritabanında)
- `src/kutu/` — **Soru Kutusu**: ilk denemede yanlış yapılan soru kutuya düşer (`useRoundEngine` → `onSoru`), `benzer.ts` aynı etkinliğin üreticisinden sayısı/kelimesi farklı benzerini seçer (yapay zekâ yok), 2 doğruda kutudan çıkar (`kural.ts`, saf); kart ana sayfada derslerin altında ve Görevlerim'de. Uçtan uca test: `node scripts/kutu-test.mjs`
- Ada sonu oyunlarının tasarımı: **Zıpla Geç** (`ZiplaView.tsx`, referans `docs/reference/zipla-referans.png`, kesim `scripts/art/zipla-kirp.py`) ve **Solucan** (`SolucanView.tsx` + `GameShell` `tema='orman'`, referans `yilan-referans.jpeg`, kesim `yilan-kirp.py`), **Labirent / Fırlat / Kanat Çırp / Kaşif Koşusu** (`LabirentView`, `FirlatView`, `KanatView`, `KosuView`; ortak parçalar `oyunParca.tsx`, `GameShell` `tema`, CSS `.mk-masal-*`; referanslar `{labirent,firlat,kanat,kosu}-referans.jpeg`, kesim `oyunlar-kirp.py <oyun>`); test (altı ekran boyutu, gerçekten oynar): `node scripts/ada-oyun-test.mjs` (`OYUN=`, `SADECE=` ile seçilir)
- `src/screens/yolTasarim.tsx` — ders yolu, ada, harf ve serbest oyun sayfalarının ortak görünümü (`YolZemin`, `AdaDiski`, `EtkinlikKarti`, `OyunKarti`); zemin proje sahibinin resmi (`docs/reference/yol-zemin.jpeg`), soru ekranlarında da `YolZemin`; bu sayfalarda maskot ve üstte “devam et” kartı yok (proje sahibi 2026-12-22, göz yoruyordu); test (5 ekran boyutu): `node scripts/yol-ekranlar.mjs` (`BOYUT=`, `SADECE=`)
- `src/content/ek15/` — **15 soruluk tur** (şimdilik yalnız 2. sınıf, `tur.ts` → `UZUN_TUR`): etkinliklere yazılmış ek sorular (`tr2a–d`, `my2`, `hb2a–b`; satır biçimi `kit.ts`), turda aynı soru iki kez çıkmaz; hafıza/balon gibi oyun turları normal sayıda kalır. Yarım kalan tur `src/games/yarimTur.ts` + store `yarim`: girişte “Kaldığın yerden devam et / Baştan başla”. Test: `node scripts/yarim-test.mjs`
- `src/lab/` — **Menta Lab** (20 deney): `experimentsData.ts` (liste, adımlar, açıklama, MEB kodu/notu), `soundEffects.ts`, `parcalar.tsx` (sürükle-bırak, kaydırıcı, sahne, efekt), `deneyler/` (referans resmi gelen deneyler kendi dosyasında: `Fasulye`…`Dunya`; ortak `kadraj.ts`, `Rehber.tsx`; resimler `scripts/art/lab-NN-*.py` ile kesilir), `DeneyScreen` (Deneyi Yap → Neden Böyle Oldu?; başta tahmin sorusu yok, üstte aşama şeridi yok, proje sahibi 2026-12-21), `LabSekmesi`; referans `docs/reference/menta-lab-referans.jpg`
- `src/audio/` — sentezlenmiş SFX (Web Audio) + Türkçe TTS (Web Speech)
- `src/styles/tokens.css` — tasarım tokenları
- `public/assets/` — görseller; her harici asset `public/assets/LICENSES.md` içine kaydedilir

## Proje skill'leri (`.claude/skills/`)
| Skill | Ne zaman |
|---|---|
| `educational-game-designer` | yeni oyun tasarımı, zorluk, ödül |
| `premium-ui-ux-designer` | ekran/bileşen tasarımı, görsel QA |
| `3d-environment-designer` | 3D sahne, ışık, kamera, performans |
| `animation-specialist` | karakter pozları, geçişler, Rive/Lottie entegrasyonu |
| `educational-content-designer` | MEB uyumlu soru/içerik |
| `game-mechanics-developer` | oyun kodu, sürükle-bırak, puanlama |
| `accessibility-child-safety` | erişilebilirlik, sesli rehberlik, KVKK, ebeveyn kontrolü |
| `art-director` | referansa uyum denetimi, görsel QA, stil incili |
| `painterly-illustrator` | SVG sahne/karakterlerde derinlik, hacim, ışık |
| `raster-art-pipeline` | dışarıda üretilen illüstrasyonları alma (sanat yuvaları, promptlar) |
| `3d-render-polish` | 3D ışık, bloom/vinyet, bulut denizi, malzeme |
| `skill-forge` | yeni skill gerektiğinde |

## Değişmez kurallar
- Dış reklam ağı, açık sohbet, çocuğa uygulama içi satın alma, kontrolsüz yapay zekâ sohbeti yok. Kişisel veri: e-posta (hesap) + takma ad + avatar + sınıf; öğretmen mağazası açanlar için mağaza profili.
- Tek istisna (2026-12-10, proje sahibinin kararı): **MentaBooks** — öğretmen kitapları. Sponsorlu kitaplar YALNIZCA Görevlerim'de, "Sponsorlu" etiketiyle gösterilir; ana sayfaya reklam/sponsorlu alan konmaz. Öğrencide uygulama dışına çıkan her bağlantı ebeveyn kapısından geçer. Ücret yalnızca öğretmen aboneliğidir. **Şu an arşivde** (2026-12-10): `src/kitaplar/ayar.ts` içindeki `MENTABOOKS_ACIK = false`; kod ve veritabanı duruyor, kullanıcı sayısı artınca açılacak. Kapalıyken uygulamada hiçbir kitap/sponsorlu alan görünmez.
- Kazanım kodlarını uydurma (`meb: 'TODO-dogrula'`), bkz. `docs/CURRICULUM.md`.
- Bilinen karakter/oyunları kopyalama; özgün tasarım.
- Lisansı belirsiz asset kullanma.
