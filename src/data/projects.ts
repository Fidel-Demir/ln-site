export type ProjectCategory = "web" | "mobile" | "desktop";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: ProjectCategory;
  categoryLabel: string;
  version: string;
  platform: string;
  techStack: string[];
  featured?: boolean;
  /** Web siteleri için canlı adres */
  liveUrl?: string;
  /** APK / EXE / ZIP indirme linki (GitHub Releases veya harici URL) */
  downloadUrl?: string;
  /** İndirilecek dosya adı veya boyutu hakkında kısa bilgi */
  downloadLabel?: string;
  /** Kaynak kod / GitHub reposu */
  repoUrl?: string;
  highlights: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "gold-susam-cafe",
    title: "Gold Susam Cafe",
    subtitle: "Kafe, Yemek & Dijital Menü Sitesi",
    description:
      "Gold Susam Cafe için geliştirilmiş modern web vitrini ve dijital menü platformu. Ürünler, kategoriler ve hızlı sipariş deneyimi tek sayfada sunulur.",
    category: "web",
    categoryLabel: "Web Sitesi",
    version: "v1.4.0",
    platform: "Web (Vercel)",
    techStack: ["Next.js", "Tailwind CSS", "TypeScript"],
    featured: true,
    liveUrl: "https://gold-susam-cafe.vercel.app",
    repoUrl: "https://github.com/Fidel-Demir/Web-Yemek",
    highlights: [
      "Mobil öncelikli hızlı dijital menü",
      "Kafe & yemek kategorileriyle kolay gezinme",
      "Vercel üzerinde kesintisiz canlı yayın",
    ],
  },
  {
    id: "leanellus-studio",
    title: "Leanellus Studio",
    subtitle: "Stüdyo & Proje Vitrini",
    description:
      "Leanellus Studio'nun dijital ürünlerini, tasarım yaklaşımını ve projelerini sergileyen resmi web platformu.",
    category: "web",
    categoryLabel: "Web Sitesi",
    version: "v1.2.0",
    platform: "Web (Vercel)",
    techStack: ["Next.js", "Tailwind CSS", "TypeScript"],
    featured: true,
    liveUrl: "https://leanellus-studio.vercel.app",
    highlights: [
      "Modern editoryal arayüz ve yüksek kontrast",
      "Hızlı sayfa geçişleri ve duyarlı tasarım",
    ],
  },
  {
    id: "steam-oyun-kutuphanesi",
    title: "Steam Oyun Kütüphanesi",
    subtitle: "Oyun Arşivi & Keşif Platformu",
    description:
      "Oyun koleksiyonunu kategorize eden, filtreleyen ve detaylarıyla sergileyen web uygulaması.",
    category: "web",
    categoryLabel: "Web Platformu",
    version: "v1.1.0",
    platform: "Web (Vercel)",
    techStack: ["Next.js", "Tailwind CSS", "TypeScript"],
    liveUrl: "https://steam-oyun-kutuphanesi.vercel.app",
    highlights: [
      "Hızlı oyun arama ve kategori filtreleme",
      "Temiz kart tabanlı oyun arşivi",
    ],
  },
  {
    id: "honca-yufka",
    title: "Honca Yufka",
    subtitle: "Yerel İşletme & Ürün Tanıtım Sitesi",
    description:
      "Honca Yufka için hazırlanmış, ürünleri ve işletme bilgilerini sade ve güven veren bir tasarımla sunan web sitesi.",
    category: "web",
    categoryLabel: "Web Sitesi",
    version: "v1.0.0",
    platform: "Web (Vercel)",
    techStack: ["Next.js", "Tailwind CSS"],
    liveUrl: "https://honca-yufka.vercel.app",
    highlights: [
      "Sektöre özel sıcak ve doğal renk paleti",
      "Doğrudan iletişim ve ürün vitrini",
    ],
  },
  {
    id: "grand-saroglu-hotel",
    title: "Grand Şaroğlu Hotel",
    subtitle: "Otel Tanıtım & Rezervasyon Vitrini",
    description:
      "Grand Şaroğlu Hotel'in odalarını, olanaklarını ve iletişim bilgilerini sunan kurumsal web sitesi.",
    category: "web",
    categoryLabel: "Web Sitesi",
    version: "v1.0.0",
    platform: "Web (Vercel)",
    techStack: ["Next.js", "Tailwind CSS"],
    liveUrl: "https://grand-saroglu-hotel.vercel.app",
    highlights: [
      "Kurumsal otel vitrini ve oda sunumları",
      "Mobil cihazlarda hızlı erişim",
    ],
  },
  {
    id: "munzur-vadi-gida-web",
    title: "Munzur Vadi Gıda (Web & Masaüstü)",
    subtitle: "Doğal Ürünler Web Sitesi & Masaüstü Yönetim",
    description:
      "Munzur Vadi Gıda için hem web vitrini hem de Windows masaüstü ürün/sipariş yönetim uygulaması.",
    category: "web",
    categoryLabel: "Web & Masaüstü",
    version: "v1.1.0",
    platform: "Web (Vercel) + Windows",
    techStack: ["Next.js", "C#", ".NET", "SQLite"],
    liveUrl: "https://munzur-vadi-gida.vercel.app",
    downloadUrl:
      "https://github.com/Fidel-Demir/Munzur-Vadi-Gida/releases/download/v1.0.0/MunzurVadiGidaDesktop.exe",
    downloadLabel: "Masaüstü İndir (.exe)",
    repoUrl: "https://github.com/Fidel-Demir/Munzur-Vadi-Gida",
    highlights: [
      "Canlı web vitrini (Vercel)",
      "Yerel masaüstü stok ve sipariş takibi",
    ],
  },
  {
    id: "ramadora",
    title: "Ramadora",
    subtitle: "Android Mobil Uygulama (APK)",
    description:
      "Android cihazlar için geliştirilmiş Ramadora mobil uygulaması. Güncel APK paketini doğrudan indirebilirsiniz.",
    category: "mobile",
    categoryLabel: "Mobil (APK)",
    version: "v1.4.0",
    platform: "Android APK",
    techStack: ["Android", "Kotlin", "Web"],
    featured: true,
    downloadUrl:
      "https://github.com/Fidel-Demir/Ramadora/releases/download/v1.0.0/Ramadoro.apk",
    downloadLabel: "Ramadoro.apk İndir",
    repoUrl: "https://github.com/Fidel-Demir/Ramadora",
    highlights: [
      "Tek tıkla Android APK kurulumu",
      "Hafif ve çevrimdışı destekli yapı",
    ],
  },
  {
    id: "not-defteri",
    title: "Not Defteri",
    subtitle: "Material 3 Jest Tabanlı Android Not Uygulaması",
    description:
      "Jetpack Compose ve Material Design 3 standartlarıyla geliştirilmiş, hızlı jestlerle çalışan sade ve akıcı Android not alma uygulaması.",
    category: "mobile",
    categoryLabel: "Android (APK)",
    version: "v1.2.0",
    platform: "Android 8.0+",
    techStack: ["Kotlin", "Jetpack Compose", "Material 3"],
    downloadUrl:
      "https://github.com/Fidel-Demir/Not-Defteri/releases/download/v1.0.0/NotDefteri.apk",
    downloadLabel: "NotDefteri.apk İndir",
    repoUrl: "https://github.com/Fidel-Demir/Not-Defteri",
    highlights: [
      "Material Design 3 dinamik renk desteği",
      "Kaydırma jestleriyle hızlı arşivleme ve silme",
      "Tamamen çevrimdışı, sıfır reklam",
    ],
  },
  {
    id: "leanellus-downloader",
    title: "Leanellus Downloader",
    subtitle: "Masaüstü Medya & Video İndirici",
    description:
      "Yüksek çözünürlüklü video ve ses dosyalarını hızlıca indirmenizi sağlayan, modern arayüzlü Windows masaüstü uygulaması.",
    category: "desktop",
    categoryLabel: "Masaüstü (EXE)",
    version: "v3.0.2",
    platform: "Windows 10/11 (x64)",
    techStack: ["Python", "CustomTkinter", "yt-dlp", "FFmpeg"],
    downloadUrl:
      "https://github.com/Fidel-Demir/Leanellus/releases/download/v1.0.0/Leanellus.Downloader.exe",
    downloadLabel: "Leanellus Downloader.exe İndir",
    repoUrl: "https://github.com/Fidel-Demir/Leanellus",
    highlights: [
      "4K/1080p video ve MP3 ses ayıklama",
      "Çoklu indirme kuyruğu",
      "Tek dosya taşınabilir (.exe) kurulum",
    ],
  },
  {
    id: "ln-file-converter",
    title: "LN File Converter (ApexConverter)",
    subtitle: "Çoklu Format Dosya Dönüştürücü",
    description:
      "Görsel, belge ve medya dosyalarını toplu olarak farklı formatlara dönüştüren yüksek performanslı .NET Windows masaüstü aracı.",
    category: "desktop",
    categoryLabel: "Masaüstü (EXE)",
    version: "v1.8.0",
    platform: "Windows 10/11 (.NET)",
    techStack: ["C#", ".NET 9", "WPF"],
    downloadUrl:
      "https://github.com/Fidel-Demir/LN-File-Converter/releases/download/v1.0.0/LNFileConverter.exe",
    downloadLabel: "LNFileConverter.exe İndir",
    repoUrl: "https://github.com/Fidel-Demir/LN-File-Converter",
    highlights: [
      "Sürükle-bırak ile toplu dosya dönüştürme",
      "Yüksek DPI uyumlu net arayüz",
      "Tamamen yerel işlem",
    ],
  },
  {
    id: "ekran-goruntusu-cizim",
    title: "Ekran Görüntüsü ve Çizim",
    subtitle: "Hızlı Ekran Alıntısı & İşaretleme Aracı",
    description:
      "Ekranın belirli bir bölgesini seçip anında üzerine ok, metin veya vurgu çizmenizi sağlayan hafif Windows yardımcı aracı.",
    category: "desktop",
    categoryLabel: "Masaüstü (EXE)",
    version: "v1.0.5",
    platform: "Windows 10/11",
    techStack: ["Python", "PyQt/Tkinter"],
    downloadUrl:
      "https://github.com/Fidel-Demir/Ekran-Goruntusu-ve-Cizim/releases/download/v1.0.0/EkranGoruntusuVeCizim.exe",
    downloadLabel: "EkranGoruntusuVeCizim.exe İndir",
    repoUrl: "https://github.com/Fidel-Demir/Ekran-Goruntusu-ve-Cizim",
    highlights: [
      "Tek tuşla panoya kopyalama veya PNG kaydetme",
      "Düşük RAM tüketimi",
    ],
  },
  {
    id: "featherhud",
    title: "FeatherHUD",
    subtitle: "Hafif Sistem & Performans HUD Aracı",
    description:
      "Oyun ve masaüstü kullanımında sistem kaynaklarını ve anlık değerleri sade bir arayüzle takip etmenizi sağlayan hafif araç.",
    category: "desktop",
    categoryLabel: "Masaüstü Aracı",
    version: "v1.0.0",
    platform: "Windows 10/11",
    techStack: ["C#", ".NET", "WPF"],
    repoUrl: "https://github.com/Fidel-Demir/FeatherHUD",
    highlights: [
      "Düşük kaynak tüketimli şeffaf HUD arayüzü",
      "GitHub üzerinden açık kaynak erişim",
    ],
  },
  {
    id: "fileguard",
    title: "FileGuard",
    subtitle: "Sistem Güvenliği & Dosya Koruma Monitörü",
    description:
      "Kritik klasörleri ve dosya hareketlerini anlık olarak izleyen, yetkisiz değişikliklere karşı koruma sağlayan Windows masaüstü güvenlik aracı.",
    category: "desktop",
    categoryLabel: "Masaüstü (EXE)",
    version: "v1.0.0",
    platform: "Windows 10/11",
    techStack: ["C#", ".NET", "WPF"],
    highlights: [
      "Gerçek zamanlı dosya sistemi izleme",
      "Düşük gecikmeli güvenlik bildirimleri",
    ],
  },
  {
    id: "bird-flock",
    title: "Bird Flock",
    subtitle: "Sürü Simülasyonu & Etkileşimli Sahne",
    description:
      "Boids algoritması mantığıyla sürü davranışlarını ve hareket dinamiklerini görselleştiren etkileşimli simülasyon projesi.",
    category: "desktop",
    categoryLabel: "Simülasyon",
    version: "v1.0.0",
    platform: "Windows / Masaüstü",
    techStack: ["Simülasyon", "Fizik", "Grafik"],
    highlights: [
      "Gerçek zamanlı sürü hareketi ve kaçınma dinamikleri",
      "Akıcı kare hızı odaklı yapı",
    ],
  },
];
