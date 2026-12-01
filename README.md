# Ali Gamer — Open Mabar Hub

Landing page komunitas **Open Mabar bersama Ali Gamer**: ajakan main bareng yang gratis dan terbuka untuk segala game **PC & Mobile**, dengan sorotan utama **Mobile Legends: Bang Bang**, **Valorant**, dan **Dead by Daylight**.

Dibangun dengan nuansa futuristik esports — OLED dark, aksen cyan/crimson/gold, panel HUD, animasi scroll, dan artwork SVG kustom tanpa dependensi gambar eksternal.

## Fitur

- **Cyber boot preloader** singkat dengan tombol skip dan `sessionStorage` (tidak muncul berulang di sesi yang sama).
- **Hero sinematik** dengan CTA magnetik, panel live lobby telemetry, serta artwork SVG *Cyber Command Arena*.
- **3 game highlight interaktif** — kartu 3D tilt, holographic sheen, ambient glow adaptif per game, dan tombol yang langsung mengisi form request. Ambient glow juga mengikuti fokus keyboard.
- **All-Platform Game Universe** — filter platform beranimasi, pencarian live, dan kartu request game bebas.
- **Detail sinematik** — marquee ribbon miring dua arah dan custom targeting reticle yang menggantikan kursor OS di perangkat pointer presisi (otomatis nonaktif untuk layar sentuh dan `prefers-reduced-motion`).
- **Alur 4 langkah** menuju lobby + panel etika komunitas (gratis, anti-toxic, semua rank, mic opsional).
- **Ticket Builder tanpa backend palsu** — membuat kode tiket lokal, lalu mengirim lewat aplikasi email (`mailto:`) atau menyalin tiket dan membuka DM Instagram.
- **Kontak resmi terpusat** — Instagram dan Email dengan tombol buka link, salin instan, dan toast notifikasi.
- **Tactile sound FX opsional** via Web Audio API (default mati).
- **Responsif** dari 375px hingga desktop, mendukung `prefers-reduced-motion`, dan aman terhadap SSR.

## Tech Stack

| Kebutuhan | Teknologi |
| --- | --- |
| Framework | Next.js 16 (App Router) + React 19 + TypeScript |
| Styling | Tailwind CSS v4 |
| Scroll & reveal animation | GSAP + ScrollTrigger |
| Micro-interaction & layout animation | Framer Motion |
| Background partikel | HTML5 Canvas |
| Ikon | `lucide-react` + SVG kustom |
| Tipografi | Chakra Petch, Plus Jakarta Sans, JetBrains Mono (`next/font`) |

## Menjalankan Secara Lokal

Prasyarat: Node.js 20+ dan npm.

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

### Scripts

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Menjalankan development server (webpack) |
| `npm run build` | Membuat production build |
| `npm start` | Menjalankan hasil production build |
| `npm run lint` | Menjalankan ESLint |
| `npx tsc --noEmit` | Pemeriksaan tipe TypeScript |

## Struktur Proyek

```text
src/
├─ app/
│  ├─ layout.tsx              # Font, metadata, dan shell HTML
│  ├─ page.tsx                # Entry point halaman
│  └─ globals.css             # Theme Tailwind, clip-path, grid, keyframes
├─ config/
│  └─ site.ts                 # Brand, kontak IG/Email, jam aktif, nav links
├─ data/
│  └─ games.ts                # Highlight games, universe games, quest, rules, FAQ
├─ lib/
│  └─ sound.ts                # Web Audio synth untuk SFX UI
├─ components/
│  ├─ AliGamerExperience.tsx  # Orkestrator state form, copy, toast, scroll
│  ├─ fx/                     # Preloader, canvas bg, cursor, tilt, magnetic, SVG art
│  └─ sections/               # Navbar, Hero, Marquee, Highlights, AllGames,
│                             # HowToJoin, ContactRequest, FaqFooter
```

## Kustomisasi

### 1. Kontak & identitas brand

Semua data utama ada di **`src/config/site.ts`**. Ganti placeholder berikut sebelum publikasi:

```ts
contact: {
  instagramHandle: "@aligamer.id",
  instagramUrl: "https://instagram.com/aligamer.id",
  email: "hello@aligamer.id",
  mailtoSubjectPrefix: "[OPEN MABAR ALI GAMER]",
},
```

Jam mabar, status lobby, region server, dan link navigasi juga diatur di file yang sama.

### 2. Game, langkah, aturan, dan FAQ

Konten seksi diatur di **`src/data/games.ts`**:

- `highlightGames` — 3 game sorotan beserta palet warna, mode favorit, dan playstyle.
- `universeGames` — roster game PC/Mobile/Crossplay untuk grid dan filter.
- `questSteps` — alur 4 langkah cara join.
- `lobbyRules` — etika komunitas.
- `faqItems` — isi accordion FAQ.
- `marqueeItems` — teks pada ticker.

### 3. Warna dan gaya visual

Token warna, font, serta utilitas seperti `.clip-chamfer`, `.bg-cyber-grid`, dan keyframes marquee/ECG berada di **`src/app/globals.css`**.

## Cara Kerja Request Mabar

Form bersifat **client-side**: saat dikirim, halaman membuat kode tiket acak (contoh `AG-4821`) dan menampilkan preview tiket. Belum ada pengiriman otomatis ke server; pengunjung memilih salah satu:

1. **Kirim via Aplikasi Email** — membuka `mailto:` dengan subjek dan isi tiket yang sudah diformat.
2. **Salin Tiket & Buka IG DM** — menyalin tiket ke clipboard dan membuka profil Instagram.

Dengan begitu tidak ada klaim pengiriman palsu dan tidak diperlukan backend/database.

## Deployment

Proyek ini adalah halaman statis yang dapat di-deploy ke Vercel, Netlify, atau hosting Next.js lainnya.

**Vercel:**

1. Import repository GitHub ke Vercel.
2. Framework preset terdeteksi otomatis sebagai Next.js.
3. Deploy — tidak ada environment variable yang dibutuhkan.

Atau via CLI:

```bash
npx vercel
```

## Catatan Aset

- Seluruh artwork (arena hero, key art MLBB/Valorant/DbD) dibuat sebagai SVG/CSS kustom di dalam repo, sehingga tidak ada gambar eksternal yang berisiko 404.
- Nama dan merek game adalah milik pemegang hak masing-masing. Situs ini merupakan halaman komunitas personal, bukan situs resmi atau afiliasi dari pihak game.

## Lisensi

Belum ditetapkan. Tambahkan file `LICENSE` bila repository akan dipublikasikan dengan lisensi tertentu.
