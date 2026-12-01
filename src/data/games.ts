export type HighlightGameId = "mlbb" | "valorant" | "dbd";

export interface HighlightGame {
  id: HighlightGameId;
  code: string;
  name: string;
  shortName: string;
  platform: "Mobile" | "PC" | "PC & Crossplay";
  genre: string;
  tagline: string;
  description: string;
  favoriteModes: string[];
  playstyle: string;
  vibe: string;
  accentHex: string;
  secondaryHex: string;
  glowRgba: string;
  badgeText: string;
  telemetryStat: {
    label: string;
    value: string;
  };
}

export interface UniverseGame {
  id: string;
  name: string;
  platform: "PC" | "Mobile" | "Crossplay";
  genre: string;
  vibe: string;
}

export interface QuestStep {
  step: string;
  code: string;
  title: string;
  description: string;
}

export interface LobbyRule {
  title: string;
  detail: string;
  tag: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const highlightGames: HighlightGame[] = [
  {
    id: "mlbb",
    code: "UNIT // 01",
    name: "Mobile Legends: Bang Bang",
    shortName: "Mobile Legends",
    platform: "Mobile",
    genre: "5v5 MOBA Arena",
    tagline: "Push Rank Santai hingga Party 5-Man Solid",
    description:
      "Main bareng di Land of Dawn tanpa drama toxic. Cocok untuk push rank, classic seru-seruan, atau test combo hero baru bareng squad komunitas.",
    favoriteModes: ["Ranked Party", "Classic", "Brawl", "Custom Lobby"],
    playstyle: "Fleksibel Multi-Role (Siap isi Roam, Mid, atau Gold/Exp)",
    vibe: "Komunikatif, objective-oriented, tetap fun walau lose streak",
    accentHex: "#FFB800",
    secondaryHex: "#00F0FF",
    glowRgba: "rgba(255, 184, 0, 0.24)",
    badgeText: "MAIN MOBILE ARENA",
    telemetryStat: {
      label: "SQUAD CAPACITY",
      value: "DUO / TRIO / 5-MAN",
    },
  },
  {
    id: "valorant",
    code: "UNIT // 02",
    name: "Valorant",
    shortName: "Valorant",
    platform: "PC",
    genre: "5v5 Tactical FPS",
    tagline: "Sharp Aim, Clean Comms, Tactical Synergy",
    description:
      "Butuh teman mabar buat isi 5-stack biar nggak ketemu random troll? Gas bareng Ali Gamer untuk Swiftplay santai, Unrated, sampai Competitive.",
    favoriteModes: ["Competitive", "Unrated", "Swiftplay", "Custom 5v5"],
    playstyle: "Tactical Teamplay • Callout Jelas • Adaptif Kebutuhan Tim",
    vibe: "High-focus tactical tapi santai, zero flame ke sesama tim",
    accentHex: "#FF4655",
    secondaryHex: "#00F0FF",
    glowRgba: "rgba(255, 70, 85, 0.26)",
    badgeText: "MAIN PC TACTICAL",
    telemetryStat: {
      label: "SERVER REGION",
      value: "SINGAPORE / TOKYO",
    },
  },
  {
    id: "dbd",
    code: "UNIT // 03",
    name: "Dead by Daylight",
    shortName: "Dead by Daylight",
    platform: "PC & Crossplay",
    genre: "Asymmetrical Survival Horror",
    tagline: "Survive With Friends & Custom Killer Chaos",
    description:
      "Mabar Survivor (SWF) biar gen rush lancar dan save hook terkoordinasi, atau ramaikan Custom Match dengan Killer & Survivor penuh plot twist menegangkan.",
    favoriteModes: ["Survive With Friends (SWF)", "Custom Match", "Event Mode"],
    playstyle: "Altruistic Survivor / Gen Focus / Fun Custom Killer",
    vibe: "Seru, penuh jumpscare & tawa, cocok buat mabar malam hari",
    accentHex: "#DC2626",
    secondaryHex: "#F59E0B",
    glowRgba: "rgba(220, 38, 38, 0.28)",
    badgeText: "HORROR CO-OP",
    telemetryStat: {
      label: "PARTY SYNC",
      value: "UP TO 4 SURVIVORS / 5 CUSTOM",
    },
  },
];

export const universeGames: UniverseGame[] = [
  {
    id: "cs2",
    name: "Counter-Strike 2",
    platform: "PC",
    genre: "Tactical FPS",
    vibe: "Premier / Wingman / Casual",
  },
  {
    id: "apex",
    name: "Apex Legends",
    platform: "Crossplay",
    genre: "Battle Royale",
    vibe: "Trios / Duos / Mixtape",
  },
  {
    id: "pubgm",
    name: "PUBG Mobile",
    platform: "Mobile",
    genre: "Battle Royale",
    vibe: "Classic Squad / TDM",
  },
  {
    id: "hok",
    name: "Honor of Kings",
    platform: "Mobile",
    genre: "5v5 MOBA",
    vibe: "Ranked / Normal Party",
  },
  {
    id: "dota2",
    name: "Dota 2",
    platform: "PC",
    genre: "MOBA Strategy",
    vibe: "Turbo / Unranked / Party",
  },
  {
    id: "lethal",
    name: "Lethal Company / R.E.P.O.",
    platform: "PC",
    genre: "Co-op Horror",
    vibe: "Chaos Comedy Squad",
  },
  {
    id: "genshin",
    name: "Genshin Impact / Wuthering Waves",
    platform: "Crossplay",
    genre: "Action RPG",
    vibe: "Co-op Boss & Domain",
  },
  {
    id: "marvel-rivals",
    name: "Marvel Rivals",
    platform: "PC",
    genre: "Hero Shooter",
    vibe: "Quick Match / Comp",
  },
  {
    id: "minecraft",
    name: "Minecraft",
    platform: "Crossplay",
    genre: "Sandbox Survival",
    vibe: "SMP / Mini-Games",
  },
  {
    id: "efootball",
    name: "eFootball / FC Mobile",
    platform: "Mobile",
    genre: "Sports",
    vibe: "Friendly 1v1 / Co-op",
  },
  {
    id: "phasmophobia",
    name: "Phasmophobia",
    platform: "PC",
    genre: "Co-op Horror",
    vibe: "Ghost Hunting Squad",
  },
  {
    id: "delta-force",
    name: "Delta Force / CODM",
    platform: "Mobile",
    genre: "FPS / Extraction",
    vibe: "Squad Operations",
  },
];

export const marqueeItems = [
  "MOBILE LEGENDS: BANG BANG",
  "VALORANT",
  "DEAD BY DAYLIGHT",
  "ALL PC & MOBILE GAMES WELCOME",
  "OPEN MABAR KOMUNITAS",
  "NO TOXIC • FUN & PUSH RANK",
  "CROSSPLAY READY",
  "SQUAD UP WITH ALI GAMER",
];

export const questSteps: QuestStep[] = [
  {
    step: "01",
    code: "SELECT ARENA",
    title: "Pilih Game & Mode",
    description:
      "Tentukan mau mabar di 3 game utama (MLBB, Valorant, DbD) atau ajukan game PC/Mobile lain yang sedang kamu mainkan.",
  },
  {
    step: "02",
    code: "GENERATE TICKET",
    title: "Isi Request / Kontak Langsung",
    description:
      "Gunakan Ticket Builder di bawah atau langsung DM Instagram / kirim Email dengan nickname dan jam main yang kamu mau.",
  },
  {
    step: "03",
    code: "LOBBY SYNC",
    title: "Terima Info Room & Add ID",
    description:
      "Ali Gamer akan membalas konfirmasi slot, ID in-game, atau kode custom lobby serta koordinasi voice jika diperlukan.",
  },
  {
    step: "04",
    code: "DEPLOY & GG",
    title: "Gas Mabar Bareng!",
    description:
      "Masuk lobby, main kompak tanpa toxic, nikmati pertandingan seru baik untuk push rank maupun santai cari hiburan.",
  },
];

export const lobbyRules: LobbyRule[] = [
  {
    tag: "FREE ACCESS",
    title: "100% Open Komunitas",
    detail: "Mabar santai dan terbuka tanpa biaya pendaftaran; fokus utama membangun circle mabar yang asik.",
  },
  {
    tag: "ZERO TOXIC",
    title: "Anti-Toxic & Respect",
    detail: "Kalah atau menang adalah bagian dari game. Kritik boleh membangun, tapi dilarang keras menghina atau rage berlebihan.",
  },
  {
    tag: "ALL RANKS",
    title: "Pemula & Veteran Welcome",
    detail: "Tidak ada batasan rank kaku. Selama niat main bareng dan sportif, semua tier sangat dipersilakan gabung.",
  },
  {
    tag: "FLEX COMMS",
    title: "Mic Opsional & Nyaman",
    detail: "Bisa pakai in-game voice, Discord, atau cukup ping/chat in-game jika sedang tidak bisa on-mic.",
  },
];

export const faqItems: FaqItem[] = [
  {
    id: "gratis",
    question: "Apakah open mabar bersama Ali Gamer berbayar?",
    answer:
      "Tidak, open mabar ini bersifat komunitas dan gratis. Kamu cukup menghubungi lewat Instagram atau Email (atau buat tiket cepat di form bawah) untuk janjian jadwal main bareng.",
  },
  {
    id: "game-lain",
    question: "Kalau aku mau ajak mabar game selain Mobile Legends, Valorant, atau Dead by Daylight, apakah bisa?",
    answer:
      "Bisa banget! Tiga game tersebut adalah yang paling sering dimainkan saat ini, tetapi Ali Gamer terbuka menerima ajakan mabar segala jenis game PC maupun Mobile lainnya — mulai dari FPS, MOBA, co-op horror, hingga game santai.",
  },
  {
    id: "rank-skill",
    question: "Apakah harus jago atau rank tinggi dulu baru boleh ikut mabar?",
    answer:
      "Sama sekali tidak harus. Pemula maupun pemain berpengalaman sama-sama welcome. Yang penting sportif, komunikatif, dan tidak toxic di dalam lobby.",
  },
  {
    id: "jadwal",
    question: "Biasanya jadwal open mabar Ali Gamer jam berapa?",
    answer:
      "Jam aktif paling sering adalah malam hari pukul 19:00 – 23:30 WIB di hari kerja, serta lebih fleksibel di akhir pekan. Kamu tetap bisa kirim request jadwal lebih dulu via Email atau DM Instagram.",
  },
  {
    id: "respon-cepat",
    question: "Lebih cepat menghubungi lewat Instagram atau Email?",
    answer:
      "Untuk respon obrolan santai dan janjian mabar cepat, DM Instagram sangat disarankan. Untuk ajakan kolaborasi, jadwal terstruktur, atau request game ukuran besar, Email juga dipantau rutin.",
  },
];
