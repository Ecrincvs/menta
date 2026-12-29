import { MENTABOOKS_ACIK } from '../kitaplar/ayar'
import { ODEME_ACIK } from '../odeme/ayar'
/**
 * GİZLİLİK VE KVKK AYDINLATMA METNİ — uygulamanın gerçekte topladığı verileri anlatır.
 * Kod değişip yeni bir veri toplanırsa bu metin de güncellenmelidir.
 * VERI_SORUMLUSU ve ILETISIM yayından önce doldurulmalıdır (boşken ilgili satır "yayından önce eklenecek" yazar).
 */
export const VERI_SORUMLUSU = 'Ecrin Çavuş'
export const ILETISIM = 'dersmenta@gmail.com'
export const GIZLILIK_TARIHI = '29 Aralık 2026'

const B = ({ children }: { children: React.ReactNode }) => <h3 className="mk-display mt-3 text-[17px] text-[#1b2559]">{children}</h3>
const P = ({ children }: { children: React.ReactNode }) => <p className="text-[14px] font-semibold leading-relaxed text-[#3b4468]">{children}</p>
const L = ({ children }: { children: React.ReactNode }) => <ul className="ml-4 list-disc text-[14px] font-semibold leading-relaxed text-[#3b4468]">{children}</ul>

/** Herkese açık gizlilik sayfası (mentaders.com/gizlilik): mağaza başvurularında istenen bağlantı. Giriş gerektirmez. */
export function GizlilikSayfasi() {
  return (
    <main className="fixed inset-0 overflow-y-auto bg-[#fbf3ea] px-4 py-6">
      <div className="mx-auto flex w-[min(760px,100%)] flex-col gap-2 rounded-[24px] bg-white p-[clamp(16px,3vw,32px)] shadow-[0_12px_30px_rgba(70,50,140,0.12)]">
        <GizlilikMetni />
        <a href="/" className="mk-display mt-4 self-start rounded-full bg-[#5b3fd6] px-6 py-3 text-[16px] text-white">MentaDers’e dön</a>
      </div>
    </main>
  )
}

