<p align="center">
  <img src="public/images/logo.png" alt="AAU Kurulum Asistanı Logo" width="140"/>
</p>

<h1 align="center">🌐 AAU Kurulum Asistanı — Resmi Web Sitesi</h1>

<p align="center">
  <strong>AAU Kurulum Asistanı masaüstü yazılımının resmi tanıtım, canlı katalog ve kurulum rehberi platformu.</strong><br/>
  <em>Modern, hızlı, çok dilli ve tamamen açık kaynaklı web arayüzü.</em>
</p>

<p align="center">
  <a href="https://ardaustunel55.github.io/aau-web-site-2026/">
    <img src="https://img.shields.io/badge/Canlı_Site-GitHub_Pages-00C853?style=for-the-badge&logo=githubpages&logoColor=white" alt="Canlı Site"/>
  </a>
  <a href="https://github.com/ardaustunel55/aau-web-site-2026">
    <img src="https://img.shields.io/badge/GitHub-Web_Sitesi_Deposu-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Web"/>
  </a>
  <a href="https://github.com/ardaustunel55/AAU_Kurulum_Asistani">
    <img src="https://img.shields.io/badge/Masaüstü-AAU_Kurulum_Asistanı-0078D4?style=for-the-badge&logo=windows11&logoColor=white" alt="Masaüstü Uygulama"/>
  </a>
  <a href="https://www.instagram.com/aaukurulumasistani">
    <img src="https://img.shields.io/badge/Instagram-@aaukurulumasistani-E4405F?style=for-the-badge&logo=instagram&logoColor=white" alt="Instagram"/>
  </a>
  <img src="https://img.shields.io/badge/React-19.1-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React"/>
  <img src="https://img.shields.io/badge/Vite-6.3-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite"/>
  <img src="https://img.shields.io/badge/Sürüm-2.0.0-blue?style=for-the-badge" alt="Sürüm"/>
</p>

<p align="center">
  <a href="#genel-bakis">Genel Bakış</a> •
  <a href="#ozellikler">Özellikler</a> •
  <a href="#kurulum">Yerel Kurulum</a> •
  <a href="#mimari">Mimari & Klasör Yapısı</a> •
  <a href="#icerik-yonetimi">İçerik Yönetimi</a> •
  <a href="#yayinlama">Yayınlama</a> •
  <a href="#teknolojiler">Teknolojiler</a> •
  <a href="#gelistirici">Geliştirici</a>
</p>

---

<a id="genel-bakis"></a>
## 📖 Genel Bakış

