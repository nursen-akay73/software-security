/** Baseline study content (course-aligned). */

export const CIA_TRIANGLE = {
  title: 'CIA Triangle',
  items: [
    {
      key: 'C',
      name: 'Confidentiality',
      detail: 'Only authorized parties can read sensitive data.',
    },
    {
      key: 'I',
      name: 'Integrity',
      detail: 'Data stays accurate and trustworthy — no unauthorized changes.',
    },
    {
      key: 'A',
      name: 'Availability',
      detail: 'Authorized users can access systems and data when needed.',
    },
  ],
}

export const SSDLC_STAGES = [
  {
    id: 'requirements',
    label: 'Requirements',
    short: 'Req',
    securityNotes: [
      'Capture explicit security and privacy requirements.',
      'Define abuse cases alongside normal use cases.',
      'Map regulatory obligations early (compliance-driven controls).',
    ],
  },
  {
    id: 'design',
    label: 'Design',
    short: 'Design',
    securityNotes: [
      'Threat modeling (STRIDE, data flow reviews).',
      'Security architecture decisions and trust boundaries.',
      'Fixing issues in design is roughly 30–60× cheaper than fixing them in production.',
    ],
  },
  {
    id: 'development',
    label: 'Development',
    short: 'Dev',
    securityNotes: [
      'Secure coding standards, dependency hygiene, secrets management.',
      'Prevent classic defects: SQLi, XSS, insecure deserialization.',
      'Example payload to recognize: OR 1=1 -- → SQL injection pattern.',
    ],
  },
  {
    id: 'verification',
    label: 'Verification',
    short: 'Verify',
    securityNotes: [
      'SAST/DAST, fuzzing, penetration testing, and security code review.',
      'Validate that requirements and threat models were implemented correctly.',
    ],
  },
  {
    id: 'maintenance',
    label: 'Maintenance',
    short: 'Maintain',
    securityNotes: [
      'Patching, monitoring, incident response, and vulnerability management.',
      'Retire risky features; rotate keys; learn from incidents.',
    ],
  },
]

export const RISK_FORMULA = {
  title: 'Risk Formula',
  expression: 'Risk = Likelihood × Impact',
  note: 'Likelihood and impact are commonly scored on a 1–5 scale; their product highlights exposure.',
}

export const COST_OF_FIX = {
  title: 'Cost of Fix',
  headline: 'Design is 30–60× cheaper than production',
  body: 'Shifting security left catches defects when change is cheap — late-stage or production fixes cost far more in time, money, and reputation.',
}

export const THREAT_CATEGORIES = [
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
]

export const SDLC_VS_SSDLC = {
  title: 'SDLC vs. SSDLC',
  summary:
    'Secure SDLC embeds security activities across the lifecycle — not as a late gate, but as continuous assurance through five stages: Requirements, Design, Development, Verification, and Maintenance.',
}
