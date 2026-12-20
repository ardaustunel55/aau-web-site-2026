# AAU Kurulum Asistanı — Resmi Web Sitesi

**AAU Kurulum Asistanı** masaüstü yazılımının resmi tanıtım, uygulama kataloğu ve kurulum rehberi web sitesidir. React, Vite ve modüler CSS ile koyu tema odaklı olarak geliştirilmiştir ve **GitHub Pages** üzerinde otomatik yayınlanacak şekilde yapılandırılmıştır.

- **Canlı Adres (GitHub Pages):** `https://ardaustunel55.github.io/AAU_Web_Sitesi/`
- **Masaüstü Uygulama Deposu:** [ardaustunel55/AAU_Kurulum_Asistani](https://github.com/ardaustunel55/AAU_Kurulum_Asistani)

---

## Klasör Yapısı

```text
AAU_Web_Sitesi/
├── .github/
│   └── workflows/
│       ├── deploy.yml          # GitHub Pages otomatik build & deploy
│       └── sync-catalog.yml    # Masaüstü deposundan apps.json / profiles.json senkronizasyonu
├── public/
│   ├── images/
│   │   ├── logo.png            # Resmi AAU logosu
│   │   ├── og-cover.png        # Sosyal medya paylaşım (Open Graph) görseli
│   │   └── screenshots/        # Gerçek uygulama ekran görüntüleri
│   ├── 404.html
│   ├── favicon.ico
│   ├── robots.txt
│   └── sitemap.xml
├── scripts/
│   └── sync-catalog.mjs        # Doğrulamalı katalog senkronizasyon betiği
├── src/
│   ├── components/             # Header, SplashIntro, AnnouncementBanner, 404
│   ├── data/                   # JSON tabanlı içerik yönetimi (TR/EN, özellikler, istatistikler)
│   ├── i18n/                   # Tarayıcı diline göre otomatik TR/EN algılama
│   ├── sections/               # Sekmeli görünümler: Ana Sayfa (Hero + Kurulum), Özellikler, Hakkında, İletişim, Footer
│   ├── styles/                 # Tasarım tokenları, global stiller ve bölüm stilleri
│   ├── utils/                  # Katalog normalizasyonu ve gizlilik dostu analiz yükleyici
│   ├── App.jsx
│   └── main.jsx
├── START_LOCAL.bat             # Tek tıkla yerel sunucu başlatıcı
├── package.json
└── vite.config.js              # base: '/AAU_Web_Sitesi/'
```

---

## Yerel Bilgisayarda Çalıştırma

### 1. Tek Tıkla Başlatma (`START_LOCAL.bat`)
Proje klasöründeki veya masaüstündeki `START_LOCAL.bat` dosyasına çift tıklayın. Betik:
1. Node.js ve npm kurulumunu denetler.
2. `node_modules` yoksa `npm install` çalıştırır.
3. Geliştirme sunucusunu başlatır ve tarayıcıda `http://127.0.0.1:5173/AAU_Web_Sitesi/` adresini açar.

### 2. Terminal ile Başlatma
```powershell
npm install
npm run dev
```

Üretim derlemesini yerel olarak test etmek için:
```powershell
npm run build
npm run preview
```

---

## İçerik ve Katalog Güncelleme

Site içerikleri React bileşenlerine dokunmadan `src/data/` altındaki JSON dosyalarından yönetilir:

- `src/data/apps.json` & `src/data/profiles.json`: Masaüstü uygulamasındaki katalog ve profiller.
  - Otomatik senkronizasyon için: `npm run sync:catalog`
  - Bu komut `AAU_Kurulum_Asistani` deposundan dosyaları indirir, şemayı doğrular, yinelenen kayıtları temizler ve yalnızca geçerli veri varsa günceller.
- `src/data/announcements.json`: Duyuru banner'ını yönetir. `announcements` dizisi boşsa veya tüm öğeler `"active": false` ise banner gizlenir.
- `src/data/statistics.json`: Proje istatistiklerini (uygulama sayısı, profil sayısı, desteklenen Windows sürümleri, lisans) tutar.
- `src/data/features.json`, `src/data/screenshots.json`, `src/data/site-info.json`, `src/data/translations.json`: Özellikler, ekran görüntüleri, geliştirici bilgileri, sistem gereksinimleri ve TR/EN metinler.

---

## İletişim Formu ve Ziyaretçi Analizi Ayarları

### İletişim Formu (E-posta Gizli)
Alıcı e-posta adresleri kodda veya tarayıcıda **görünmez**. Formspree (veya Web3Forms) gibi ücretsiz bir form hizmeti üzerinden oluşturduğunuz form uç nokta URL'sini `src/data/site-info.json` içindeki `contact.endpoints` dizisine ekleyin (tek adres için tek URL + Gmail yönlendirme filtresi, ya da iki ayrı gizli form URL'si ekleyebilirsiniz). Uç nokta boşken site kullanıcıya dürüstçe yapılandırma uyarısı gösterir ve GitHub Issues bağlantılarını sunar.

### Çerezsiz Ziyaretçi İstatistikleri
Gizlilik dostu ve çerezsiz analiz için [GoatCounter](https://www.goatcounter.com/) (ücretsiz plan) desteklenmektedir. Hesap oluşturduktan sonra `src/data/site-info.json` içindeki `analytics.endpoint` alanına `https://<kodunuz>.goatcounter.com/count` adresini ekleyin.

---

## GitHub'a Yükleme ve GitHub Pages Yayınlama

1. `AAU_Web_Sitesi` deposunu GitHub'da oluşturun (`https://github.com/ardaustunel55/AAU_Web_Sitesi`).
2. Yerel klasörde Git başlatıp gönderin:
   ```powershell
   git init
   git add .
   git commit -m "feat: AAU Kurulum Asistani resmi web sitesi"
   git branch -M main
   git remote add origin https://github.com/ardaustunel55/AAU_Web_Sitesi.git
   git push -u origin main
   ```
3. GitHub depo ayarlarından **Settings → Pages** bölümüne gidin.
4. **Build and deployment → Source** seçeneğini **GitHub Actions** olarak ayarlayın.
5. `.github/workflows/deploy.yml` iş akışı her `push` işleminde siteyi derleyip `https://ardaustunel55.github.io/AAU_Web_Sitesi/` adresinde otomatik yayınlayacaktır.
