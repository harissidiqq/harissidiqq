export type Lang = "id" | "en";
export type Localized<T = string> = Record<Lang, T>;

export const DEFAULT_LANG: Lang = "id";

// Untuk nilai yang sama di kedua bahasa (nama teknologi, nama perusahaan, dll.)
export const both = <T>(value: T): Localized<T> => ({ id: value, en: value });

const id = {
  nav: {
    home: "Beranda",
    about: "Tentang",
    skills: "Keahlian",
    experience: "Pengalaman",
    projects: "Proyek",
    education: "Pendidikan",
    contact: "Kontak",
    connect: "Let's connect",
    openMenu: "Buka menu",
    closeMenu: "Tutup menu",
    mainNav: "Navigasi utama",
    goHome: "ke beranda",
  },
  hero: {
    greeting: "Halo, Saya",
    viewProjects: "Lihat proyek",
    contactMe: "Hubungi saya",
    downloadCv: "Lihat CV",
  },
  about: {
    title: "Tentang saya",
    description: "Beberapa informasi tentang saya, latar belakang, dan minat saya di bidang teknologi.",
    location: "Lokasi",
    email: "Email",
  },
  skills: {
    title: "Keahlian",
    description: "Menggabungkan pengetahuan teknis dengan kemampuan pemecahan masalah secara praktis dan kolaborasi.",
  },
  experience: {
    title: "Pengalaman",
    description: [
      "Perjalanan saya di bidang teknologi dimulai dari pengalaman langsung di bidang pelayanan pelanggan dan operasional. Melalui berbagai pengalaman kerja, saya mengembangkan kedisiplinan, kemampuan beradaptasi, serta keterampilan dalam memecahkan masalah.",
      "Saat ini, saya terus mengembangkan minat dan kemampuan di bidang teknologi melalui studi Sistem Informasi, visualisasi data, desain UI/UX, dan pengembangan web.",
    ],
  },
  projects: {
    title: "Proyek",
    description: "Berikut beberapa proyek yang pernah saya kerjakan dan menjadi bagian dari proses belajar saya.",
    demo: "Lihat demo",
    source: "Kode sumber",
    stackLabel: "Teknologi yang dipakai",
    // baru:
    details: "Lihat detail",
    close: "Tutup",
    prev: "Gambar sebelumnya",
    next: "Gambar berikutnya",
    noImages: "Belum ada gambar untuk proyek ini.",
    imageOf: (current: number, total: number) => `Gambar ${current} dari ${total}`,
    showMore: "Lihat lebih banyak",
    showLess: "Lihat lebih sedikit",
  },
  education: {
    title: "Pendidikan",
    description: "Latar belakang pendidikan dan perjalanan akademik saya.",
  },
  contact: {
  eyebrow: "Punya proyek atau peluang untuk dibicarakan?",
  heading: "Mari Terhubung!",
  body: "Saya terbuka untuk berdiskusi, berkolaborasi, dan menjajaki berbagai peluang baru.",
  cta: "Hubungi saya",
  },
};

// `typeof id` memaksa struktur bahasa Inggris sama persis dengan Indonesia.
// Kalau ada kunci yang terlewat, VS Code langsung menandai merah.
const en: typeof id = {
  nav: {
    home: "Home",
    about: "About",
    skills: "Skills",
    experience: "Experience",
    projects: "Projects",
    education: "Education",
    contact: "Contact",
    connect: "Let's connect",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    mainNav: "Main navigation",
    goHome: "go to home",
  },
  hero: {
    greeting: "Hi, I'm",
    viewProjects: "View projects",
    contactMe: "Contact me",
    downloadCv: "View CV",
  },
  about: {
    title: "About me",
    description: "Some information about me, my background, and my interests in technology.",
    location: "Location",
    email: "Email",
  },
  skills: {
    title: "Skills",
    description: "Combining technical knowledge with practical problem-solving and collaboration.",
  },
  experience: {
    title: "Experience",
    description: [
      "My journey into technology started with hands-on experience in customer service and operations. Through different roles, I developed discipline, adaptability, and problem-solving skills.",
      "Now, I am pursuing my passion for technology through Information Systems, data visualization, UI/UX design, and web development.",
    ],
  },
  projects: {
  title: "Projects",
  description: "Here are some projects I've worked on and learned from.",
  demo: "View demo",
  source: "Source code",
  stackLabel: "Technologies used",
  // new:
  details: "View details",
  close: "Close",
  prev: "Previous image",
  next: "Next image",
  noImages: "No images for this project yet.",
  imageOf: (current: number, total: number) => `Image ${current} of ${total}`,
  showMore: "Show more",
  showLess: "Show less",
},
  education: {
    title: "Education",
    description: "My educational background and academic journey.",
  },
  contact: {
  eyebrow: "Have an idea worth exploring?",
  heading: "Let's create something",
  body: "I'm open to new opportunities, collaborations, and meaningful conversations. Feel free to reach out!",
  cta: "Get in touch",
  },
};

export const translations: Record<Lang, typeof id> = { id, en };