**AAU Kurulum Asistanı Resmi Web Sitesi**, [AAU Kurulum Asistanı](https://github.com/ardaustunel55/AAU_Kurulum_Asistani) masaüstü uygulamasını tanıtmak, güncel uygulama kataloğunu sunmak ve kullanıcıları tek tıkla kurulum rehberine ulaştırmak için geliştirilmiş modern bir web uygulamasıdır.

**React 19**, **Vite 6** ve modüler CSS ile koyu tema (dark mode) odaklı olarak tasarlanmıştır. **GitHub Actions** sayesinde yapılan her güncelleme otomatik olarak derlenir ve **GitHub Pages** üzerinde canlıya alınır.

> **🚀 Canlı Adres:** [https://ardaustunel55.github.io/aau-web-site-2026/](https://ardaustunel55.github.io/aau-web-site-2026/)

### 🎯 Temel Amaçlar

| Amaç | Açıklama |
|:-----|:---------|
| 🌍 **Erişilebilir Tanıtım** | Masaüstü yazılımını her cihazdan hızlı ve şık bir şekilde tanıtır |
| 📦 **Canlı Katalog** | `apps.json` ve `profiles.json` verilerini masaüstü deposundan otomatik senkronize eder |
| 🌐 **Çift Dil Desteği** | Tarayıcı diline göre otomatik Türkçe / İngilizce (TR/EN) algılama sunar |
| ⚡ **Yüksek Performans** | Vite tabanlı hafif paketleme ve statik dağıtım ile anında yüklenir |
| 🔒 **Gizlilik Odaklı** | Çerezsiz analiz ve e-posta adresi gizli iletişim formu altyapısı destekler |

---

<a id="ozellikler"></a>
## ✨ Öne Çıkan Özellikler

<table>
  <tr>
    <td width="50%">

### 🎨 Modern Koyu Tema Arayüz
- Göz yormayan koyu tema tasarım tokenları
- Mobil, tablet ve masaüstü tam uyumlu (Responsive)
- Açılış animasyonu (`SplashIntro`) ve duyuru banner'ı (`AnnouncementBanner`)
- `lucide-react` ile keskin vektörel ikonlar

</td>
    <td width="50%">

### 🌍 Çoklu Dil (TR / EN)
- Tarayıcı dilini otomatik algılama
- Tek tıkla dil değiştirme desteği
- Tüm metinlerin `translations.json` üzerinden yönetimi
- SEO ve Open Graph meta etiketleri

</td>
  </tr>
  <tr>
    <td>

### 🔄 Otomatik Katalog Senkronizasyonu
- `npm run sync:catalog` ile tek komutla güncelleme
- Şema doğrulama ve yinelenen kayıt temizleme
- GitHub Actions (`sync-catalog.yml`) ile periyodik senkronizasyon
- React koduna dokunmadan JSON tabanlı içerik güncelleme

</td>
    <td>

### 🛡️ Gizlilik & Güvenlik
- Alıcı e-posta adresleri kaynak kodda veya tarayıcıda görünmez
- Formspree / Web3Forms uyumlu güvenli iletişim formu
- Çerezsiz ziyaretçi istatistikleri (GoatCounter)
- Özel `404.html` ve temiz yönlendirme yapısı

</td>
  </tr>
</table>

---

<a id="kurulum"></a>
## 🚀 Yerel Bilgisayarda Çalıştırma

### Yöntem 1: Tek Tıkla Başlatma (`START_LOCAL.bat`) ⚡

Windows kullanıyorsanız proje klasöründeki **`START_LOCAL.bat`** dosyasına çift tıklamanız yeterlidir. Betik otomatik olarak:
1. 🔍 Node.js ve npm kurulumunu denetler
2. 📦 `node_modules` eksikse `npm install` çalıştırır
3. ▶️ Geliştirme sunucusunu başlatır ve tarayıcıyı açar

> Sunucuyu kapatmak için **`STOP_LOCAL.bat`** dosyasını kullanabilirsiniz.

### Yöntem 2: Terminal ile Başlatma 💻

```powershell
# Depoyu klonlayın
git clone https://github.com/ardaustunel55/aau-web-site-2026.git

# Proje dizinine gidin
cd aau-web-site-2026

# Bağımlılıkları yükleyin
npm install

# Geliştirme sunucusunu başlatın
npm run dev
```

### Kullanılabilir Komutlar

| Komut | Açıklama |
|:------|:---------|
| `npm run dev` | Yerel geliştirme sunucusunu başlatır |
| `npm run build` | Üretim (production) derlemesini `dist/` klasörüne oluşturur |
| `npm run preview` | Derlenmiş sürümü yerel olarak önizler |
| `npm run sync:catalog` | Masaüstü deposundan `apps.json` ve `profiles.json` verilerini çeker ve doğrular |

---

<a id="mimari"></a>
## 🏗️ Mimari & Klasör Yapısı

```text
aau-web-site-2026/
│
├── 📁 .github/
│   └── workflows/
│       ├── deploy.yml              # 🚀 GitHub Pages otomatik build & deploy
│       └── sync-catalog.yml        # 🔄 Otomatik katalog senkronizasyon iş akışı
│
├── 📁 public/                      # Statik varlıklar
│   ├── images/
│   │   ├── logo.png                #   Resmi AAU logosu
│   │   ├── og-cover.png            #   Sosyal medya (Open Graph) kapak görseli
│   │   └── screenshots/            #   Gerçek uygulama ekran görüntüleri
│   ├── 404.html                    #   Özel hata sayfası
│   ├── favicon.ico                 #   Tarayıcı simgesi
│   ├── robots.txt                  #   Arama motoru kuralları
│   └── sitemap.xml                 #   Site haritası
│
├── 📁 scripts/
│   └── sync-catalog.mjs            # 🧪 Doğrulamalı katalog senkronizasyon betiği
│
├── 📁 src/
│   ├── components/                 # 🧩 Header, SplashIntro, AnnouncementBanner, 404
│   ├── data/                       # 📦 JSON tabanlı içerik & katalog dosyaları
│   ├── i18n/                       # 🌍 Otomatik TR/EN dil algılama ve yönetim
│   ├── sections/                   # 📄 Ana Sayfa, Özellikler, Hakkında, İletişim, Footer
│   ├── styles/                     # 🎨 Tasarım tokenları, global ve bölüm stilleri
│   ├── utils/                      # 🛠️ Katalog normalizasyonu & analiz yükleyici
│   ├── App.jsx                     # 🎯 Ana uygulama bileşeni
│   └── main.jsx                    # ▶️ React giriş noktası
│
├── index.html                      # HTML şablonu
├── START_LOCAL.bat                 # Tek tıkla yerel başlatıcı
├── STOP_LOCAL.bat                  # Yerel sunucu durdurucu
├── vite.config.js                  # Vite yapılandırması (base: '/aau-web-site-2026/')
├── wrangler.jsonc                  # Opsiyonel Cloudflare yapılandırması
├── package.json                    # Proje bağımlılıkları ve betikler
└── README.md                       # Bu dosya
```

---

<a id="icerik-yonetimi"></a>
## 📝 İçerik & Katalog Yönetimi

Site içerikleri React bileşenlerine müdahale etmeden doğrudan `src/data/` altındaki JSON dosyalarından yönetilir:

| Dosya | İçerik |
|:------|:-------|
| `apps.json` | Uygulama kataloğu (otomatik senkronize edilir) |
| `profiles.json` | Hazır kurulum profilleri (otomatik senkronize edilir) |
| `announcements.json` | Duyuru banner'ı (boşsa veya `active: false` ise gizlenir) |
| `statistics.json` | Uygulama, profil, sürüm ve lisans istatistikleri |
| `features.json` | Öne çıkan özellik kartları |
| `screenshots.json` | Uygulama ekran görüntüleri listesi |
| `site-info.json` | Geliştirici bilgileri, iletişim uç noktaları ve analiz ayarları |
| `translations.json` | Türkçe ve İngilizce (TR/EN) arayüz metinleri |

---

<a id="yayinlama"></a>
## 🚢 Yayınlama (GitHub Pages)

Proje **GitHub Actions** ile tam otomatik olarak yayınlanacak şekilde yapılandırılmıştır:

1. `main` dalına yapılan her `push` işleminde `.github/workflows/deploy.yml` tetiklenir.
2. Proje `npm run build` ile derlenir.
3. Üretilen `dist/` klasörü otomatik olarak **GitHub Pages**'e gönderilir.
4. Güncel site birkaç dakika içinde [ardaustunel55.github.io/aau-web-site-2026](https://ardaustunel55.github.io/aau-web-site-2026/) adresinde yayına alınır.

---

<a id="teknolojiler"></a>
## 🔧 Kullanılan Teknolojiler

<p align="center">
  <img src="https://img.shields.io/badge/React_19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19"/>
  <img src="https://img.shields.io/badge/Vite_6-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 6"/>
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript"/>
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3"/>
  <img src="https://img.shields.io/badge/Lucide_Icons-F56565?style=for-the-badge&logo=lucide&logoColor=white" alt="Lucide"/>
  <img src="https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white" alt="GitHub Actions"/>
</p>

| Teknoloji | Projedeki Rolü |
|:----------|:---------------|
| **React 19** | Bileşen tabanlı kullanıcı arayüzü |
| **Vite 6** | Hızlı geliştirme sunucusu ve üretim derlemesi |
| **Lucide React** | Modern vektörel ikon seti |
| **Modüler CSS** | Tasarım tokenları ve koyu tema stillendirmesi |
| **JSON** | Esnek içerik, dil ve katalog veri katmanı |
| **GitHub Actions & Pages** | Otomatik derleme, senkronizasyon ve barındırma |

---

<a id="gelistirici"></a>
## 👨‍💻 Geliştirici

<table>
  <tr>
    <td align="center">
      <a href="https://github.com/ardaustunel55">
        <img src="https://github.com/ardaustunel55.png" width="100" style="border-radius:50%" alt="Ali Arda Üstünel"/><br/>
        <sub><b>Ali Arda Üstünel</b></sub>
      </a>
      <br/>
      <a href="https://github.com/ardaustunel55" title="GitHub">
        <img src="https://img.shields.io/badge/GitHub-ardaustunel55-181717?style=flat-square&logo=github" alt="GitHub"/>
      </a>
      <a href="https://www.instagram.com/aaukurulumasistani" title="Instagram">
        <img src="https://img.shields.io/badge/Instagram-@aaukurulumasistani-E4405F?style=flat-square&logo=instagram&logoColor=white" alt="Instagram"/>
      </a>
    </td>
  </tr>
</table>

---

## ⭐ Bizi Destekleyin

Projeyi faydalı bulduysanız destek olmak için:
- ⭐ GitHub üzerinden depoya **Star (Yıldız)** verebilirsiniz.
- 🌐 Web sitemizi ziyaret edebilirsiniz: **[ardaustunel55.github.io/aau-web-site-2026](https://ardaustunel55.github.io/aau-web-site-2026/)**
- 📸 Duyurular ve yeni sürümler için **[@aaukurulumasistani](https://www.instagram.com/aaukurulumasistani)** Instagram hesabımızı takip edebilirsiniz!

---

<p align="center">
  <img src="public/images/logo.png" alt="AAU" width="40"/>
  <br/>
  <strong>AAU Kurulum Asistanı — Resmi Web Sitesi</strong><br/>
  <em>Kurulumu düşünme — AAU düşünsün.</em><br/><br/>
  <sub>© 2026 Ali Arda Üstünel — Tüm hakları saklıdır.</sub>
</p>
