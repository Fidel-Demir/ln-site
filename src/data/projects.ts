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
    id: "fi-vo",
    title: "Fi-Vo",
    subtitle: "Halı Saha & Lig Yönetim Platformu",
    description:
      "Halı saha ligleri, puan durumları, fikstürler ve takım istatistiklerini tek merkezden yöneten modern web platformu.",
    category: "web",
    categoryLabel: "Web Platformu",
    version: "v2.1.0",
    platform: "Web (Next.js)",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma"],
    featured: true,
    liveUrl: "https://fi-vo.vercel.app",
    repoUrl: "https://github.com/Fidel-Demir/Fi-Vo",
    highlights: [
      "Canlı puan durumu ve otomatik fikstür hesaplama",
      "Takım ve oyuncu istatistik panelleri",
      "Mobil uyumlu saha içi hızlı erişim arayüzü",
    ],
  },
  {
    id: "ramadora",
    title: "Ramadora",
    subtitle: "Web & Android Mobil Uygulama",
    description:
      "Hem web üzerinden erişilebilen hem de Android APK olarak indirilebilen hibrit proje. Güncel sürümü doğrudan APK olarak cihazınıza kurabilirsiniz.",
    category: "mobile",
    categoryLabel: "Mobil (APK) & Web",
    version: "v1.4.0",
    platform: "Android APK + Web",
    techStack: ["Android", "Next.js", "TypeScript"],
    featured: true,
    liveUrl: "https://ramadora.vercel.app",
    downloadUrl: "https://github.com/Fidel-Demir/Ramadora/releases/latest/download/Ramadoro.apk",
    downloadLabel: "Ramadoro.apk İndir",
    highlights: [
      "Tek tıkla Android APK kurulumu",
      "Web ve mobil arasında senkronize deneyim",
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
    featured: true,
    downloadUrl: "https://github.com/Fidel-Demir/Not-Defteri/releases/latest/download/NotDefteri.apk",
    downloadLabel: "NotDefteri.apk İndir",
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
      "Yüksek çözünürlüklü video ve ses dosyalarını hızlıca indirmenizi sağlayan, modern koyu/açık arayüzlü Windows masaüstü uygulaması.",
    category: "desktop",
    categoryLabel: "Masaüstü (EXE)",
    version: "v3.0.2",
    platform: "Windows 10/11 (x64)",
    techStack: ["Python", "CustomTkinter", "yt-dlp", "FFmpeg"],
    featured: true,
    downloadUrl:
      "https://github.com/Fidel-Demir/Leanellus/releases/latest/download/Leanellus-Downloader.exe",
    downloadLabel: "Leanellus Downloader.exe İndir",
    highlights: [
      "4K/1080p video ve MP3 ses ayıklama",
      "Çoklu indirme kuyruğu ve hız sınırı kontrolü",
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
      "https://github.com/Fidel-Demir/LN-File-Converter/releases/latest/download/ApexConverter.exe",
    downloadLabel: "ApexConverter.exe İndir",
    highlights: [
      "Sürükle-bırak ile toplu dosya dönüştürme",
      "Yüksek DPI (Per-Monitor V2) uyumlu net arayüz",
      "Tamamen yerel işlem, buluta dosya yüklemez",
    ],
  },
  {
    id: "munzur-vadi-gida",
    title: "Munzur Vadi Gıda Masası",
    subtitle: "Yerel İşletme & Sipariş Takip Uygulaması",
    description:
      "Munzur Vadi Gıda için geliştirilmiş masaüstü ürün, stok ve masa/sipariş yönetim yazılımı.",
    category: "desktop",
    categoryLabel: "Masaüstü (EXE)",
    version: "v1.1.0",
    platform: "Windows 10/11",
    techStack: ["C#", ".NET", "SQLite"],
    downloadUrl:
      "https://github.com/Fidel-Demir/Munzur-Vadi-Gida/releases/latest/download/MunzurVadiGida.exe",
    downloadLabel: "Uygulamayı İndir (.exe)",
    highlights: [
      "Hızlı ürün ve barkod/fiyat yönetimi",
      "Yerel veritabanı ile kesintisiz çalışma",
      "Sade ve hatasız kasiyer/masa arayüzü",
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
    techStack: ["C#", "WPF", "Per-Monitor DPI"],
    downloadUrl:
      "https://github.com/Fidel-Demir/Ekran-Goruntusu-ve-Cizim/releases/latest/download/EkranCizim.exe",
    downloadLabel: "EkranÇizim.exe İndir",
    highlights: [
      "%125 ve %150 Windows ölçeklemelerinde sıfır kayma",
      "Tek tuşla panoya kopyalama veya PNG kaydetme",
      "Düşük RAM tüketimi",
    ],
  },
  {
    id: "tunceli-web",
    title: "Tunceli Tanıtım & Rehber",
    subtitle: "Bölgesel Bilgi ve Kültür Web Sitesi",
    description:
      "Tunceli'nin doğal güzellikleri, yerel mekanları ve rehber içeriklerini modern editoryal bir tasarımla sunan web projesi.",
    category: "web",
    categoryLabel: "Web Sitesi",
    version: "v1.0.0",
    platform: "Web (Next.js)",
    techStack: ["Next.js", "Tailwind CSS", "TypeScript"],
    liveUrl: "https://tunceli.vercel.app",
    highlights: [
      "Hızlı statik sayfa üretimi (SSG)",
      "Mobil öncelikli okunabilir editoryal düzen",
      "Yüksek kontrastlı görsel galeri",
    ],
  },
  {
    id: "web-yemek-menu",
    title: "Web Yemek & Dijital Menü",
    subtitle: "QR Kodlu Restoran Menü Sistemi",
    description:
      "Kafe ve restoranlar için hazırlanmış, mobil cihazlarda anında açılan, kategorili ve fiyatlı dijital QR menü arayüzü.",
    category: "web",
    categoryLabel: "Web Sitesi",
    version: "v1.3.0",
    platform: "Web (HTML/Next.js)",
    techStack: ["HTML5", "CSS3", "JavaScript"],
    liveUrl: "https://web-yemek.vercel.app",
    highlights: [
      "QR kod ile sıfır bekleme süreli menü açılışı",
      "Tek dosya üzerinden kolay fiyat ve ürün güncelleme",
      "Mobil dokunma alanlarına tam uyumlu",
    ],
  },
];
