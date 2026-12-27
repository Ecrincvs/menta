// Giriş sayfasının ayrıntılı tanıtım filmi: anlatım (ElevenLabs). Bölüm bölüm üretilir; dosyası olan bölüm yeniden üretilmez (kredi harcanmaz).
// node tanitim/giris-ses.mjs [bölüm ...]
import fs from 'node:fs'
const env = Object.fromEntries(fs.readFileSync('.env', 'utf8').split(/\r?\n/).filter((s) => s.includes('=')).map((s) => [s.slice(0, s.indexOf('=')).trim(), s.slice(s.indexOf('=') + 1).trim().replace(/^["']|["']$/g, '')]))
const KADIN = 'fM0UmX0B08tG6kSsMe7F', TILKI = 'XPBHIlFSO0gVQkrN43ms' // ikisini de proje sahibi seçti (2026-12-27): Sevimino · kendi eklediği çocuk sesi
export const B = {
  tilki: [TILKI, `Merhaba, ben Menta! Çocuğunuz ders çalışırken sıkılıyor mu? Gelin, dersleri onun için eğlenceli hale getirelim! Size MentaDers'i anlatayım!`],
  neden: [KADIN, `MentaDers, ilkokul çocuklarının derse severek başlaması ve odağını koruması için tasarlandı.`],
  yol: [KADIN, `Çocuğunuz sınıfını seçer ve kendi öğrenme dünyasına adım atar. Birinci sınıftan dördüncü sınıfa kadar, dersler MEB programına uygun. Her ders bir yol, her konu keşfedilecek yeni bir ada!`],
  ders: [KADIN, `Türkçede deyimleri anlamlarıyla eşleştirir, okuduğunu yorumlar, gerçek ve mecaz anlamı ayırt eder. Matematikte kesir problemleri çözer, denk kesirleri bulur, kesirleri sıralar. Hayat bilgisinde yönleri öğrenir, tarihî mekânları tanır. Fen bilimlerinde Dünya'nın hareketlerini inceler, sosyal bilgilerde ülkeleri başkentleriyle buluşturur. Eşleştirir, sıralar, gruplar, çözer. Yani yalnızca izlemez; dokunur, düşünür, kendi yapar!`],
  kutu: [KADIN, `Peki ya bir soruyu bilemezse? İşte asıl fark burada! O soru kaybolmaz, doğruca Soru Kutusu'na gider. Sonra benzerleri gelir: sayılar değişir, kelimeler değişir. Yani ezberlemez, gerçekten öğrenir. Bir doğru, bir doğru daha... ve soru kutudan çıkar!`],
  oyun: [KADIN, `Konu bitti mi? Şimdi oyun zamanı! Labirentte doğru kapıyı bulur, engellerin üstünden zıplar, solucanı doğru cevaba ulaştırır. Çünkü her oyunun içinde, o konunun soruları var. Yani oynarken de tekrar eder!`],
  lab: [KADIN, `Hangisi yüzer, hangisi batar? Ampul nasıl yanar? Menta Lab'da birbirinden eğlenceli deneyleri kendi elleriyle yapar, sonra da "Neden böyle oldu?" sorusunun cevabını keşfeder.`],
  veli: [KADIN, `Sevgili veliler, siz de hep yanındasınız. Haftalık çalışma planı, zorlandığı konulardan başlar; bugün ne çalışsak diye düşünmezsiniz. Ebeveyn Paneli'nde ne kadar çalıştığını, hangi derste zorlandığını görür, ekran süresini siz belirlersiniz. Reklam yok, açık sohbet yok. İçiniz rahat olsun.`],
  ogretmen: [KADIN, `Sevgili öğretmenler, MentaDers sizin de yanınızda! Sınıfınızı açın, kodunuzu paylaşın, öğrencileriniz Sınıf Üyeliği'yle katılsın. Sorularınızın PDF'ini yükleyin, ödeviniz dijitale dönüşsün. İster bütün sınıfa, ister seçtiğiniz öğrencilere, ister gruplara verin; ödev, öğrencinin ana sayfasına kendiliğinden düşsün. Kim yaptı, kim yapmadı, hangi soruda zorlanıldı? Hepsi tek ekranda!`],
  son: [KADIN, `Evde veliler, sınıfta öğretmenler, merkezde çocuğunuz! Üye olmadan hemen deneyin: mentaders nokta com!`],
  tilkison: [TILKI, `MentaDers! Öğrenirken eğlen!`],
}
const K = 'tanitim/ses/film'; fs.mkdirSync(K, { recursive: true })
for (const [ad, [ses, metin]] of Object.entries(B)) {
  if (process.argv.length > 2 && !process.argv.slice(2).includes(ad)) continue
  if (!fs.existsSync(`${K}/${ad}.mp3`)) {
    const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${ses}/with-timestamps?output_format=mp3_44100_128`, { method: 'POST', headers: { 'xi-api-key': env.ELEVENLABS_API_KEY, 'content-type': 'application/json' }, body: JSON.stringify({ text: metin, model_id: process.env.MODEL ?? 'eleven_v4', language_code: 'tr', voice_settings: { stability: 0.5, similarity_boost: 0.85 } }) })
    if (!r.ok) { console.log(ad, r.status, (await r.text()).slice(0, 400)); continue }
    const j = await r.json(); fs.writeFileSync(`${K}/${ad}.mp3`, Buffer.from(j.audio_base64, 'base64')); fs.writeFileSync(`${K}/${ad}.json`, JSON.stringify(j.alignment)); console.log(ad, 'üretildi, maliyet', r.headers.get('character-cost'))
  }
  const a = JSON.parse(fs.readFileSync(`${K}/${ad}.json`)); let k = '', b = 0; const s = []
  a.characters.forEach((c, i) => { if (!k) b = a.character_start_times_seconds[i]; if (/\s/.test(c)) { if (k) s.push(`${b.toFixed(2)} ${k}`); k = '' } else k += c }); s.push(`${b.toFixed(2)} ${k}`)
  console.log(`== ${ad} ${a.character_end_times_seconds.at(-1).toFixed(2)} sn\n${s.join(' | ')}`)
}
