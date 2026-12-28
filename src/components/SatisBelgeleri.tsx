import { PLANLAR } from '../odeme/paketler'
import { SATICI, SATIS_TARIHI } from '../odeme/satis'
/**
 * ÖN BİLGİLENDİRME, MESAFELİ SATIŞ SÖZLEŞMESİ, İPTAL VE İADE — TASLAK (docs/ODEME.md: yayından önce hukukçu inceler).
 * Dayanak: 6502 sayılı Kanun m. 48 ve 52; Mesafeli Sözleşmeler Yönetmeliği m. 5–12, 20. Yazı en az 12 punto (16 px) olmalıdır (m. 6).
 * Metin değişince src/odeme/satis.ts → SATIS_TARIHI güncellenir.
 */
const B = ({ children }: { children: React.ReactNode }) => <h3 className="mk-display mt-3 text-[18px] text-[#1b2559]">{children}</h3>
const P = ({ children }: { children: React.ReactNode }) => <p className="text-[16px] font-semibold leading-relaxed text-[#3b4468]">{children}</p>
const L = ({ children }: { children: React.ReactNode }) => <ul className="ml-5 list-disc text-[16px] font-semibold leading-relaxed text-[#3b4468]">{children}</ul>
const tl = (n: number) => `${n.toLocaleString('tr-TR')} TL`
const bos = (s: string) => s || 'yayından önce eklenecek'

export function SatisMetni() {
  return (
    <div className="flex flex-col gap-1.5 text-left">
      <h2 className="mk-title text-center text-[clamp(21px,5.4vw,27px)]">Satış Sözleşmesi ve İade Koşulları</h2>
      <P>Belge tarihi: {SATIS_TARIHI}. Ön bilgilendirme formu ile mesafeli satış sözleşmesi birlikte bu metindir. Sözleşme veli ile satıcı arasında kurulur; çocuklar satın alma yapamaz.</P>

      <B>1. Satıcı</B>
      <L>
        <li>Unvan: {bos(SATICI.unvan)}</li>
        <li>MERSİS ya da vergi numarası: {bos(SATICI.mersisVergi)}</li>
        <li>Adres: {bos(SATICI.adres)}</li>
        <li>Telefon: {bos(SATICI.telefon)}</li>
        <li>E-posta (şikâyet, iptal ve cayma bildirimi): {bos(SATICI.eposta)}</li>
      </L>

      <B>2. Alıcı</B>
      <P>MentaDers hesabının sahibi olan ve fatura formunda adını, soyadını ve adresini yazan 18 yaşından büyük velidir.</P>

      <B>3. Hizmet</B>
      <P>MentaDers, 1–4. sınıf öğrencileri için internet üzerinden kullanılan bir öğrenme uygulamasıdır. Her konunun ilk 4 etkinliği ücretsizdir. Menta Plus bütün etkinlikleri, deneyleri, Soru Kutusu’nu ve haftalık çalışma planını açar. Menta Pro bunlara ek olarak veliye ayrıntılı gelişim raporu verir. Güncel bir internet tarayıcısı ve internet bağlantısı gerekir. Paket, ödeme onaylanınca hesapta açılır; kargo ya da teslimat yoktur.</P>

      <B>4. Fiyat ve ödeme</B>
      <L>
        <li>{PLANLAR.plus.ad}: ayda {tl(PLANLAR.plus.aylik)} ya da yılda {tl(PLANLAR.plus.yillik)}</li>
        <li>{PLANLAR.pro.ad}: ayda {tl(PLANLAR.pro.aylik)} ya da yılda {tl(PLANLAR.pro.yillik)}</li>
      </L>
      <P>Fiyatlara bütün vergiler dahildir, ek masraf yoktur. Ödeme banka ya da kredi kartıyla, Stripe’ın güvenli sayfasında yapılır. Kart bilgisi MentaDers’e gelmez.</P>

      <B>5. Süre ve yenileme</B>
      <P>Abonelik belirsiz sürelidir. Seçtiğiniz döneme göre ayda ya da yılda bir, dönem başında aynı karttan ücret alınır ve siz iptal edene kadar sürer. Fiyat değişirse önceden e-postayla bildirilir; istemezseniz aboneliği bitirebilirsiniz.</P>

      <B>6. Cayma hakkı</B>
      <P>Satın aldığınız günden başlayarak <b>14 gün içinde</b>, sebep göstermeden ve ceza ödemeden cayabilirsiniz. Paketi kullanmış olmanız bunu değiştirmez. {bos(SATICI.eposta)} adresine hesabınızın e-postasını ve “cayma hakkımı kullanıyorum” yazmanız yeterlidir. Bildiriminiz ulaştıktan sonra 14 gün içinde ödemenin tamamı, ödeme yaptığınız karta iade edilir.</P>

      <B>7. İptal ve iade</B>
      <L>
        <li><b>Dönem sonunda bitirme:</b> Abonelik sayfası → Aboneliği yönet → Aboneliği iptal et. Yeni ücret alınmaz, paket ödenmiş dönemin sonuna kadar açık kalır.</li>
        <li><b>Hemen bitirme:</b> Aboneliği dilediğiniz zaman hemen de bitirebilirsiniz. {bos(SATICI.eposta)} adresine yazın. Fesih geçerli olduktan sonra 15 gün içinde, kullanılmayan günlerin ücreti kesinti yapılmadan aynı karta iade edilir.</li>
        <li><b>Hesap silinirse</b> abonelik yenilenmez. Kalan günlerin iadesi için hesabı silmeden önce ya da sildikten sonra e-posta gönderebilirsiniz.</li>
      </L>

      <B>8. Şikâyet ve uyuşmazlık</B>
      <P>Şikâyetinizi yukarıdaki e-posta adresine yazabilirsiniz. Uyuşmazlıkta, kanundaki parasal sınırlara göre yaşadığınız yerdeki tüketici hakem heyetine ya da dava açmadan önce arabulucuya başvurmak şartıyla tüketici mahkemesine başvurabilirsiniz.</P>

      <B>9. Kayıt</B>
      <P>Siparişi onayladığınızda onay zamanı, paket, tutar ve bu belgenin tarihi yasal yükümlülük gereği en az 3 yıl saklanır. Bu metnin bir kopyasını indirip saklayabilirsiniz.</P>
    </div>
  )
}