export function GizlilikMetni() {
  return (
    <div className="flex flex-col gap-1.5 text-left">
      <h2 className="mk-title text-center text-[clamp(21px,5.4vw,27px)]">Gizlilik ve KVKK</h2>
      <P>Son güncelleme: {GIZLILIK_TARIHI}. Bu metin veliler ve öğretmenler içindir.</P>

      <B>Hangi bilgileri alıyoruz?</B>
      <L>
        <li><b>Hesap için:</b> e-posta adresi ve şifre (şifre okunamaz biçimde saklanır) ve hesabın türü (aile ya da öğretmen). Aile hesabı velinin e-postasıyla açılır. Üye olurken bu metne verilen onayın tarihi de saklanır.</li>
        <li><b>Çocuk için:</b> takma ad, seçtiği avatar ve sınıfı. Veli isterse aynı hesaba kardeşleri de ekler. Her takma ad tektir: alınmış bir adı yazan kişi yalnızca “alınmış” yanıtını görür, kime ait olduğunu göremez.</li>
        <li><b>Öğrenme kaydı:</b> oynanan etkinlikler, yıldızlar, çiçekler, rozetler, hangi konularda zorlandığı ve yanlış yaptığı sorular (Soru Kutusu).</li>
        {MENTABOOKS_ACIK && <li><b>Mağaza açan öğretmen için:</b> mağaza adı, biyografi, uzmanlık alanı, profil fotoğrafı, sosyal medya bağlantıları, yüklediği kitap bilgileri ve abonelik durumu. Bu bilgiler mağaza sayfasında herkese görünür (abonelik durumu hariç).</li>}
      </L>
      {ODEME_ACIK
        ? <P>Çocuğun adı-soyadı, doğum tarihi, adresi, telefonu, fotoğrafı, konumu ve rehberi gibi bilgileri <b>almıyoruz</b>. Mikrofon ve kamera kullanılmaz. Velinin adı, soyadı ve adresi yalnızca paket satın alırken istenir (aşağıda “Ücretli paketler”).</P>
        : <P>Ad-soyad, doğum tarihi, adres, telefon, fotoğraf, konum ve rehber gibi bilgileri <b>almıyoruz</b>. Mikrofon ve kamera kullanılmaz.</P>}

      {ODEME_ACIK && (
        <>
          <B>Ücretli paketler (yalnızca satın alan veli için)</B>
          <L>
            <li><b>Fatura bilgisi:</b> velinin adı, soyadı, adresi ve hesabın e-postası, sözleşmenin kurulması ve fatura için ödeme altyapımız AICirkit’e iletilir. Ad, soyad ve adres MentaDers hesabına kaydedilmez.</li>
            <li><b>Kart bilgisi:</b> Stripe’ın kendi sayfasında yazılır; MentaDers görmez ve saklamaz. Stripe yurt dışında da veri işleyebilir.</li>
            <li><b>Bizde duran kayıt:</b> paketin adı, durumu, bitiş tarihi ve ödeme altyapısındaki müşteri numarası; satış sözleşmesine verilen onayın zamanı, paketi ve tutarı.</li>
            <li>Çocuğun takma adı, sınıfı ve öğrenme kaydı ödeme altyapısına <b>gönderilmez</b>.</li>
            <li>Hesap silinince abonelik yenilenmez. Satış onayı kaydı en az 3 yıl, fatura kayıtları da kanunların gerektirdiği süre boyunca saklanır.</li>
          </L>
        </>
      )}

      <B>Bu bilgileri ne için kullanıyoruz?</B>
      <P>Yalnızca çocuğun kaldığı yerden devam edebilmesi, etkinliklerin seviyesine göre ayarlanması ve velinin/öğretmenin ilerlemeyi görebilmesi için. Reklam, profil çıkarma ya da pazarlama için kullanılmaz.</P>

      <P><b>Haftalık özet:</b> veli Ebeveyn Paneli → Ayarlar’dan açarsa, hesabın e-postasına haftada bir çocuğun takma adı, çalıştığı gün, süre ve iyi gittiği ya da zorlandığı konular gönderilir. Baştan kapalıdır; panelden ya da e-postadaki bağlantıyla istenen an kapatılır. E-postalar, üyelik kodlarında olduğu gibi Resend hizmetiyle gönderilir.</P>
      <P><b>İsimsiz sayım:</b> siteyi iyileştirmek için yalnızca “bugün şu etkinlik şu kadar kez açıldı” gibi toplam sayılar tutulur. Bu sayılara hesap, takma ad, cihaz ya da internet adresi yazılmaz; çerez kullanılmaz.</P>

      <B>Bilgiler nerede durur?</B>
      <L>
        <li>Bu cihazda (tarayıcının ya da uygulamanın kendi deposunda).</li>
        <li>Misafir olarak girildiyse ilerleme kaydedilmez; yalnızca günlük kullanım süresi ve ebeveyn süre ayarı cihazda tutulur.</li>
        <li>Hesapla giriş yapıldıysa, ilerlemenin bir kopyası hesap sunucumuzda (Supabase, Avrupa bölgesi) durur; kaydı hesabın kendisi okuyabilir. Yalnızca siz öğretmenin sınıf koduyla katılırsanız öğretmen de aşağıda yazan bölümünü görür.</li>
      </L>

      <B>Kimlerle paylaşılır?</B>
      <P>{ODEME_ACIK ? 'Kimseye satılmaz; satın alan velinin yukarıda yazan ödeme bilgisi dışında kimseyle paylaşılmaz. Uygulamada kişiyi izleyen bir araç ve açık sohbet yoktur. ' : 'Kimseyle satılmaz ve paylaşılmaz. Uygulamada kişiyi izleyen bir araç, uygulama içi satın alma ve açık sohbet yoktur. '}Oyunlardaki arkadaşlar gerçek kişiler değil, uygulamanın kaşif karakterleridir; mesajlar yalnızca hazır cümlelerdir.</P>
      <P>Sınıfta Yarışma Modu kullanılırsa, çocuğun takma adı ve puanı yalnızca aynı okul ağındaki yarışma odasında görünür; okul dışına çıkmaz.</P>
      <P><b>Veli:</b> çocukla aynı hesabı kullanır; Ebeveyn Paneli’nde gelişimi görür; süre sınırı gibi ayarları hesabın şifresiyle değiştirir. <b>Sınıf bağlantısı:</b> öğretmenin sınıf koduyla katılan öğrencinin takma adını, sınıfını, yıldızlarını, etkinlik sonuçlarını ve çalışma süresini o öğretmen görür. Kod, çocuğun ana sayfasındaki Ödevlerim bölümünde yazılır; bağ yine oradan kaldırılabilir.</P>
      <P>Sınıf koduyla katılan öğrencinin sınıf ödevindeki cevapları ve sonucu, ödev bitince öğretmene kendiliğinden gider. Ortak çalışmada gruptaki öğrenciler birbirinin yalnızca takma adını ve bölümünü bitirip bitirmediğini görür. Dosya ya da bağlantıyla gelen ödevin sonucu, veli ya da öğrenci “gönder” dediğinde iletilir.</P>

      {MENTABOOKS_ACIK && (
        <>
      <B>Kitaplar (MentaBooks) ve sponsorlu öneriler</B>
      <P>Kitaplar bölümünde öğretmenlerin hazırladığı kitaplar tanıtılır. Görevlerim sayfasındaki “Öğretmenlerden Kitap Önerileri” alanı <b>sponsorludur</b>: ücretli üyeliği olan öğretmenlerin kitaplarını gösterir ve “Sponsorlu” diye etiketlenir. Öneriler yalnızca çocuğun sınıfına göre sıralanır; kişisel veriyle hedefleme yapılmaz.</P>
      <P>Satın alma uygulamanın dışında, öğretmenin kendi sayfasında yapılır; MentaDers çocuktan ödeme almaz. Öğrenci hesabında uygulama dışına çıkan her bağlantı (satın alma, sosyal medya) <b>ebeveyn kontrolünden</b> sonra açılır. Kitap sayfalarında yalnızca toplam görüntülenme sayısı tutulur; kimin baktığı kaydedilmez.</P>
        </>
      )}

      <B>Ne kadar saklanır, nasıl silinir?</B>
      <P>Bilgiler hesap açık kaldığı sürece saklanır. <b>Ayarlar → Hesabımı sil</b> ile hesap ve sunucudaki bütün kayıt{ODEME_ACIK && ' (yukarıda yazan satış ve fatura kayıtları dışında)'} hemen ve kalıcı olarak silinir; bu cihazdaki ilerleme de temizlenir. Yalnızca ilerlemeyi silmek için Ebeveyn Paneli’ndeki “İlerlemeyi sıfırla” kullanılabilir.</P>

      <B>Haklarınız</B>
      <P>6698 sayılı KVKK’nın 11. maddesi uyarınca; verinin işlenip işlenmediğini öğrenme, düzeltilmesini ya da silinmesini isteme ve itiraz etme hakkına sahipsiniz. 18 yaşından küçükler için bu haklar veli tarafından kullanılır.</P>

      <B>Veri sorumlusu ve iletişim</B>
      <P>{VERI_SORUMLUSU || 'Veri sorumlusu bilgisi yayından önce eklenecektir.'}{ILETISIM ? ` İletişim: ${ILETISIM}` : ''}</P>
    </div>
  )
}
