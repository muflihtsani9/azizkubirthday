/**
 * BUCIN — Cinematic Love Experience
 * Core Configuration System
 */

const CONFIG = {
  version: '2.0.0',
  debug: false,

  // ─── TIMING ───────────────────────────────────────────────────────
  timing: {
    preloaderMin: 2800,
    fadeIn: 1200,
    sectionTransition: 800,
    hoverDelay: 60,
    scrollThrottle: 16,
  },

  // ─── EASING ───────────────────────────────────────────────────────
  easing: {
    cinematic:   'power4.inOut',
    soft:        'power2.out',
    elastic:     'elastic.out(1, 0.4)',
    bounce:      'back.out(1.7)',
    silk:        'expo.out',
    brutal:      'power4.out',
    romantic:    'sine.inOut',
  },

  // ─── PARTICLES ────────────────────────────────────────────────────
  particles: {
    desktop: { count: 180, speed: 0.28, size: [0.8, 2.4] },
    tablet:  { count: 90,  speed: 0.22, size: [0.6, 1.8] },
    mobile:  { count: 45,  speed: 0.16, size: [0.5, 1.4] },
  },

  // ─── THREE.JS ─────────────────────────────────────────────────────
  three: {
    fov: 75,
    near: 0.1,
    far: 1000,
    cameraZ: 5,
    orbs: {
      desktop: 12,
      mobile: 6,
    },
    mouseInfluence: 0.035,
    scrollInfluence: 0.001,
  },

  // ─── BREAKPOINTS ──────────────────────────────────────────────────
  breakpoints: {
    mobile: 640,
    tablet: 1024,
    desktop: 1440,
  },

  // ─── PERFORMANCE ──────────────────────────────────────────────────
  performance: {
    fpsTarget: 60,
    fpsLow: 30,
    adaptiveQuality: true,
    maxDegradationLevel: 3,
  },

  // ─── QUOTES ───────────────────────────────────────────────────────
  loadingQuotes: [
    "Every universe has a center of gravity...",
    "Some people are written in the stars.",
    "Love is the only geometry that curves time.",
    "You are the frequency I was always searching for.",
    "Before you, I was just noise. After you, I became music.",
    "There are infinite parallel universes. In all of them — you.",
  ],

  // ─── LOVE STORY DATA ──────────────────────────────────────────────
  timeline: [
    {
      date: "This One For You",
      title: "🤍 Things I Love About You",
      quote: "Kamu itu orang yang selalu bisa buat aku bahagia, semua tingkahmu bisa buat aku tertawa lepas, aku suka apapun yang ada di kamu sayang. Aku bersyukur punya kamu.",
      icon: "🤍",
    },
    {
      date: "The Smile",
      title: "The Smile I Always Look For",
      quote: "Dari semua hal yang aku suka tentang kamu, senyumnya kamu mungkin yang paling gampang buat hari aku berubah. Sesimpel itu. Kadang aku bahkan ngga perlu alasan buat senyum balik, cukup liat kamu senyum aja.",
      icon: "😊",
    },
    {
      date: "The Care",
      title: "In The Little Things",
      quote: "Cara kamu perhatian ngga pernah terasa dipaksa. Kamu selalu ingat hal-hal kecil yang bahkan sering aku lupain tentang diri aku sendiri. Dan entah kenapa, itu selalu bikin aku merasa spesial.",
      icon: "🌿",
    },
    {
      date: "The Surprises",
      title: "You Never Make Love Feel Ordinary",
      quote: "Hal yang aku suka dari kamu adalah kamu selalu aja punya cara buat hari biasa jadi spesial. Entah tiba tiba ngasi kejutan kecil atau besar, semuanya selalu berhasil buat aku senyum lebih lama.",
      icon: "✨",
    },
    {
      date: "The Patience",
      title: "Your Calmness Feels Like Home",
      quote: "Terima kasih karena udah selalu sabar menghadapi aku, bahkan di saat aku lagi sulit dimengerti. Kamu ngga pernah buru-buru menyerah, dan itu adalah salah satu hal yang paling aku hargai dari kamu.",
      icon: "🕊️",
    },
    {
      date: "Loyal & Royal",
      title: "Safe With You",
      quote: "Aku suka gimana kamu selalu ada buat aku dengan tulus. Loyal dalam cara kamu bertahan, dan royal dalam cara kamu memberi. Kalau sama kamu, aku ngga pernah merasa sendirian lagi dalam menghadapi apa pun.",
      icon: "👑",
    },
  ],

  // ─── GALLERY CAPTIONS ─────────────────────────────────────────────
  //
  // CARA TAMBAH FOTO:
  //   1. Taruh file foto di folder:  assets/images/
  //   2. Isi field "img" dengan path-nya, contoh:
  //        img: 'assets/images/foto1.jpg'
  //   3. Kalau "img" dikosongkan (''), kartu tampil sebagai gradient placeholder
  //
  // Rasio foto ideal: 3:4 (portrait) — misal 600x800px atau 900x1200px
  //
  gallery: [
    { img: '', caption: "The way you look when you're not looking.", tag: "candid"   },
    { img: '', caption: "Late nights that turned into mornings.",     tag: "always"  },
    { img: '', caption: "Your laugh is genuinely a personality.",     tag: "chaos"   },
    { img: '', caption: "I memorized every version of you.",          tag: "favorite"},
    { img: '', caption: "Soft hours, golden light, you.",             tag: "ours"    },
    { img: '', caption: "The version of me that exists near you.",    tag: "best self"},
  ],
};

// Freeze to prevent accidental mutations
Object.freeze(CONFIG);
Object.freeze(CONFIG.timing);
Object.freeze(CONFIG.easing);
Object.freeze(CONFIG.particles);
Object.freeze(CONFIG.three);
Object.freeze(CONFIG.breakpoints);
Object.freeze(CONFIG.performance);

window.CONFIG = CONFIG;
