/** Display labels for tag pool values (canonical English keys stay for logic). */

const THREAT = {
  Phishing: 'Oltalama (Phishing)',
  'SQL Injection (SQLi)': 'SQL Enjeksiyonu (SQLi)',
  'Cross-Site Scripting (XSS)': 'Siteler Arası Betik (XSS)',
  DDoS: 'Dağıtık Hizmet Dışı Bırakma (DDoS)',
  'DDoS + Botnet': 'DDoS + Botnet',
  'Insider Threat': 'İç Tehdit',
  APT: 'İleri Düzey Kalıcı Tehdit (APT)',
  'Watering Hole': 'Sulama Deliği (Watering Hole)',
  Ransomware: 'Fidye Yazılımı',
  Malware: 'Zararlı Yazılım',
  'Social Engineering': 'Sosyal Mühendislik',
  'Drive-by Download': 'İzinsiz indirme (Drive-by)',
  'Brute-force / weak credentials': 'Kaba kuvvet / zayıf kimlik bilgisi',
  'Session hijacking': 'Oturum ele geçirme',
  'Supply-chain attack': 'Tedarik zinciri saldırısı',
  'MitM / network attack': 'Ortadaki Adam / Ağ saldırısı',
  'Natural disaster / site loss': 'Doğal afet / site kaybı',
  'Exploit / RCE (unpatched)': 'İstismar / uzaktan kod (yamasız)',
  'IoT / perimeter weakness': 'IoT / çevre güvenliği zayıflığı',
  'Scareware / fake software': 'Sahte yazılım (scareware)',
  Worm: 'Solucan (Worm)',
  'Physical theft / device loss': 'Fiziksel kayıp / cihaz kaybı',
  'No security testing in SDLC': 'SDLC’de güvenlik testi yok',
  'File upload code execution': 'Dosya yükleme ile kod çalıştırma',
  'Continuity / risk planning gap': 'Süreklilik / risk planlama açığı',
  'IDOR / unauthorized access': 'IDOR / yetkisiz erişim',
  'Information disclosure': 'Bilgi sızdırma',
  'Insecure API / broken authentication': 'Güvensiz API / kimlik doğrulama hatası',
  CSRF: 'Siteler Arası İstek Sahteciliği (CSRF)',
  'Zero-day exploitation': 'Sıfır gün istismarı',
}

const VULN = {
  'Missing input validation': 'Girdi doğrulaması eksik',
  'Broken access control': 'Erişim kontrolü zayıf',
  'Sensitive data exposure': 'Hassas veri sızıntısı',
  'Security misconfiguration': 'Güvenlik yanlış yapılandırması',
  'Insecure deserialization': 'Güvensiz serileştirme kaldırma',
  'Insufficient logging/monitoring': 'Yetersiz günlük/izleme',
  'Weak authentication': 'Zayıf kimlik doğrulama',
  'Overly trusted client input': 'İstemci girdisine aşırı güven',
  'Unpatched software': 'Yaması gecikmiş yazılım',
  'Default or shared credentials': 'Varsayılan veya paylaşılan kimlik bilgisi',
  'Open redirect': 'Açık yönlendirme',
  'Verbose error messages': 'Ayrıntılı hata mesajları',
  'Lack of rate limiting': 'Hız sınırlaması yok',
  'Insecure third-party integration': 'Güvensiz üçüncü taraf entegrasyonu',
  'Missing MFA': 'MFA eksik',
  'Weak password storage (e.g. MD5)': 'Zayıf parola saklama (ör. MD5)',
  'Insecure session management': 'Güvensiz oturum yönetimi',
  'Public cloud / ACL misconfiguration': 'Bulut / ACL yanlış yapılandırması',
  'No disaster recovery / backup strategy': 'Yedekleme / DR stratejisi yok',
  'Missing offboarding / IAM review': 'Ayrılış / IAM gözden geçirme eksik',
  'Information disclosure via errors': 'Hatalar üzerinden bilgi sızdırma',
  'Single point of failure (no redundancy)': 'Tek nokta arızası (yedek yok)',
  'Default credentials on devices': 'Cihazlarda varsayılan parolalar',
  'Omitted security requirements (SSDLC)': 'Güvenlik gereksinimleri atlandı (SSDLC)',
  'No network segmentation / weak Wi-Fi encryption':
    'Ağ segmentasyonu yok / Wi-Fi şifrelemesi zayıf',
}

const PREV = {
  'Security awareness training': 'Güvenlik farkındalık eğitimi',
  'Phishing-resistant MFA': 'Oltalamaya dayanıklı MFA',
  'Parameterized queries / ORM': 'Parametreli sorgular / ORM',
  'Output encoding + CSP': 'Çıktı kodlama + CSP',
  'WAF + CDN hardening': 'WAF + CDN sertleştirme',
  'Least privilege + RBAC': 'En az yetki + RBAC',
  'Threat intelligence + EDR': 'Tehdit istihbaratı + EDR',
  'Network segmentation + backups': 'Ağ segmentasyonu + yedekler',
  'Code signing + dependency scanning': 'Kod imzalama + bağımlılık taraması',
  'CSRF tokens + SameSite cookies': 'CSRF jetonları + SameSite çerezleri',
  'TLS + certificate pinning': 'TLS + sertifika sabitleme',
  'Session fixation defenses': 'Oturum sabitleme savunmaları',
  'Virtual patching / IDS': 'Sanal yama / IDS',
  'Vendor security reviews': 'Satıcı güvenlik incelemeleri',
  'Incident response playbooks': 'Olay müdahale kitapları',
  'Strong hashing (bcrypt/Argon2) + salt': 'Güçlü hash (bcrypt/Argon2) + tuz',
  'BCP / geo-redundant DR backups': 'BCP / coğrafi yedekli DR',
  'Secure cookies; HTTPS; no secrets in URL':
    'Güvenli çerezler; HTTPS; URL’de sır yok',
  'Cloud posture scanning + DLP': 'Bulut duruş taraması + DLP',
  'IAM lifecycle + offboarding automation': 'IAM yaşam döngüsü + otomatik ayrılış',
  'Sanitized errors; details only in server logs':
    'Genel hata mesajları; ayrıntı yalnız sunucu günlüklerinde',
  'HA + load balancing + DDoS protection': 'Yüksek erişilebilirlik + dengeleme + DDoS koruması',
  'Email sandbox; disable risky macros': 'E-posta sandbox; riskli makrolar kapalı',
  'SSDLC: pentest, SAST, DAST in CI': 'SSDLC: pentest, SAST, DAST (CI)',
  'File allow-list; no execution in upload dirs':
    'Dosya beyaz listesi; yükleme dizininde çalıştırma yok',
  'DB failover + API fallback + SLA monitoring':
    'DB failover + API yedek + SLA izleme',
  'OAuth 2.0 + API gateway + rate limiting': 'OAuth 2.0 + API geçidi + hız sınırı',
  'Threat modeling + SSDLC (design phase)':
    'Tehdit modelleme + SSDLC (tasarım aşaması)',
  'Guest Wi-Fi separation + WPA3 + VPN + HTTPS':
    'Misafir ağı ayrımı + WPA3 + VPN + HTTPS zorunluluğu',
}

const SDLC = {
  Requirements: 'Gereksinimler',
  Design: 'Tasarım',
  Development: 'Geliştirme',
  Verification: 'Doğrulama',
  Maintenance: 'Bakım',
}

export function tagLabel(category, value, lang) {
  if (lang !== 'tr' || !value) return value
  const maps = { threat: THREAT, vulnerability: VULN, prevention: PREV, sdlc: SDLC }
  return maps[category]?.[value] ?? value
}
