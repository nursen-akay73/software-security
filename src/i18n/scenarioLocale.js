/**
 * Turkish narrative for scenarios (aligned with yazilim_guvenligi_vize_rehberi).
 * Canonical tags stay English in scenarios.js for game logic.
 */

export const SCENARIO_TR = {
  1: {
    title: 'Banka Oltalama E-postası',
    story:
      'Kullanıcı bankasından geldiğini sandığı e-postadaki bağlantıya tıklar; gerçek arayüze benzeyen sahte sitede bilgilerini girer, hesap ele geçirilir.',
    explanation:
      'Düşük farkındalık ve ikna edici sahte arayüz. MFA, eğitim, DMARC/DKIM/SPF, spam filtresi — rehberde Tasarım + Bakım vurgusu.',
  },
  2: {
    title: 'Giriş OR 1=1 --',
    story:
      'Web uygulaması giriş alanına OR 1=1 -- yazılınca yetkisiz oturum açılıyor; girdi filtrelenmeden SQL’e ekleniyor.',
    explanation: 'Parametreli sorgu, girdi doğrulama, WAF — Geliştirme aşaması (rehber senaryo 2).',
  },
  3: {
    title: 'Forum XSS Uyarısı',
    story:
      "Foruma <script>alert('Hacked')</script> yazılıyor; siteyi ziyaret eden herkesin tarayıcısında çalışıyor.",
    explanation: 'Saklı XSS: çıktı kodlama, CSP — Geliştirme (rehber 3).',
  },
  4: {
    title: 'DDoS Taşkını',
    story: 'Binlerce IP’den gelen aşırı istekler sunucuyu yanıtsız bırakıyor.',
    explanation: 'Rate limiting, CDN, DDoS koruması — Tasarım ve Test; birincil: Tasarım (rehber 4).',
  },
  5: {
    title: 'USB ile Sızıntı',
    story: 'Çalışan ayrılmadan önce gizli müşteri verilerini USB’ye kopyalayıp çıkarıyor.',
    explanation: 'RBAC, DLP, USB kısıtı — Bakım (rehber 5).',
  },
  6: {
    title: 'İzinsiz İndirme (Drive-by)',
    story: 'Güvenilir görünen sitede tarayıcı/eklenti zafiyetiyle otomatik zararlı yükleme.',
    explanation: 'Güncel tarayıcı, AV, güvenli DNS, sandbox — Bakım (rehber 6).',
  },
  7: {
    title: 'Haber Sitesi Sulama Deliği',
    story: 'Kurumun sık girdiği haber sitesine zararlı kod yerleştirilmiş; çalışanlar siteye girince ele geçiriliyor.',
    explanation: 'Web filtreleme, uç nokta güvenliği, segmentasyon — Bakım (rehber 7).',
  },
  8: {
    title: 'Sahte IT Telefonu',
    story: 'Saldırgan IT personeli gibi arayıp şifre istiyor; kimlik doğrulama prosedürü zayıf.',
    explanation: 'Eğitim, şifreyi telefonda vermeme — Planlama/Bakım; burada Gereksinimler politikası.',
  },
  9: {
    title: 'APT Sessiz Sızıntı',
    story: 'Aylarca fark edilmeden veri toplanıyor; anomali tespiti yetersiz.',
    explanation: 'SIEM, UBA, sıfır güven — Test ve Bakım; doğrulama/avcı faaliyetleri.',
  },
  10: {
    title: '123456 Parolası',
    story: 'Parola 123456; kolayca tahmin edilerek hesaba giriliyor.',
    explanation: 'Güçlü parola politikası, kilitleme, MFA — Tasarım/güvenlik mimarisi.',
  },
  11: {
    title: 'Oturum Jetonu URL’de',
    story: 'Oturum jetonu URL’de görünüyor; sızıntıyla hesap ele geçiriliyor.',
    explanation: 'HTTPS, HttpOnly/Secure çerez, URL’de sır yok — Geliştirme (rehber 11).',
  },
  12: {
    title: 'Eski Açık Kaynak Kütüphane',
    story: 'İki yıldır güncellenmeyen bağımlılıkta bilinen CVE var.',
    explanation: 'SCA, düzenli güncelleme — Geliştirme (rehber 12).',
  },
  13: {
    title: 'Fidye Yazılımı',
    story: 'Dosyalar şifreleniyor, fidye isteniyor; yama ve AV ihmal edilmiş.',
    explanation: 'Çevrimdışı yedek, yama politikası, e-posta sandbox — Bakım (rehber 13).',
  },
  14: {
    title: 'Toplu Oltalama',
    story: 'Çalışanlara sahte banka sitelerine yönlendiren e-postalar; kimlik bilgisi çalınıyor.',
    explanation: 'Spam filtresi, eğitim, MFA — Bakım (rehber 14).',
  },
  15: {
    title: 'Masaüstünde Kritik Veritabanı',
    story: 'Kritik veritabanı masaüstünde rol kontrolü olmadan görüntülenebiliyor.',
    explanation: 'RBAC, en az yetki — Tasarım (rehber 15).',
  },
  16: {
    title: 'Rakibe Belge',
    story: 'Ayrılan çalışan gizli proje belgelerini rakibe e-postayla gönderiyor.',
    explanation: 'DLP, etiketleme, ayrılış süreci — Bakım (rehber 16).',
  },
  17: {
    title: 'Botnet DDoS',
    story: 'Kurumsal web sitesi botnet ile gönderilen milyonlarca istekle çöküyor.',
    explanation: 'CDN, yük dengeleme, kara liste — Test ve Bakım (rehber 17).',
  },
  18: {
    title: 'Sahte Şifre Sıfırlama',
    story: "'BT şifrenizi sıfırlayacak' sahte e-posta ile kimlik toplanıyor.",
    explanation: 'Eğitim, şüpheli e-posta raporu, MFA — Bakım (rehber 18).',
  },
  19: {
    title: 'Deprem — Veri Merkezi',
    story: 'Deprem veri merkezini vuruyor; DR ve yedek altyapı eksik, veri kaybı.',
    explanation: 'Coğrafi yedek, BCP, DRP — Planlama (rehber 19).',
  },
  20: {
    title: 'Kaba Kuvvet Girişi',
    story: 'Binlerce parola denemesi; hesap kilidi yok, sonunda başarılı.',
    explanation: 'Deneme sınırı, CAPTCHA, MFA — Geliştirme (rehber 20).',
  },
  21: {
    title: 'Yamasız Sunucu RCE',
    story: 'Bilinen açık üzerinden uzaktan ele geçirme; yama gecikmiş.',
    explanation: 'Yama yönetimi, güvenlik taraması — Bakım (rehber 21).',
  },
  22: {
    title: 'Mesai Dışı Anormal Erişim',
    story: 'Çalışan gece bağlanıp normalde erişmediği verilere ulaşıyor; anomali tespiti yok.',
    explanation: 'SIEM, UBA, log izleme — Bakım (rehber 22).',
  },
  23: {
    title: 'MD5 ile Parola Saklama',
    story: 'Parolalar MD5 ile saklanıyor; veritabanı sızınca kolayca kırılıyor.',
    explanation: 'bcrypt/Argon2, tuz — Geliştirme (rehber 23).',
  },
  24: {
    title: 'IDOR Sipariş Görüntüleme',
    story: 'URL’deki id değiştirilince başka kullanıcının siparişleri görünüyor.',
    explanation: 'Her istekte yetki kontrolü — Geliştirme (rehber 24).',
  },
  25: {
    title: 'Halka Açık Bulut Klasörü',
    story: 'Çalışan yanlışlıkla tüm müşteri verisini herkese açık bulut klasörüne yüklüyor.',
    explanation: 'Bulut yapılandırma denetimi, DLP — Bakım (rehber 25).',
  },
  26: {
    title: 'Truva Oyun',
    story: 'Oyun gibi görünen Truva arka planda veri gönderiyor.',
    explanation: 'Beyaz liste, AV, resmi kaynak — Bakım (rehber 26).',
  },
  27: {
    title: 'Solucan Yayılımı',
    story: 'Solucan ağda kopyalanıyor; segmentasyon ve yama zayıf.',
    explanation: 'Segmentasyon mimarisi — Tasarım + Bakım (rehber 27).',
  },
  28: {
    title: 'Forum Kötü Amaçlı Reklam',
    story: 'Sık girilen foruma zararlı reklam kodu — sulama + drive-by.',
    explanation: 'Üçüncü taraf içerik denetimi, uç nokta koruması — Bakım (rehber 28).',
  },
  29: {
    title: 'Kamera Varsayılan Parola',
    story: 'Güvenlik kamerası açıklarından iç ağa sızılıyor.',
    explanation: 'Varsayılan şifre, segmentasyon, firmware — Tasarım (rehber 29).',
  },
  30: {
    title: 'Fotoğrafta Parola',
    story: 'Sosyal medya ofis fotoğrafında arka planda parola okunuyor.',
    explanation: 'Temiz masa, eğitim, paylaşım kuralları — Bakım (rehber 30).',
  },
  31: {
    title: 'Kimlik Doğrulamasız API',
    story: 'API kimlik doğrulama olmadan tüm kullanıcı verisini döndürüyor.',
    explanation: 'OAuth, API anahtarı, gateway, rate limit — Tasarım ve Geliştirme (rehber 31).',
  },
  32: {
    title: 'Sahte Antivirüs',
    story: 'Sahte AV indirilip çalıştırılınca sistem enfekte oluyor.',
    explanation: 'Resmi kaynak politikası, eğitim — Bakım (rehber 32).',
  },
  33: {
    title: 'Uzun Süre E-posta Casusluğu (APT)',
    story: 'Ağa sızılmış; uzun süre e-postalar okunuyor, veri silinmiyor.',
    explanation: 'SIEM, şifreleme, anomali — Bakım (rehber 33).',
  },
  34: {
    title: 'CVE ile Kütüphane',
    story: 'Bilinen CVE’li kütüphane kullanılmaya devam ediyor; tarama yok.',
    explanation: 'SCA, güncelleme — Geliştirme (rehber 34).',
  },
  35: {
    title: '8 Saat Açık Oturum',
    story: 'Oturum kapanmıyor; başkası aynı bilgisayarda erişiyor.',
    explanation: 'Oturum zaman aşımı, yeniden doğrulama — Geliştirme (rehber 35).',
  },
  36: {
    title: 'Yedek Sunucu Yok',
    story: 'Ana sunucu çökünce hizmet tamamen duruyor; yedek yok.',
    explanation: 'HA, BCP — Planlama ve Tasarım (rehber 36).',
  },
  37: {
    title: 'Çöpten Belge (Dumpster Diving)',
    story: 'İmha edilmemiş basılı belgelerden gizli bilgi toplanıyor.',
    explanation: 'Öğütücü, imha politikası — Bakım (rehber 37).',
  },
  38: {
    title: 'Tasarımda Güvenlik Gereksinimi Yok',
    story: 'Tasarımda güvenlik atlanmış; geliştirme bitince kritik açıklar çıkıyor.',
    explanation: 'SSDLC, tehdit modelleme — Tasarım (30–60× maliyet vurgusu, rehber 38).',
  },
  39: {
    title: 'HTTP ile Şifresiz Trafik',
    story: 'Paket dinleme ile HTTP üzerinden kullanıcı adı/parola çalınıyor.',
    explanation: 'HTTPS, HSTS, VPN — Geliştirme (rehber 39).',
  },
  40: {
    title: 'Kayıp Dizüstü — Disk Şifresi Yok',
    story: 'Şirket dizüstüsü kayboldu; tam disk şifreleme yok.',
    explanation: 'BitLocker/FileVault politikası — Planlama ve Bakım (rehber 40).',
  },
  41: {
    title: 'Yorumda Saklı XSS',
    story: '<img src=x onerror=alert(1)> yorumda; ziyaretçilerde çalışıyor.',
    explanation: 'Kaçış, CSP — Geliştirme (rehber 41).',
  },
  42: {
    title: 'Eski Sürüm Exploit Kiti',
    story: 'Bilinen exploit kiti eski yazılım sürümüyle sisteme girildi.',
    explanation: 'Yama politikası, tarama — Bakım (rehber 42).',
  },
  43: {
    title: 'Ayrılan Çalışan Yetkileri',
    story: 'Ayrılıştan aylar sonra eski çalışanın erişimi hâlâ açık.',
    explanation: 'Offboarding, IAM gözden geçirme — Bakım (rehber 43).',
  },
  44: {
    title: 'Genel Wi‑Fi — Trafik dinleme',
    story:
      'Saldırgan, şirketin genel (misafir) Wi‑Fi ağına bağlanarak ağdaki trafiği dinliyor. Tehdit türü rehberde: Ortadaki Adam / Ağ saldırısı (Man-in-the-Middle / ağ saldırısı).',
    explanation:
      'Güvenlik açığı: ağ segmentasyonu ve şifrelemenin yetersizliği. Önlem: misafir ağı ayrımı, WPA3 şifreleme, VPN, HTTPS zorunluluğu. SDLC: Tasarım ve Bakım.',
  },
  45: {
    title: 'Ayrıntılı Hata Mesajı',
    story: 'Hata mesajları veritabanı yapısı ve sunucu bilgisi sızdırıyor.',
    explanation: 'Genel kullanıcı mesajı; ayrıntı logda — Geliştirme ve Test (rehber 45).',
  },
  46: {
    title: 'Zararlı Ek — Botnet',
    story: 'E-posta eki açılınca bilgisayar botnet’e katılıyor.',
    explanation: 'Sandbox, makro politikası — Bakım (rehber 46).',
  },
  47: {
    title: 'Canlıya Pentest Yok',
    story: 'Güvenlik testi yapılmadan canlıya çıkıldı; sonra ciddi açıklar bulundu.',
    explanation: 'SSDLC, pentest, SAST, DAST — Doğrulama (rehber 47).',
  },
  48: {
    title: 'Kişisel E-posta ile Arka Kapı',
    story: 'Çalışan yönetici yedek erişimi kişisel e-postayla tanımlıyor.',
    explanation: 'IAM denetimi, log izleme — Bakım (rehber 48).',
  },
  49: {
    title: 'PHP Kabuk Yükleme',
    story: '.php yüklenerek sunucuda kod çalıştırılıyor.',
    explanation: 'Dosya türü doğrulama; yükleme dizininde çalıştırma yok — Geliştirme (rehber 49).',
  },
  50: {
    title: 'Risk Skoru: DB ve API',
    story:
      'Risk analizi: DB bağlantı hatası olasılık %20, etki 10 gün; API kesintisi %10, etki 2 gün/hafta — yedekli bağlantı ve fallback gerekir.',
    explanation:
      'Risk = olasılık × etki; failover ve SLA — Planlama ve Tasarım (rehber 50).',
  },
}

export function getScenarioCopy(scenario, lang) {
  const base = {
    title: scenario.title,
    story: scenario.story,
    explanation: scenario.explanation,
  }
  if (lang !== 'tr') return base
  const tr = SCENARIO_TR[scenario.id]
  if (!tr) return base
  return { ...base, ...tr }
}
