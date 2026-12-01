# Master Prompt — Ali Gamer Open Mabar Landing Page (One-Shot Build)

Gunakan prompt di bawah ini secara utuh (copy-paste dari blok `PROMPT START` hingga `PROMPT END`) ke AI coding agent untuk membangun website **Ali Gamer** sekali jalan hingga siap produksi.

---

```markdown
PROMPT START

Bertindaklah sebagai Senior Creative Frontend Engineer, UI/UX Motion Designer, dan Esports Web Architect. Bangunlah sebuah website landing page promosi open mabar yang lengkap, futuristik, modern, kaya animasi, dan siap produksi untuk brand personal gaming bernama **Ali Gamer** dari awal hingga tuntas dalam satu kali pengerjaan.

## 1. Tujuan & Konsep Brand
- **Nama Brand**: Ali Gamer
- **Konsep Utama**: Landing page komunitas **Open Mabar Bersama Ali Gamer** (gratis, fun mabar, push rank, & custom lobby) yang menerima mabar **segala jenis game PC maupun Mobile**.
- **3 Game Highlight Utama**:
  1. **Mobile Legends: Bang Bang (MLBB)** — Mobile • MOBA (Push Rank / Classic / Brawl / Custom, fleksibel Multi-Role).
  2. **Valorant** — PC • Tactical FPS (Competitive / Unrated / Swiftplay / Custom Lobby).
  3. **Dead by Daylight (DbD)** — PC & Crossplay • Asymmetrical Survival Horror (Survive With Friends / Custom Killer Lobby).
- **Kontak Wajib**: Mencantumkan akun **Instagram** dan **Email** secara jelas, interaktif (bisa klik langsung + tombol 1-click Copy dengan toast notifikasi), dan terpusat di satu file konfigurasi (`src/config/site.ts`) menggunakan placeholder yang mudah diganti:
  - Instagram: `@aligamer.id` (`https://instagram.com/aligamer.id`)
  - Email: `hello@aligamer.id`
- **Bahasa & Tone Copywriting**: Bahasa Indonesia yang modern, santai, ramah komunitas, tetapi tetap berkarakter esports profesional, dipadukan secara natural dengan istilah gaming berbahasa Inggris (contoh: *Open Lobby, Push Rank, Squad Up, Crossplay, No Toxic*).

## 2. Tech Stack & Arsitektur Kode
- **Framework**: Next.js (App Router) + TypeScript
- **Styling**: Tailwind CSS (dark OLED theme secara default)
- **Animasi**:
  - **GSAP + ScrollTrigger** untuk scroll-triggered *clip-path* reveal, staggered entrance, dan parallax depth.
  - **Framer Motion** untuk micro-interactions, transisi tab (`layoutId`), animasi modal/accordion (`AnimatePresence`), 3D tilt hover spring, dan magnetic buttons.
  - **HTML5 Canvas** untuk latar belakang partikel cyber/starfield yang bereaksi lembut terhadap pergerakan kursor.
- **Ikon**: `lucide-react` + ikon SVG brand Instagram kustom & ilustrasi SVG geometris HUD kustom (hindari ketergantungan ikon brand yang bisa deprecated di versi terbaru `lucide-react`).
- **Tipografi Google Fonts (`next/font/google`)**:
  - Display / Heading: `Chakra Petch` (bold, angular, sci-fi gaming)
  - Body / UI: `Plus Jakarta Sans` (bersih & nyaman dibaca)
  - Telemetry / Code / Ping / IDs: `JetBrains Mono`

## 3. Arah Desain Visual & Referensi Website Promosi Eksternal
Gabungkan elemen terbaik dari website promosi game & hardware kelas dunia:
1. **Riot Games / Valorant**: Layout blok asimetris kontras tinggi, sudut potongan diagonal (*chamfered clip-path corners*), aksen crimson tajam (`#FF4655`), garis koordinat HUD, dan tipografi display tegas.
2. **ASUS ROG / Razer Chroma**: Latar hitam pekat OLED (`#05050A` / `#0A0D16`), panel glassmorphism gelap (`backdrop-blur-xl`), corner HUD brackets (`┌ ┐ └ ┘`), aksen neon cyan (`#00F0FF`), kartu interaktif **3D Tilt + Holographic Sheen**, serta tombol CTA dengan animasi border cahaya.
3. **Mobile Legends Esports**: Nuansa enerjik Arcane Gold (`#FFB800`) dan Electric Cyan untuk sorotan MLBB.
4. **Dead by Daylight Official Site**: Atmosfer berkabut gelap, aksen blood crimson (`#DC2626`), garis gelombang detak jantung (*heartbeat/ECG telemetry*), dan nuansa industrial/glitch halus untuk sorotan DbD.
5. **Awwwards WebGL & Motion Promos**: Cyber boot preloader singkat (bisa di-skip, tidak memblokir reload berulang), custom targeting reticle cursor di desktop (`pointer: fine`), marquee ticker kinetik, serta opsi toggle **Tactile Cyber Sound FX** via Web Audio API (default mati/muted agar ramah pengguna).

