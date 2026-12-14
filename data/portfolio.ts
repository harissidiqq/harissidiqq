// Semua konten portofolio ada di file ini. Ganti dengan data Anda sendiri.

import { both, type Localized } from "./translations";
export type ProjectCategory = "academic" | "uiux" | "web" | "data" | "competition" | "other";


export const profile = {
  name: "Haris",
  location: "Bandung, Indonesia",
  email: "harissidiqpermana@gmail.com",
  tagline: {
  id: "Saya mengubah tantangan teknis menjadi solusi digital yang bermanfaat dan memberikan dampak nyata.",
  en: "I turn technical challenges into meaningful digital solutions.",
},

  // Ganti dengan foto Anda: taruh di folder public/ lalu ubah path ini, misalnya "/profile.jpg"
  photo: "/Haris Sidiq.jpg",
  about: {
    id: [
      "Saya merupakan mahasiswa semester akhir S1 Sistem Informasi dengan latar belakang Teknik Komputer dan Jaringan. Saya memiliki ketertarikan pada berbagai bidang teknologi informasi, khususnya IT Support, Web Development, Data Analytics, dan UI/UX Design.",
      "Saya memiliki pemahaman dasar mengenai instalasi dan troubleshooting komputer, konfigurasi jaringan, pengembangan website, serta pengolahan dan visualisasi data.",
      "Dengan kemauan belajar yang tinggi, ketelitian, dan pengalaman di bidang pelayanan, saya senang mempelajari teknologi baru, mengembangkan keterampilan, dan mendapatkan pengalaman langsung di bidang teknologi informasi."
    ],
    en: [
      "I am a final-year Information Systems student with a background in Computer and Network Engineering. I have an interest in various areas of technology, particularly IT Support, Web Development, Data Analytics, and UI/UX Design.",
      "I have a basic understanding of computer installation and troubleshooting, network configuration, web development, and data processing and visualization.",
      "With a strong willingness to learn, attention to detail, and experience in service-oriented roles, I enjoy exploring new technologies, developing my skills, and gaining hands-on experience in the IT field."
    ],
  },

  socials: {
    linkedin: "https://linkedin.com/in/harissidiqq",
  },
  cv: "https://drive.google.com/file/d/1o-JRPuKiKEothhCLoMCVQ2e0j5gqsq0W/view?usp=sharing",
};

// href berupa #id: menu berfungsi sebagai shortcut ke bagian di halaman yang sama
export const navItems = [
  { key: "home", href: "#home" },
  { key: "about", href: "#about" },
  { key: "skills", href: "#skills" },
  { key: "experience", href: "#experience" },
  { key: "projects", href: "#projects" },
  { key: "education", href: "#education" },
  { key: "contact", href: "#contact" },
] as const;

export type SkillGroup = {
  title: Localized;
  items: Localized<string[]>;
};

export const skillGroups: SkillGroup[] = [
  {
    title: {
      id: "Keterampilan Teknis",
      en: "Technical Skills",
    },
    items: {
      id: [
        "Microsoft Office",
        "Instalasi dan Konfigurasi Windows",
        "Instalasi dan Konfigurasi Perangkat Lunak",
        "Troubleshooting Komputer",
        "Konfigurasi Jaringan Komputer",
      ],
      en: [
        "Microsoft Office",
        "Windows Installation and Configuration",
        "Software Installation and Configuration",
        "Computer Troubleshooting",
        "Computer Network Configuration",
      ],
    },
  },
  {
    title: {
      id: "Keterampilan Nonteknis",
      en: "Soft Skills",
    },
    items: {
      id: [
        "Kemauan untuk Belajar Hal Baru",
        "Kerja Sama Tim",
        "Kemampuan Beradaptasi",
      ],
      en: [
        "Willingness to Learn",
        "Teamwork",
        "Adaptability",
      ],
    },
  },
];

export type Experience = {
  role: Localized;
  company: string;
  period: Localized;
  location: string;
  points: Localized<string[]>;
};

