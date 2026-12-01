export const siteConfig = {
  brandName: "ALI GAMER",
  shortName: "AG//01",
  tagline: "Open Mabar Hub • All PC & Mobile Arenas",
  description:
    "Landing page open mabar komunitas bersama Ali Gamer. Menerima mabar segala jenis game PC maupun Mobile dengan fokus utama Mobile Legends, Valorant, dan Dead by Daylight.",
  status: {
    isOpen: true,
    badge: "OPEN MABAR • SLOT TERSEDIA",
    lobbyMode: "Komunitas Gratis • Fun & Push Rank",
    platforms: "PC & Mobile (Cross-Platform)",
    activeHours: "19:00 – 23:30 WIB (Senin–Jumat) • Fleksibel (Weekend)",
    serverRegion: "SEA / Indonesia (Low Latency)",
  },
  contact: {
    instagramHandle: "@aligamer.id",
    instagramUrl: "https://instagram.com/aligamer.id",
    email: "hello@aligamer.id",
    mailtoSubjectPrefix: "[OPEN MABAR ALI GAMER]",
  },
  navLinks: [
    { label: "Highlight", href: "#highlights" },
    { label: "Semua Game", href: "#all-games" },
    { label: "Cara Join", href: "#how-to-join" },
    { label: "Request Mabar", href: "#request-mabar" },
    { label: "FAQ", href: "#faq" },
  ],
} as const;