/** velinin kendinde kalacak kopya (Kanun m. 52/2) */
export function satisIndir() {
  const metin = document.querySelector<HTMLElement>('[data-satis-metni]')
  if (!metin) return
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([`<!doctype html><html lang="tr"><meta charset="utf-8"><title>MentaDers Satış Sözleşmesi (${SATIS_TARIHI})</title><body style="max-width:720px;margin:24px auto;padding:0 16px;font:16px/1.6 sans-serif">${metin.innerHTML}</body></html>`], { type: 'text/html' }))
  a.download = 'mentaders-satis-sozlesmesi.html'
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}

/** Herkese açık sayfa (mentaders.com/satis); ödeme kapalıyken açılmaz */
export function SatisSayfasi() {
  return (
    <main className="fixed inset-0 overflow-y-auto bg-[#fbf3ea] px-4 py-6">
      <div className="mx-auto flex w-[min(760px,100%)] flex-col gap-2 rounded-[24px] bg-white p-[clamp(16px,3vw,32px)] shadow-[0_12px_30px_rgba(70,50,140,0.12)]">
        <div data-satis-metni><SatisMetni /></div>
        <div className="mt-4 flex flex-wrap gap-3">
          <a href="/" className="mk-display rounded-full bg-[#5b3fd6] px-6 py-3 text-[16px] text-white">MentaDers’e dön</a>
          <button onClick={satisIndir} className="mk-display rounded-full border-2 border-[#5b3fd6] px-6 py-3 text-[16px] text-[#5b3fd6]">Kopyasını indir</button>
        </div>
      </div>
    </main>
  )
}