export const experiences: Experience[] = [
  {
    role: {
      id: "Petugas Kebersihan",
      en: "Cleaning Staff"
    },
    company: "RSUD Cibabat Kota Cimahi",
    period: {
      id: "Juni 2023 – Sekarang",
      en: "June 2023 – Present",
    },
    location: "Cimahi, Jawa Barat",
    points: {
      id: [
        "Menjaga kebersihan dan higienitas area rumah sakit, termasuk ruang pasien, koridor, dan fasilitas umum.",
        "Membersihkan serta mendisinfeksi tempat tidur dan peralatan kesehatan sesuai prosedur yang berlaku.",
        "Mengelola pembuangan sampah dan memastikan perlengkapan kebersihan tersedia serta terawat.",
        "Membantu kebutuhan dasar pasien dan mematuhi standar kesehatan, keselamatan, serta sanitasi kerja.",
      ],
      en: [
        "Maintained cleanliness and hygiene throughout the hospital, including patient rooms, corridors, and public areas.",
        "Cleaned and disinfected patient beds and healthcare equipment in accordance with established procedures.",
        "Managed waste disposal and ensured cleaning supplies were properly maintained and available.",
        "Assisted with patients' basic needs while complying with workplace health, safety, and sanitation standards.",
      ],
    },
  },
  {
    role: {
      id: "Kurir (Staff Pengiriman)",
      en: "Delivery Driver (Delivery Staff)"
    },
    company: "PT. Tri Adi Bersama",
    period: {
      id: "April 2021 – April 2022",
      en: "April 2021 – April 2022",
    },
    location: "Bandung, Jawa Barat",
    points: {
      id: [
        "Mengantarkan paket kepada pelanggan sesuai standar SLA (Service Level Agreement).",
        "Menjemput, memproses, dan memastikan paket ditangani dengan aman selama proses distribusi.",
        "Mengatur rute pengiriman secara efisien untuk mengoptimalkan waktu dan penggunaan bahan bakar.",
        "Berkomunikasi dengan pelanggan serta melakukan pencatatan dan pelaporan melalui sistem operasional.",
      ],
      en: [
        "Delivered packages to customers in accordance with Service Level Agreement (SLA) standards.",
        "Collected, processed, and handled packages safely throughout the distribution process.",
        "Planned efficient delivery routes to optimize time and fuel consumption.",
        "Communicated with customers and recorded delivery activities using operational systems.",
      ],
    },
  },
  {
    role: {
      id: "Staff Pelayanan Parkir",
      en: "Parking Service Staff"
    },
    company: "PT. Securindo Packatama Indonesia",
    period: {
      id: "Mei 2018 – Januari 2021",
      en: "May 2018 – January 2021",
    },
    location: "23 Paskal Shopping Center, Bandung",
    points: {
      id: [
        "Memantau keamanan dan ketertiban kendaraan di area parkir.",
        "Membantu pelanggan memarkir kendaraan serta mengatur arus kendaraan masuk dan keluar.",
        "Memberikan pelayanan yang ramah dan membantu pelanggan terkait tiket serta informasi parkir.",
        "Menjaga kebersihan, kerapian, dan keamanan lingkungan parkir.",
      ],
      en: [
        "Monitored vehicle safety and maintained order throughout the parking area.",
        "Assisted customers with parking and managed the flow of incoming and outgoing vehicles.",
        "Provided friendly customer service and assisted with parking tickets and related information.",
        "Maintained the cleanliness, organization, and security of the parking environment.",
      ],
    },
  },
];

export const projectCategories: { key: ProjectCategory; label: Localized }[] = [
  { key: "academic",    label: { id: "Proyek Akademik", en: "Academic Projects" } },
  { key: "uiux",        label: { id: "UI/UX",           en: "UI/UX" } },
  { key: "web",         label: { id: "Web",             en: "Web" } },
  { key: "data",        label: { id: "Data",            en: "Data Analytics" } },
  { key: "competition", label: { id: "Kompetisi",       en: "Competitions" } },
  { key: "other",       label: { id: "Lainnya",         en: "Others" } },
];

export const allProjectsLabel: Localized = {
  id: "Semua Proyek",
  en: "All Projects",
};