## 4. Aset Visual (Zero Broken Links)
- Jangan pernah menggunakan URL gambar eksternal acak yang rawan 404 atau melanggar hak cipta.
- Buat komponen ilustrasi **Multi-Layered Animated Cyber SVG + CSS Shader Key Art** untuk Hero Arena dan masing-masing dari 3 game highlight (MLBB Arcane Blade & Hex Shield, Valorant Crimson Tactical Visor & Spike Reticle, Dead by Daylight Misty Generator & Bloodwave ECG) agar tampil tajam di semua resolusi, menyatu sempurna dengan palet OLED dark, dan bereaksi secara animatif saat di-hover/dipilih.

## 5. Struktur Lengkap Halaman (8 Seksi + Interaktivitas)

### A. Cyber Boot Preloader & Sticky Tactical HUD Navbar
- **Boot Preloader**: Sekuens terminal cepat (~1.3 detik) bertuliskan inisialisasi lobi (`INITIALIZING ALI GAMER PROTOCOL...`) dengan tombol **SKIP INTRO** dan penyimpanan `sessionStorage` agar tidak muncul berulang saat refresh di sesi yang sama.
- **Sticky Navbar**: Logo monogram cyber **ALI GAMER**, indikator status pulse hijau/cyan (`OPEN MABAR • PC & MOBILE`), link navigasi seksi (`Highlight`, `Semua Game`, `Cara Join`, `Kontak`), quick chips **IG** & **Email**, tombol **SFX Toggle** (Web Audio synth), CTA **"Ajukan Mabar"**, serta drawer menu animasi untuk mobile.

### B. Seksi 1 — Cinematic Hero Section (Above the Fold)
- **Kolom Kiri**:
  - Badge status live berkedip halus (`OPEN LOBBY • KOMUNITAS GRATIS • ALL PLATFORMS`).
  - Headline kinetik besar: *"OPEN MABAR BERSAMA ALI GAMER"* dengan sub-tag futuristik *"SQUAD UP. ALL PC & MOBILE ARENAS."*
  - Deskripsi singkat yang menekankan penerimaan mabar segala game PC & Mobile, dengan 3 game andalan saat ini: **Mobile Legends**, **Valorant**, dan **Dead by Daylight**.
  - **Dual CTA**: Tombol magnetik utama *"Request Mabar Sekarang"* (scroll ke form & fokus) + tombol sekunder *"Eksplorasi 3 Game Utama"*.
  - **Direct Contact Bar**: Pill interaktif untuk **Instagram (`@aligamer.id`)** dan **Email (`hello@aligamer.id`)** dengan ikon buka link dan tombol salin instan + toast notifikasi.
- **Kolom Kanan**:
  - Artwork futuristik **Cyber Command Arena** + **Live Mabar Telemetry Card** (menampilkan status host, platform aktif `PC & Mobile`, 3 highlight game aktif, jadwal main utama dalam WIB, dan mode lobby `Fun / Push Rank / Custom`).

### C. Seksi 2 — Infinite Kinetic Marquee Ticker
- Pita marquee miring (*angled cyber ribbon*) dua jalur bergerak berlawanan arah menampilkan: `MOBILE LEGENDS • VALORANT • DEAD BY DAYLIGHT • ALL PC & MOBILE GAMES • OPEN LOBBY • NO TOXIC • FUN & PUSH RANK`.

### D. Seksi 3 — The Big 3 Highlight Games (Interactive Spotlight & 3D Cards)
- Menampilkan **Mobile Legends: Bang Bang**, **Valorant**, dan **Dead by Daylight** sebagai sorotan utama dengan fitur **Adaptive Atmosphere**:
  - Memilih atau menyorot salah satu game akan mengubah radial glow latar seksi sesuai palet khas game tersebut (Arcane Gold/Cyan untuk MLBB, Tactical Crimson untuk Valorant, Blood Fog Red untuk Dead by Daylight).
  - Setiap kartu memiliki efek **3D Tilt mengikuti posisi kursor**, lapisan kilau holografis, artwork animasi kustom, badge platform (`MOBILE` / `PC` / `PC & CROSSPLAY`), mode mabar favorit, gaya main/role Ali Gamer, dan tombol langsung **"Ajukan Mabar [Nama Game]"** yang otomatis mengisi form request mabar dan mengarahkan pengguna ke seksi request.

