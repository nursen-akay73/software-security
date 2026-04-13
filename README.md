# Security Sandbox — Yazılım Güvenliği Sınav Hazırlığı

React (Vite), Tailwind CSS, Framer Motion ve `canvas-confetti` ile geliştirilmiş, karanlık temalı bir **yazılım güvenliği öğrenme ve sınav pratiği** web uygulaması.

## Bu site ne işe yarar?

- **Öğrenme modu:** CIA üçgeni, SSDLC aşamaları, risk formülü (Olasılık × Etki), tasarımda düzeltmenin üretime göre daha ucuz olması (30–60×) gibi temel kavramları özetler; senaryo alanında ipucu metni gösterir.
- **Sınav pratiği modu:** Aynı araçlarla daha “performans” odaklı akış; senaryo alanında **seri (streak)** takibi vardır.
- **Senaryo arenası:** *Yazılım Güvenliği Vize Hazırlık Rehberi* (50 senaryo) ile uyumlu metinler ve çözüm anahtarları; tehdit, güvenlik açığı, önlem ve SSDLC aşaması etiketleri. Doğru cevapta konfeti ve “Security Breach Averted” rozeti; yanlışta glitch ve açıklama.
- **Risk matrisi:** 5×5 Olasılık × Etki ızgarası; risk skoru ve önerilen eylem (Accept, Transfer, Mitigate, Avoid).
- **SSDLC akışı:** Yatay zaman çizelgesi; her aşamada güvenlik notları (ör. tehdit modelleme, tasarımda maliyet).
- **Anahtar kelime kartları:** Çevirmeli kartlar; ön yüzde ipucu, arka yüzde kavram ve SSDLC aşaması.

**Teknoloji:** React 19, Vite 8, Tailwind CSS 4, Framer Motion, Lucide React, canvas-confetti.

### Dil desteği (TR / EN)

Üst bölümde **EN** ve **TR** ile arayüz dilini değiştirebilirsiniz. Seçim tarayıcıda `localStorage` ile hatırlanır. Senaryo metinleri ve etiket çevirileri Türkçe modda gösterilir; doğru cevap eşlemesi için etiketler arka planda İngilizce anahtarlarla tutulur.

---

## Gereksinimler

- [Node.js](https://nodejs.org/) (LTS önerilir; genelde v18+ yeterli)
- npm (Node ile birlikte gelir)

---

## Kurulum ve çalıştırma

Proje klasörüne terminalden girin (yol sizde farklı olabilir):

```bash
cd "/Users/nursenakay/Desktop/yazılım güvenliği site"
```

### 1) Bağımlılıkları yükle (ilk sefer veya `package.json` değişince)

```bash
npm install
```

### 2) Geliştirme sunucusu — siteyi tarayıcıda açmak için

```bash
npm run dev
```

Komut çıktısında `Local: http://localhost:5173` benzeri bir adres görürsünüz; tarayıcıda bu adresi açın. (Vite varsayılan portu genelde **5173**’tür.)

### 3) Üretim derlemesi (isteğe bağlı)

```bash
npm run build
```

Oluşan dosyalar `dist/` klasöründe olur. Yerelde derlenmiş sürümü test etmek için:

```bash
npm run preview
```

---

## Özet: En sık kullanacağınız komutlar

| Ne yapmak istiyorsunuz? | Komut |
|-------------------------|--------|
| Projeyi ilk kez / temiz kurulum | `npm install` |
| Siteyi geliştirme modunda çalıştırma | `npm run dev` |
| Production build | `npm run build` |
| Build’i önizleme | `npm run preview` |

**Kısa cevap:** Geliştirme için önce `npm install`, sonra `npm run dev` çalıştırın; tarayıcıda terminalde yazan adresi (çoğunlukla `http://localhost:5173`) açın.
