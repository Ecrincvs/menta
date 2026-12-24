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
- `src/yarisma/` — Yarışma Modu çekirdeği: `motor.ts` (puan/sıralama/karakter rakip, saf), `sorular.ts` (ders üreticilerinden + Mantık/Genel Kültür havuzu), `oda.ts` (oda yöneticisi + ağ istemcisi); ekranlar `src/screens/yarisma/` — mavi tasarım, sınıf seçiminden soru ve sonuç ekranına kadar hepsi (referans `docs/reference/yarisma-mavi-referans.png`, kesim `scripts/art/yarisma-kirp.py`, simgeler `ikonlar.tsx`); test (altı ekran boyutu, bir maç oynar): `node scripts/yarisma-ekranlar.mjs` (`BOYUT=`)
- `src/art/` — sanat yuvaları (raster illüstrasyon varsa onu, yoksa SVG/3D yedeği gösterir); `src/world/PaintedWorld.tsx` boyanmış ana dünya
- `src/kitaplar/` — MentaBooks: `tipler.ts` (paketler, sınır, filtre; saf), `veri.ts` (Supabase), `parcalar.tsx`, `SponsorluAlan.tsx`; ekranlar `KitaplarSekmesi`, `KitapEkranlari`, `OgretmenMagaza`, `YoneticiPaneli`; şema `docs/bulut/mentabooks.sql` (yetki ve yükleme sınırı veritabanında)
- `src/kutu/` — **Soru Kutusu**: ilk denemede yanlış yapılan soru kutuya düşer (`useRoundEngine` → `onSoru`), `benzer.ts` aynı etkinliğin üreticisinden sayısı/kelimesi farklı benzerini seçer (yapay zekâ yok), 2 doğruda kutudan çıkar (`kural.ts`, saf); kart ana sayfada derslerin altında ve Görevlerim'de. Uçtan uca test: `node scripts/kutu-test.mjs`
- Ada sonu oyunlarının tasarımı: **Zıpla Geç** (`ZiplaView.tsx`, referans `docs/reference/zipla-referans.png`, kesim `scripts/art/zipla-kirp.py`) ve **Solucan** (`SolucanView.tsx` + `GameShell` `tema='orman'`, referans `yilan-referans.jpeg`, kesim `yilan-kirp.py`), **Labirent / Fırlat / Kanat Çırp / Kaşif Koşusu** (`LabirentView`, `FirlatView`, `KanatView`, `KosuView`; ortak parçalar `oyunParca.tsx`, `GameShell` `tema`, CSS `.mk-masal-*`; referanslar `{labirent,firlat,kanat,kosu}-referans.jpeg`, kesim `oyunlar-kirp.py <oyun>`); test (altı ekran boyutu, gerçekten oynar): `node scripts/ada-oyun-test.mjs` (`OYUN=`, `SADECE=` ile seçilir)
- `src/screens/yolTasarim.tsx` — ders yolu, ada, harf ve serbest oyun sayfalarının ortak görünümü (`YolZemin`, `AdaDiski`, `EtkinlikKarti`, `OyunKarti`); zemin proje sahibinin resmi (`docs/reference/yol-zemin.jpeg`), soru ekranlarında da `YolZemin`; bu sayfalarda maskot ve üstte “devam et” kartı yok (proje sahibi 2026-12-22, göz yoruyordu); test (5 ekran boyutu): `node scripts/yol-ekranlar.mjs` (`BOYUT=`, `SADECE=`)
- `src/content/ek15/` — **15 soruluk tur** (şimdilik yalnız 2. sınıf, `tur.ts` → `UZUN_TUR`): etkinliklere yazılmış ek sorular (`tr2a–d`, `my2`, `hb2a–b`; satır biçimi `kit.ts`), turda aynı soru iki kez çıkmaz; hafıza/balon gibi oyun turları normal sayıda kalır. Yarım kalan tur `src/games/yarimTur.ts` + store `yarim`: girişte “Kaldığın yerden devam et / Baştan başla”. Test: `node scripts/yarim-test.mjs`
- `src/content/tekrarsiz.ts` — **turda tekrar yok** (2026-12-24, bütün sınıflar): turda çıkan nesne/sözcük/çift bir daha sorulmaz; torba azalınca öğeler tek tek sorulur, biterse aynı adanın öbür etkinliklerinden soru gelir. 2. sınıf torbalarının ekleri `torbaEk.ts`: **yalnız 2026–2027'de okutulan MEB ders kitaplarında geçen öğeler** (`docs/meb-kitaplar`), kitapta yoksa eklenmez. Test `tekrarsiz.*.test.ts`, ekran `node scripts/tekrarsiz-ekranlar.mjs` (`BOYUT=`)
- `src/lab/` — **Menta Lab** (20 deney): `experimentsData.ts` (liste, adımlar, açıklama, MEB kodu/notu), `soundEffects.ts`, `parcalar.tsx` (sürükle-bırak, kaydırıcı, sahne, efekt), `deneyler/` (referans resmi gelen deneyler kendi dosyasında: `Fasulye`…`Dunya`; ortak `kadraj.ts`, `Rehber.tsx`; resimler `scripts/art/lab-NN-*.py` ile kesilir), `DeneyScreen` (Deneyi Yap → Neden Böyle Oldu?; başta tahmin sorusu yok, üstte aşama şeridi yok, proje sahibi 2026-12-21), `LabSekmesi`; referans `docs/reference/menta-lab-referans.jpg`
- `src/components/CanliSahne.tsx` — **canlı giriş sahnesi**: giriş sayfasının tilkili resmi katmanlardan kurulur (göz kırpma, bakış, ağız, kulak, kuyruk, nefes; bulut, yaprak, kelebek, kuş); yerleşim ve tasarım değişmez, sakin modda durağan. Kesim `scripts/art/giris-katman.py` (`girisKatman.ts` üretir), test `node scripts/giris-canli.mjs` (`BOYUT=`)
- **Üyelik** (2026-12-23): **tek aile hesabı** — veli ve çocuk aynı e-postayı kullanır (proje sahibi; çocuğun e-postası olmaz). Dört kart var (öğrenci, öğretmen, veli, sınıf üyeliği; `UyelikSayfasi.tsx`, referans `uyelik-referans.png`, kesim `scripts/art/uyelik-kirp.py`), Öğrenci ve Veli aynı aile hesabını açar: çocuğun takma adı + sınıfı, velinin e-postası, 4 haneli veli şifresi. Hesaptaki tür yalnız `ogrenci` (aile) ya da `ogretmen`. Giriş (`GirisScreen.tsx`, referans `uye-girisi-referans.png`) → **Kim giriyor?** (`KimScreen.tsx`, referans `kim-giriyor-referans.png`, kesim `scripts/art/kim-kirp.py`, test `scripts/kim-ekranlar.mjs`) → çocuk oyuna, veli şifresiyle Ebeveyn Paneli’ne. Veli şifresi: `src/bulut/veliPin.ts` (tuzlu özet, store `veliPin`), kapı `VeliKapisi.tsx`; eski hesapta panele ilk girişte belirlenir, unutulursa hesap şifresiyle yenilenir. Sınıfa öğretmenin koduyla katılınır (`uyelik.ts`, `docs/bulut/uyelik.sql`). Test (canlıya istek gitmez): `PGLITE=<klasör> node scripts/uyelik-test.mjs`; çıkıştan sonra şifresiz geri girilmediği: `node scripts/cikis-test.mjs`. Üye olurken Gizlilik ve KVKK onay kutusu zorunludur (baştan işaretsiz; `kvkk_onay` hesaba yazılır); metin değişince `GIZLILIK_TARIHI` güncellenir
- **Profil** (`AvatarScreen.tsx`, 2026-12-23): solda açık turuncu menü, üst menü yok; 10 profil resmi (`avatarTypes.ts` → `PROFIL_RESIMLERI`, `avatar.resim`) yuvarlak rozetlerde görünür; oyunlardaki boydan kaşif resme göre seçilir (`kasif`), ayrı “Kaşifim” bölümü yok. Telefonda/dik tablette üstte tek sıra beyaz menü. Referans `docs/reference/profil-referans.png` (bilgisayar), `profil-telefon-referans.png` (telefon; mavi + turuncu renkler ikisinde de geçerli), kesim `scripts/art/profil-kirp.py`, test `node scripts/profil-ekranlar.mjs` (`BOYUT=`)
- **Oyunlar sekmesi** (`OyunlarSekmesi.tsx`, 2026-12-23): referans `docs/reference/oyunlar-referans.png`, kesim `scripts/art/oyunlar-sekme-kirp.py`; ölçüler `cqw` ile alanın genişliğine göre. Yuvarlak yüzler her yerde yeni profil çocuklarıdır (`yarisma/parcalar.tsx` → `Kim`). Test `node scripts/oyunlar-ekranlar.mjs` (`BOYUT=`)
- **Sınıf Üyeliği** (2026-12-23): dördüncü üyelik kartı (`Tur` `sinif`), öğretmenin koduyla aile hesabı açar ya da var olan hesapla katılır. Öğretmen ödevi sınıfa yükler (`OdevHedefi.tsx`: bütün sınıf / seçilenler / ortak çalışma), öğrencinin ana sayfasına kendiliğinden düşer (`src/bulut/sinifOdev.ts`), sonuç öğretmene gider (`SinifOdevleri.tsx`, `Siniflarim.tsx` → Ödevler / Katılım). Saf kurallar `src/odev/sinifOdevi.ts`; sunucu `docs/bulut/uyelik.sql`. Öğrenciler birbirine yazamaz. Test `PGLITE=<klasör> node scripts/sinif-sql-test.mjs` ve `scripts/uyelik-test.mjs`
- **Mavi giriş** (2026-12-23, deneme): giriş ekranı `GirisScreen.tsx` → `MAVI` değişkenleri, sahne `public/assets/art/giris/mavi/` (`scripts/art/giris-mavi.py`); logo mor; üyelik sayfası mor kalır. “Giriş Yap” ve “Hemen Üye Ol” tilki turuncusu; panelin yanına özellik listesi/kart konmaz (denendi, proje sahibi kaldırdı)
- **Çalışma Planım** (2026-12-24): `src/screens/CalismaPlani.tsx`, hesap `src/plan/plan.ts` (saf, yapay zekâ yok: pazartesi–cuma, zorlanılan konular önce, eksik kapatma günü en çok 30 dk, süre soru sayısından hesaplanır; plan haftada bir kurulur, store `planlar`), çizimler `PlanCizim.tsx`; referans `docs/reference/calisma-plani-referans.png`; veli Hedefler sayfasında görür. **Görevlerim arşivde** (`src/plan/ayar.ts` → `GOREVLER_ACIK = false`; kod duruyor, yeni yeri konuşulacak). Test `node scripts/plan-ekranlar.mjs` (`BOYUT=`)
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