### E. Seksi 4 — All-Platform Game Universe ("Terima Segala Game PC & Mobile")
- Menegaskan bahwa selain 3 game highlight, Ali Gamer terbuka untuk mabar **semua game PC dan Mobile**.
- Dilengkapi:
  - **Filter Tab Beranimasi** (`Framer Motion layoutId`): `Semua`, `PC Games`, `Mobile Games`, `Crossplay`.
  - **Live Search Input**: Pencarian instan berdasarkan judul atau genre.
  - **Roster Grid**: Kartu game lintas genre populer (contoh: CS2, Apex Legends, PUBG Mobile, Honor of Kings, Genshin Impact, Lethal Company, Dota 2, Minecraft, Repo/Co-op Party, Marvel Rivals, dll) lengkap dengan tag platform & genre.
  - **Kartu Khusus "Game Kamu Nggak Ada di Daftar?"**: Mengajak pengunjung langsung request game PC/Mobile apa pun untuk dimainkan bareng.

### F. Seksi 5 — How Open Mabar Works (4-Step Quest) & Etika Lobby
- **Alur 4 Langkah Bergaya Quest Progression** (GSAP ScrollTrigger stagger):
  1. `01 // PILIH GAME & CEK SLOT` — Pilih dari 3 game highlight atau game PC/Mobile favoritmu.
  2. `02 // BUAT TIKET & KIRIM KONTAK` — Isi form cepat lalu kirim lewat Email atau DM Instagram.
  3. `03 // TERIMA KODE LOBBY / ADD ID` — Tunggu konfirmasi jam main dan info room/party.
  4. `04 // GAS MABAR, NO TOXIC!` — Masuk lobby, jaga vibe positif, push rank atau seru-seruan bareng.
- **Panel Lobby Rules (Etika Mabar Ali Gamer)**:
  - Gratis & Terbuka untuk Komunitas
  - Zero Toxicity & Anti-Flame
  - Semua Rank & Pemula Welcome
  - Voice / Mic Opsional (Sesuai Kenyamanan)

### G. Seksi 6 — Interactive Open Mabar Hub & Official Contact Command Center
- Layout split dua kolom futuristik:
  - **Kiri (Official Channels)**:
    - Kartu **Instagram** (`@aligamer.id`) yang sangat menonjol dengan tombol *"Buka Instagram"* dan *"Salin Handle"*.
    - Kartu **Email** (`hello@aligamer.id`) dengan tombol *"Kirim Email"* (`mailto:`) dan *"Salin Email"*.
    - Kartu **Jadwal Rutin Mabar** (jam aktif malam WIB & akhir pekan fleksibel).
  - **Kanan (Interactive Mabar Ticket Builder — Jujur Tanpa Backend Palsu)**:
    - Form interaktif berisi: Pilihan Platform (`PC` / `Mobile` / `Crossplay`), Pilihan Game (quick-select chip untuk `Mobile Legends`, `Valorant`, `Dead by Daylight`, atau input bebas `Game Lainnya`), In-Game Nickname / ID, Mode Mabar (`Fun / Santai`, `Push Rank`, `Custom Room`), serta Catatan / Jadwal yang diinginkan.
    - Saat disubmit, tampilkan **Preview Tactical Mabar Ticket** bergaya sci-fi lengkap dengan ID tiket unik dan 2 tombol aksi nyata:
      1. **Kirim via Aplikasi Email** (membuka `mailto:` dengan subjek & isi tiket yang sudah terformat rapi).
      2. **Salin Tiket & Buka DM Instagram** (menyalin teks tiket ke clipboard dan membuka profil Instagram dalam satu alur nyaman).

### H. Seksi 7 — Tactical FAQ Accordion & Seksi 8 — Telemetry Footer
- **FAQ Accordion** (`AnimatePresence` smooth expand/collapse) menjawab pertanyaan umum (apakah mabar gratis, boleh ajak game di luar 3 highlight, syarat rank, cara kontak tercepat, penggunaan mic/Discord).
- **Footer System Diagnostics**: Logo monogram Ali Gamer, tautan cepat ke setiap seksi, link & alamat **Instagram** serta **Email** yang jelas, dan bar telemetri teknis futuristik (`ALI GAMER COMMAND HUB // ALL PC & MOBILE ARENAS`).

## 6. Kualitas Teknis, Aksesibilitas & Verifikasi
- Pastikan seluruh komponen interaktif (`GSAP`, `Canvas`, `window`, `sessionStorage`, `navigator.clipboard`) aman terhadap SSR Next.js (`'use client'` dan guard `typeof window !== 'undefined'`).
- Gunakan `gsap.context()` di dalam `useEffect` dengan cleanup `ctx.revert()` agar tidak bocor di React Strict Mode.
- Hormati `prefers-reduced-motion`: nonaktifkan animasi berat/cursor parallax/preloader jika pengguna mengaktifkan pengurangan gerak.
- Pastikan responsivitas sempurna dari `375px` (mobile) hingga `1440px+` (desktop) tanpa horizontal overflow.
- Setelah selesai menulis seluruh kode, jalankan verifikasi `npx tsc --noEmit`, `npm run lint`, dan `npm run build` hingga lolos 100% tanpa error, lalu periksa halaman secara visual di desktop & mobile.

PROMPT END
```
