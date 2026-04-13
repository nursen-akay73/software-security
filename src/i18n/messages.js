/**
 * UI strings — English (en) and Turkish (tr).
 * Curriculum-aligned content duplicated where needed for localization.
 */

export const messages = {
  en: {
    app: {
      brand: 'Security Sandbox',
      title: 'Software Security Exam Prep',
      tagline: 'Dark-mode cyber range for CIA, SSDLC, risk math, and threat patterns.',
      modeLearning: 'Learning Mode',
      modeExam: 'Exam Practice Mode',
      modeHintLearning: 'Concept-first path with contextual hints in the arena.',
      modeHintExam: 'Performance path — streak scoring and sharper pressure in the arena.',
      resetDefault: 'Reset to mode default',
      langLabel: 'Language',
      langEn: 'EN',
      langTr: 'TR',
    },
    tabs: {
      overview: 'Mission Brief',
      arena: 'Scenario Arena',
      risk: 'Risk Matrix',
      ssdlc: 'SSDLC Flow',
      flash: 'Flashcards',
    },
    overview: {
      badge: 'Security Sandbox / Learning Mode',
      sdlcTitle: 'SDLC vs. SSDLC',
      sdlcSummary:
        'Secure SDLC embeds security activities across the lifecycle — not as a late gate, but as continuous assurance through five stages: Requirements, Design, Development, Verification, and Maintenance.',
      cia: {
        title: 'CIA Triangle',
        C: { name: 'Confidentiality', detail: 'Only authorized parties can read sensitive data.' },
        I: { name: 'Integrity', detail: 'Data stays accurate and trustworthy — no unauthorized changes.' },
        A: { name: 'Availability', detail: 'Authorized users can access systems and data when needed.' },
      },
      riskTitle: 'Risk Formula',
      riskExpression: 'Risk = Likelihood × Impact',
      riskNote:
        'Likelihood and impact are commonly scored on a 1–5 scale; their product highlights exposure.',
      costTitle: 'Cost of Fix',
      costHeadline: 'Design is 30–60× cheaper than production',
      costBody:
        'Shifting security left catches defects when change is cheap — late-stage or production fixes cost far more in time, money, and reputation.',
      threatTitle: 'Threat categories',
      threatDesc: 'Representative adversary patterns you will map in the Scenario Arena.',
      ssdlcPreviewTitle: 'SSDLC stages (preview)',
    },
    arena: {
      kicker: 'Scenario Arena',
      title: 'Incident tagging drill',
      subtitle:
        'Random scenarios from the curated set of 50. Select exactly one tag in each row, then submit your classification.',
      streak: 'Streak',
      newScenario: 'New scenario',
      learningHint:
        'Learning mode: use the study guide explanation on misses, and remember fixes are far cheaper when caught in Design than in production.',
      scenarioLabel: 'Scenario',
      groups: {
        threat: 'Threat type',
        vulnerability: 'Vulnerability',
        prevention: 'Prevention',
        sdlc: 'SSDLC stage',
      },
      submit: 'Submit response',
      badge: 'Security Breach Averted',
      correctionTitle: 'Study guide correction',
      labels: {
        threat: 'Threat',
        vulnerability: 'Vulnerability',
        prevention: 'Prevention',
        sdlc: 'SSDLC stage',
      },
      another: 'Draw another scenario',
    },
    risk: {
      kicker: 'Risk Matrix Calculator',
      title: 'Likelihood × Impact explorer',
      intro:
        'Quantitative heatmap aligned with the risk formula. Each cell suggests a treatment posture: Accept, Transfer, Mitigate, or Avoid.',
      gridHint: '5 × 5 grid — click a cell',
      axisImpact: 'I',
      axisLikelihood: 'L',
      asideInfo:
        'Likelihood (rows) and Impact (columns) are on a 1–5 scale. The product highlights relative exposure and helps compare competing risks.',
      selected: 'Selected cell',
      suggested: 'Suggested action',
      footer:
        'Actions are qualitative guardrails — pair them with your organization’s risk appetite, regulatory duties, and control catalog.',
      actions: {
        Accept: 'Accept',
        Mitigate: 'Mitigate',
        Transfer: 'Transfer',
        Avoid: 'Avoid',
      },
    },
    ssdlc: {
      kicker: 'SSDLC Flow Visualizer',
      title: 'Secure software timeline',
      introPrefix: 'Click a stage to surface security-specific notes. Remember:',
      active: 'active',
      focusSuffix: '— security focus',
      stages: {
        requirements: {
          label: 'Requirements',
          short: 'Req',
          notes: [
            'Capture explicit security and privacy requirements.',
            'Define abuse cases alongside normal use cases.',
            'Map regulatory obligations early (compliance-driven controls).',
          ],
        },
        design: {
          label: 'Design',
          short: 'Design',
          notes: [
            'Threat modeling (STRIDE, data flow reviews).',
            'Security architecture decisions and trust boundaries.',
            'Fixing issues in design is roughly 30–60× cheaper than fixing them in production.',
          ],
        },
        development: {
          label: 'Development',
          short: 'Dev',
          notes: [
            'Secure coding standards, dependency hygiene, secrets management.',
            'Prevent classic defects: SQLi, XSS, insecure deserialization.',
            'Example payload to recognize: OR 1=1 -- → SQL injection pattern.',
          ],
        },
        verification: {
          label: 'Verification',
          short: 'Verify',
          notes: [
            'SAST/DAST, fuzzing, penetration testing, and security code review.',
            'Validate that requirements and threat models were implemented correctly.',
          ],
        },
        maintenance: {
          label: 'Maintenance',
          short: 'Maintain',
          notes: [
            'Patching, monitoring, incident response, and vulnerability management.',
            'Retire risky features; rotate keys; learn from incidents.',
          ],
        },
      },
    },
    flash: {
      kicker: 'Keyword Flashcards',
      title: 'Rapid recall mode',
      subtitle:
        'Tap the card to flip. Front shows a prompt; back maps to a concept and SSDLC stage anchor.',
      shuffle: 'Shuffle deck',
      next: 'Next card',
      front: 'Front',
      back: 'Back',
      answer: 'Answer',
      flipHint: 'Click again to flip to the prompt.',
    },
    glitch: {
      word: 'breach',
    },
    threats: [
      'Phishing',
      'SQL Injection (SQLi)',
      'Cross-Site Scripting (XSS)',
      'DDoS',
      'Insider Threats',
      'APT (Advanced Persistent Threat)',
      'Watering Hole',
      'Ransomware',
      'Malware',
      'Social Engineering',
      'CSRF',
      'Supply-chain compromise',
      'Man-in-the-Middle',
      'Session hijacking',
    ],
  },
  tr: {
    app: {
      brand: 'Güvenlik Sandbox',
      title: 'Yazılım Güvenliği Sınav Hazırlığı',
      tagline: 'CIA, SSDLC, risk hesapları ve tehdit kalıpları için karanlık temalı siber aralık.',
      modeLearning: 'Öğrenme Modu',
      modeExam: 'Sınav Pratiği Modu',
      modeHintLearning: 'Kavram öncelikli akış; arenada bağlamsal ipuçları.',
      modeHintExam: 'Performans odaklı akış — seri skoru ve arenada daha sıkı tempo.',
      resetDefault: 'Mod varsayılanına dön',
      langLabel: 'Dil',
      langEn: 'EN',
      langTr: 'TR',
    },
    tabs: {
      overview: 'Görev Özeti',
      arena: 'Senaryo Arenası',
      risk: 'Risk Matrisi',
      ssdlc: 'SSDLC Akışı',
      flash: 'Kartlar',
    },
    overview: {
      badge: 'Güvenlik Sandbox / Öğrenme Modu',
      sdlcTitle: 'SDLC ve SSDLC',
      sdlcSummary:
        'Güvenli SDLC, güvenlik faaliyetlerini yaşam döngüsüne gömer — geç bir kapı değil; Gereksinim, Tasarım, Geliştirme, Doğrulama ve Bakım aşamalarında sürekli güvence sağlar.',
      cia: {
        title: 'CIA Üçgeni',
        C: {
          name: 'Gizlilik (Confidentiality)',
          detail: 'Hassas veriyi yalnızca yetkili taraflar okuyabilir.',
        },
        I: {
          name: 'Bütünlük (Integrity)',
          detail: 'Veri doğru ve güvenilir kalır — yetkisiz değişiklik olmaz.',
        },
        A: {
          name: 'Erişilebilirlik (Availability)',
          detail: 'Yetkili kullanıcılar sistem ve veriye ihtiyaç duyduğunda erişebilir.',
        },
      },
      riskTitle: 'Risk Formülü',
      riskExpression: 'Risk = Olasılık × Etki',
      riskNote:
        'Olasılık ve etki genelde 1–5 ölçeğinde verilir; çarpımları göreli maruziyeti gösterir.',
      costTitle: 'Düzeltme Maliyeti',
      costHeadline: 'Tasarımda düzeltmek üretime göre yaklaşık 30–60 kat daha ucuzdur',
      costBody:
        'Güvenliği sola kaydırmak kusurları değişikliğin ucuz olduğu yerde yakalar — geç aşama veya üretim düzeltmeleri çok daha pahalıdır.',
      threatTitle: 'Tehdit kategorileri',
      threatDesc: 'Senaryo Arenasında eşleştireceğiniz tipik saldırgan kalıpları.',
      ssdlcPreviewTitle: 'SSDLC aşamaları (özet)',
    },
    arena: {
      kicker: 'Senaryo Arenası',
      title: 'Olay etiketleme drill’i',
      subtitle:
        '50 senaryoluk listeden rastgele seçim. Her satırda tam bir etiket seçin, ardından sınıflandırmanızı gönderin.',
      streak: 'Seri',
      newScenario: 'Yeni senaryo',
      learningHint:
        'Öğrenme modu: hatalarda çalışma metnindeki açıklamayı kullanın; düzeltmelerin üretimden çok Tasarım aşamasında yakalanmasının daha ucuz olduğunu unutmayın.',
      scenarioLabel: 'Senaryo',
      groups: {
        threat: 'Tehdit türü',
        vulnerability: 'Zafiyet',
        prevention: 'Önlem',
        sdlc: 'SSDLC aşaması',
      },
      submit: 'Yanıtı gönder',
      badge: 'Güvenlik İhlali Önlendi',
      correctionTitle: 'Çalışma metni düzeltmesi',
      labels: {
        threat: 'Tehdit',
        vulnerability: 'Zafiyet',
        prevention: 'Önlem',
        sdlc: 'SSDLC aşaması',
      },
      another: 'Başka senaryo çek',
    },
    risk: {
      kicker: 'Risk Matrisi Hesaplayıcı',
      title: 'Olasılık × Etki keşfi',
      intro:
        'Risk formülüyle uyumlu nicel ızgara. Her hücre bir tedavi duruşu önerir: Kabul Et, Devret, Azalt veya Kaçın.',
      gridHint: '5 × 5 ızgara — bir hücreye tıklayın',
      axisImpact: 'E',
      axisLikelihood: 'O',
      asideInfo:
        'Olasılık (satırlar) ve Etki (sütunlar) 1–5 ölçeğindedir. Çarpım göreli maruziyeti vurgular ve riskleri karşılaştırmaya yardım eder.',
      selected: 'Seçilen hücre',
      suggested: 'Önerilen eylem',
      footer:
        'Eylemler niteliksel çerçevedir — kurumunuzun risk iştahı, düzenlemeleri ve kontrol kataloğu ile birlikte değerlendirin.',
      actions: {
        Accept: 'Kabul Et',
        Mitigate: 'Azalt',
        Transfer: 'Devret',
        Avoid: 'Kaçın',
      },
    },
    ssdlc: {
      kicker: 'SSDLC Akış Görselleştirici',
      title: 'Güvenli yazılım zaman çizelgesi',
      introPrefix: 'Bir aşamaya tıklayarak güvenlik notlarını görün. Unutmayın:',
      active: 'aktif',
      focusSuffix: '— güvenlik odağı',
      stages: {
        requirements: {
          label: 'Gereksinimler',
          short: 'Gereks.',
          notes: [
            'Açık güvenlik ve gizlilik gereksinimlerini yazın.',
            'Normal kullanım senaryolarına ek olarak kötüye kullanım senaryoları tanımlayın.',
            'Uyumluluk yükümlülüklerini erken haritalayın.',
          ],
        },
        design: {
          label: 'Tasarım',
          short: 'Tasarım',
          notes: [
            'Tehdit modelleme (STRIDE, veri akışı incelemeleri).',
            'Güvenlik mimarisi ve güven sınırları.',
            'Tasarımda düzeltmek, üretimde düzeltmeye göre kabaca 30–60 kat daha ucuzdur.',
          ],
        },
        development: {
          label: 'Geliştirme',
          short: 'Gelişt.',
          notes: [
            'Güvenli kod standartları, bağımlılık hijyeni, sırların yönetimi.',
            'Klasik hataları önleyin: SQLi, XSS, güvensiz serileştirme.',
            'Tanımak için örnek yük: OR 1=1 -- → SQL enjeksiyonu kalıbı.',
          ],
        },
        verification: {
          label: 'Doğrulama',
          short: 'Doğrul.',
          notes: [
            'SAST/DAST, fuzzing, sızma testi ve güvenlik kod incelemesi.',
            'Gereksinimlerin ve tehdit modellerinin doğru uygulandığını doğrulayın.',
          ],
        },
        maintenance: {
          label: 'Bakım',
          short: 'Bakım',
          notes: [
            'Yama, izleme, olay müdahalesi ve zafiyet yönetimi.',
            'Riskli özellikleri emekli edin; anahtarları döndürün; olaylardan öğrenin.',
          ],
        },
      },
    },
    flash: {
      kicker: 'Anahtar Kelime Kartları',
      title: 'Hızlı hatırlama modu',
      subtitle:
        'Karta dokunarak çevirin. Ön yüzde ipucu; arka yüzde kavram ve SSDLC aşaması.',
      shuffle: 'Desteyi karıştır',
      next: 'Sonraki kart',
      front: 'Ön',
      back: 'Arka',
      answer: 'Cevap',
      flipHint: 'İpucuna dönmek için tekrar tıklayın.',
    },
    glitch: {
      word: 'ihlal',
    },
    threats: [
      'Oltalama (Phishing)',
      'SQL Enjeksiyonu (SQLi)',
      'Siteler Arası Betik (XSS)',
      'DDoS',
      'İç Tehdit',
      'İleri Düzey Kalıcı Tehdit (APT)',
      'Sulama Deliği (Watering Hole)',
      'Fidye Yazılımı',
      'Zararlı Yazılım',
      'Sosyal Mühendislik',
      'CSRF',
      'Tedarik zinciri tehlikesi',
      'Ortadaki Adam (MitM)',
      'Oturum çalma',
    ],
  },
}
