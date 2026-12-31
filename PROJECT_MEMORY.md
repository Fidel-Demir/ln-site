# PROJECT_MEMORY — LN Site

## Teknoloji Yığını
- **Framework:** Next.js (App Router) + TypeScript
- **Stil:** Tailwind CSS v4 (Editorial / Temiz Açık Tema: `#F7F5F0` zemin, `#FFFFFF` kartlar, `#18181B` mürekkep, `#B45309` vurgu)
- **Tipografi:** Newsreader (Serif başlıklar) + Plus Jakarta Sans (Gövde)
- **İkonlar:** `lucide-react`

## Mimari Kararlar
- Tüm proje listesi tek bir veri dosyasından yönetilir: `src/data/projects.ts`.
- Web siteleri için `liveUrl` ("Siteye Git"), Android APK ve Windows EXE dosyaları için `downloadUrl` (GitHub Releases / harici link) kullanılır.
- `LN Core Janus` kullanıcı isteğiyle hariç tutulmuştur.

## Kaldığımız Yer (Son Oturum Özeti)
- İlk kurulum, proje taraması, Editorial açık tema arayüzü ve `npm run build` doğrulaması tamamlandı.
- Sonraki adım: `src/data/projects.ts` içindeki `liveUrl` ve `downloadUrl` alanlarını gerçek yayın/GitHub Release linkleriyle güncellemek ve Vercel/Cloudflare'e deploy etmek.