export type Project = {
  title: string;
  categories: ProjectCategory[]; // satu proyek boleh punya lebih dari satu kategori
  summary: Localized;
  description: Localized;
  stack: string[];
  images: string[];
  figma?: string;
  github?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    title: "Chattie - Holistic Mental Health Platform",
    categories: ["uiux", "competition"],
    summary: {
      id: "Platform kesehatan mental terpadu yang menyediakan dukungan emosional tanpa menghakimi, sarana refleksi diri, dan panduan yang mudah diakses.",
      en: "A holistic mental health platform offering judgment-free emotional support, reflection tools, and accessible guidance.",
    },
    description: {
      id: "Chattie merupakan platform dukungan kesehatan mental yang dirancang untuk menyediakan ruang aman bagi pengguna dalam mengekspresikan perasaan dan menjaga kesejahteraan emosional. Aplikasi ini memiliki fitur obrolan anonim, jurnal harian, pemantauan suasana hati, pemesanan sesi dengan psikolog, dan video edukasi agar dukungan kesehatan mental lebih mudah diakses. Proyek ini berhasil menjadi finalis Hackfest UI/UX Design 2026.",
      en: "Chattie is a mental health support platform designed to provide a safe and judgment-free space for users to express their feelings and improve their emotional well-being. It features anonymous chat, daily journaling, mood tracking, psychologist booking, and educational videos to make mental health support more accessible. The project was selected as a finalist in Hackfest UI/UX Design 2026.",
    },
    stack: ["UI/UX Design", "Figma", "Prototyping", "User Research", "Wireframing", "Usability Testing"],
    images: [
      "/Backburner/Photo-1.jpg",
      "/Backburner/Certificate.jpg"
    ],
    figma: "https://www.figma.com/proto/2mVga6HeTElFawC4GqAopz/Backburner-Team?node-id=75-383&p=f&t=bEXOKs8Q4hY8rKUG-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=301%3A1687",
  },
     {
  title: "Kosyariah - UI/UX Design & Prototyping",
  categories: ["academic", "uiux"],

  summary: {
    id: "Merancang UI/UX dan prototype aplikasi Kosyariah sebagai platform pencarian dan pemesanan hunian berbasis syariah.",
    en: "Designed the UI/UX and prototype of Kosyariah, a digital platform for finding and booking Sharia-compliant accommodation.",
  },

  description: {
    id: `Mengembangkan konsep desain UI/UX aplikasi Kosyariah bersama tim, sebuah platform digital untuk mempermudah pencarian dan pemesanan hunian berbasis syariah. Aplikasi ini dirancang untuk memberikan pengalaman pencarian kos yang lebih praktis, aman, dan sesuai dengan kebutuhan pengguna.

    Proyek ini mencakup perancangan antarmuka pengguna (UI), pengalaman pengguna (UX), serta pembuatan prototype menggunakan Figma. Fitur utama yang dirancang meliputi pencarian kos berdasarkan lokasi melalui peta, pemesanan harian maupun bulanan, pemisahan hunian berdasarkan gender, check-in dan check-out menggunakan barcode, serta akses kunci digital.`,

    en: `Collaborated with a team to design Kosyariah, a digital platform concept that simplifies the process of finding and booking Sharia-compliant accommodation. The application aims to provide a more practical, secure, and user-friendly accommodation search experience.

    The project involved User Interface (UI) design, User Experience (UX) design, and interactive prototyping using Figma. Key features include map-based accommodation search, daily and monthly booking, gender-based accommodation selection, barcode-based check-in and check-out, and digital door access.`,
  },

  stack: [
    "UI/UX Design",
    "User Interface Design",
    "User Experience Design",
    "Mobile App Design",
    "Prototyping",
    "Figma",
  ],
    images: ["/kosyariah/kosyariah.jpg"],
    figma: "https://www.figma.com/proto/QQcyXTR9TGpMdDAruIQX2w/Desain-Kosyariah?node-id=96-806&t=RVvecCc17EQH7RY2-1",
  },
    {
    title: "Trekara - Website" ,
    categories: ["academic", "web"],
    summary: {
      id: "Merancang dan mengembangkan sistem penyewaan peralatan camping berbasis web untuk mengelola pemesanan, transaksi, dan inventaris.",
      en: "Designed and developed a web-based camping equipment rental system to manage bookings, transactions, and inventory.",
    },
    description: {
    id: `Mengembangkan Trekara bersama tim, sebuah sistem informasi berbasis web yang dirancang untuk mempermudah proses penyewaan peralatan camping. Sistem ini bertujuan mengatasi permasalahan pengelolaan penyewaan secara manual, seperti kesalahan pencatatan, kesulitan memantau ketersediaan barang, dan pengelolaan transaksi.

    Proyek ini mencakup analisis kebutuhan sistem, perancangan UI/UX, pemodelan sistem menggunakan Use Case Diagram, Activity Diagram, dan Entity Relationship Diagram (ERD), serta pengujian fungsionalitas aplikasi.

    Fitur utama meliputi registrasi dan login pengguna, katalog peralatan camping, keranjang penyewaan, checkout, pembayaran, riwayat transaksi, serta dashboard admin untuk mengelola data peralatan, pengguna, dan transaksi penyewaan.`,

    en: `Collaborated with a team to develop Trekara, a web-based information system designed to streamline camping equipment rental operations. The system addresses challenges associated with manual rental management, including recording errors, inventory tracking difficulties, and transaction management.

    The project covered system requirements analysis, UI/UX design, system modeling using Use Case Diagrams, Activity Diagrams, and Entity Relationship Diagrams (ERD), as well as functional testing.

    Key features include user registration and login, camping equipment catalog, rental cart, checkout, payment management, transaction history, and an admin dashboard for managing equipment, users, and rental transactions.`,
    },
    stack: ["System Analysis",
    "UI/UX Design",
    "Use Case Diagram",
    "Activity Diagram",
    "Entity Relationship Diagram",
    "Functional Testing",
    "Unit Testing",
    ],
    images: ["/Trekara/Trekara Homepage.png", 
      "/Trekara/login.png",
      "/Trekara/Admin Dashboard.png",
      "/Trekara/Product Trekara.png",
    ],
    demo: "https://canva.link/gy9b4kdngusd2p9",
  },
  {
    title: "Lapor Semar - Black Box Testing",
    categories: ["academic", "web"],
    summary: {
      id: "Pengujian fungsional aplikasi web Lapor Semar – Solusi AWP dengan menggunakan metode Black Box Testing.",
      en: "Functional testing of the Lapor Semar – Solusi AWP web application using the Black Box Testing method.",
    },
    description: {
      id: "Melakukan pengujian Black Box Testing pada aplikasi web Lapor Semar – Solusi AWP (Agustina Wilujeng Pramestuti) untuk mengevaluasi kebutuhan fungsional sistem. Proyek ini mencakup penyusunan test case, validasi fitur aplikasi dengan membandingkan hasil yang diharapkan dan hasil aktual, serta mendokumentasikan proses dan hasil pengujian dalam presentasi PowerPoint.",
      en: "Conducted black box testing on the Lapor Semar – Solusi AWP (Agustina Wilujeng Pramestuti) web application to evaluate its functional requirements. The project involved developing test cases, validating application features by comparing expected and actual results, and documenting the testing process and outcomes in a PowerPoint presentation.",
    },
    stack: ["Black Box Testing", "Functional Testing", "Test Case Design", "Software Quality Assurance",
    "Canva"],
    images: ["/lapor semar/Presentasi Software Quality & Quality Assurance - Haris Sidiq Permana (2116231008).jpg", 
      "/lapor semar/Tujuan, Sasaran, Fitur.jpg",
      "/lapor semar/Bug Detect.jpg"
    ],
    demo: "https://canva.link/gy9b4kdngusd2p9",
  },
  {
    title: "Tjikuray - Business Model Canvas",
    categories: ["academic", "other"],
    summary: {
      id: "Mengembangkan konsep bisnis digital untuk platform penyewaan peralatan camping menggunakan kerangka Business Model Canvas.",
      en: "Developed a digital business concept for a camping equipment rental platform using the Business Model Canvas framework.",
    },

    description: {
    id: `Mengembangkan konsep bisnis Tjikuray, sebuah platform marketplace digital yang menghubungkan penggemar kegiatan outdoor dengan pemilik peralatan camping melalui layanan penyewaan. Konsep ini bertujuan memberikan alternatif yang lebih praktis dan terjangkau bagi masyarakat yang ingin melakukan kegiatan camping tanpa harus membeli perlengkapan sendiri.

    Proyek ini mencakup identifikasi peluang bisnis, perancangan konsep platform, penentuan fitur utama, serta penyusunan model bisnis menggunakan kerangka Business Model Canvas (BMC). Fitur yang dirancang meliputi pencarian dan filter peralatan, booking penyewaan, pencarian rental terdekat, pembayaran digital, wishlist, verifikasi identitas, serta ulasan dan rating pengguna.

    Business Model Canvas digunakan untuk mengidentifikasi sembilan elemen bisnis, mulai dari customer segments, value propositions, channels, customer relationships, revenue streams, key resources, key activities, key partnerships, hingga cost structure`,

    en: `Developed Tjikuray, a digital marketplace concept designed to connect outdoor enthusiasts with camping equipment owners through a rental platform. The concept aims to provide a more practical and affordable alternative for people who want to enjoy camping without purchasing their own equipment.

    The project involved identifying business opportunities, designing the platform concept, defining key features, and developing a business model using the Business Model Canvas (BMC) framework. Key features include equipment search and filtering, rental booking, nearby rental discovery, digital payments, wishlist, identity verification, and user reviews and ratings.
    
    The Business Model Canvas was used to define nine key business components, including customer segments, value propositions, channels, customer relationships, revenue streams, key resources, key activities, key partnerships, and cost structure`,
  },

  stack: [
    "Business Model Canvas",
    "Business Analysis",
    "Value Proposition",
    "Business Concept Development",
    "Canva",
  ],
    images: ["/Tjikuray/cover 1.jpg",
      "/Tjikuray/BMC.jpg",
  ],
    demo: "https://canva.link/5atugmk0b9l5di4",
  },
    {
  title: "23 Paskal Shopping Center - Best Parking Performance",
  categories: ["other"],
  summary: {
    id: "Penghargaan atas kinerja terbaik sebagai petugas parkir di 23 Paskal Shopping Center untuk periode Januari–Maret 2019.",
    en: "Recognized for outstanding performance as a parking attendant at 23 Paskal Shopping Center for the January–March 2019 period.",
  },

  description: {
    id: `Diberikan sebagai bentuk apresiasi atas kinerja, kedisiplinan, dan tanggung jawab selama bekerja sebagai petugas parkir.`,
    en: `Awarded in recognition of performance, discipline, and responsibility while working as a parking attendant.`,
  },

  stack: [
    "Service Excellence",
    "Communication",
    "Teamwork",
    "Discipline",
    "Responsibility",
  ],
    images: ["/Sertifikat/23 Paskal Shopping Center - Best Performance.jpg"],
  },
  {
  title: "Praktik Kerja Industri (Industrial Internship)",
  categories: ["academic", "other"],
  summary: {
    id: "Pengalaman praktik kerja di bidang instalasi, konfigurasi, dan pemeliharaan sistem CCTV serta jaringan komputer.",
    en: "Hands-on internship experience in CCTV installation, configuration, maintenance, and basic computer networking.",
  },

  description: {
    id: `Melaksanakan Praktik Kerja Industri di bidang instalasi dan pemeliharaan sistem keamanan, khususnya CCTV. Terlibat dalam pemasangan dan konfigurasi CCTV analog maupun IP, penarikan kabel coaxial dan LAN, pengaturan DVR/NVR, serta penanganan kendala pada kamera dan koneksi jaringan.`,
    en: `Completed an industrial internship in security system installation and maintenance, particularly CCTV systems. Involved in installing and configuring analog and IP cameras, setting up coaxial and LAN cabling, configuring DVR/NVR devices, and troubleshooting camera and network connectivity issues.`,
  },

  stack: [
    "CCTV Installation",
    "DVR / NVR",
    "LAN / UTP Cable",
    "Network Troubleshooting",
  ],
    images: ["/Sertifikat/PKL-1.jpg",
      "/Sertifikat/PKL-2.jpg",
    ],
  },
  {
    title: "MikroTik Network Associate (MTCNA)",
    categories: ["academic", "other"],
    summary: {
      id: "Pernah memperoleh sertifikasi MikroTik dalam bidang dasar-dasar jaringan komputer.",
      en: "Previously certified in MikroTik networking fundamentals.",
    },

    description: {
      id: `Sertifikasi MikroTik Network Associate (MTCNA) yang menunjukkan pemahaman dasar mengenai konfigurasi dan manajemen jaringan menggunakan perangkat MikroTik.
      
      - Tanggal Diperoleh: 12 April 2017
      - Masa Berlaku: 3 Tahun
      - Tanggal Kedaluwarsa: 12 April 2020`,
      en: `MikroTik Network Associate (MTCNA) certification demonstrating foundational knowledge in configuring and managing networks using MikroTik devices.
      
      - Issue Date: 12 April 2017
      - Validity Period: 3 Years
      - Expiration Date: 12 April 2020`,
    },

  stack: [
    "Expired",
    "MikroTik",
    "MTCNA",
  ],
    images: ["/Sertifikat/Sertifikat Mikrotik.jpg"],
  },
];

export interface Education {
  school: string;
  degree: {
    id: string;
    en: string;
  };
  period: {
    id: string;
    en: string;
  };
  note?: {
    id: string;
    en: string;
  };
}

export const education: Education[] = [
  {
    school: "Universitas Sangga Buana YPKP",
    degree: {
      id: "S1 Sistem Informasi",
      en: "Bachelor's in Information Systems",
    },
    period: {
      id: "2023 – Sekarang",
      en: "2023 – Present",
    },
    note: {
      id: "Sedang menempuh pendidikan Sarjana Sistem Informasi.",
      en: "Currently pursuing a Bachelor's degree in Information Systems.",
    },
  },
  {
    school: "SMK Pasundan 2 Bandung",
    degree: {
      id: "Teknik Komputer dan Jaringan",
      en: "Computer and Network Engineering",
    },
    period: {
      id: "2014 – 2017",
      en: "2014 – 2017",
    },
    note: {
      id: "Mempelajari dasar-dasar komputer, jaringan, dan troubleshooting perangkat.",
      en: "Studied computer fundamentals, networking, and hardware troubleshooting.",
    },
  },
];