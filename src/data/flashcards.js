/** Keyword flashcards — front prompt, back maps to concept + SSDLC stage. Optional `tr` for Turkish UI. */

export const FLASHCARDS = [
  {
    id: 1,
    front: 'OR 1=1 --',
    term: 'SQL Injection',
    stage: 'Development',
    hint: 'Classic tautology in login forms.',
    tr: {
      term: 'SQL Enjeksiyonu',
      stage: 'Geliştirme',
      hint: 'Giriş formlarında klasik totoloji.',
    },
  },
  {
    id: 2,
    front: '<script>alert(1)</script>',
    term: 'Cross-Site Scripting (XSS)',
    stage: 'Development',
    hint: 'Untrusted HTML/JavaScript in output.',
    tr: {
      term: 'Siteler Arası Betik (XSS)',
      stage: 'Geliştirme',
      hint: 'Çıktıda güvenilmeyen HTML/JavaScript.',
    },
  },
  {
    id: 3,
    front: 'CIA — A',
    term: 'Availability',
    stage: 'Design',
    hint: 'Keeping services reachable under stress.',
    tr: {
      term: 'Erişilebilirlik',
      stage: 'Tasarım',
      hint: 'Stres altında hizmetlerin erişilebilir kalması.',
    },
  },
  {
    id: 4,
    front: 'Risk = L × I',
    term: 'Risk scoring',
    stage: 'Requirements',
    hint: 'Likelihood multiplied by impact.',
    tr: {
      term: 'Risk skorlama',
      stage: 'Gereksinimler',
      hint: 'Olasılık ile etkinin çarpımı.',
    },
  },
  {
    id: 5,
    front: '30–60× cheaper',
    term: 'Fixing issues in Design vs Production',
    stage: 'Design',
    hint: 'Shift-left economics.',
    tr: {
      term: 'Tasarımda vs üretimde düzeltme',
      stage: 'Tasarım',
      hint: 'Sola kaydırma ekonomisi.',
    },
  },
  {
    id: 6,
    front: 'STRIDE',
    term: 'Threat Modeling',
    stage: 'Design',
    hint: 'Spoofing, Tampering, Repudiation, Info disclosure, DoS, Elevation.',
    tr: {
      term: 'Tehdit modelleme',
      stage: 'Tasarım',
      hint: 'Sahtecilik, kurcalama, inkâr, bilgi sızdırma, DoS, yetki yükseltme.',
    },
  },
  {
    id: 7,
    front: 'SameSite=Strict',
    term: 'CSRF mitigation',
    stage: 'Development',
    hint: 'Cookie sent only on first-party navigations.',
    tr: {
      term: 'CSRF azaltma',
      stage: 'Geliştirme',
      hint: 'Çerez yalnızca birinci taraf gezintilerinde gönderilir.',
    },
  },
  {
    id: 8,
    front: 'Principle of Least Privilege',
    term: 'Access control baseline',
    stage: 'Verification',
    hint: 'Grant minimum rights needed for a task.',
    tr: {
      term: 'Erişim kontrolü temeli',
      stage: 'Doğrulama',
      hint: 'Görev için gereken minimum hakları verin.',
    },
  },
  {
    id: 9,
    front: 'Watering Hole',
    term: 'Targeted drive-by on trusted sites',
    stage: 'Maintenance',
    hint: 'Compromise sites your victims already visit.',
    tr: {
      term: 'Güvenilen sitelerde hedefli sürüyle geçiş',
      stage: 'Bakım',
      hint: 'Kurbanların zaten ziyaret ettiği siteleri ele geçirme.',
    },
  },
  {
    id: 10,
    front: 'DDoS',
    term: 'Availability attack',
    stage: 'Design',
    hint: 'Flooding exhausts capacity or state tables.',
    tr: {
      term: 'Erişilebilirlik saldırısı',
      stage: 'Tasarım',
      hint: 'Taşkın kapasite veya durum tablolarını tüketir.',
    },
  },
]
