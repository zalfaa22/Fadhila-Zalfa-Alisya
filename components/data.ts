// ============================================================
// Edit file ini untuk mengubah semua konten portofolio
// ============================================================

export const profile = {
  name: "Fadhila Zalfa Alisya",
  shortName: "Fadhila",
  initials: "FZA",
  tagline: "Frontend Dev · UI/UX · Project Manager",
  description:
    "Mahasiswi Sistem Informasi Universitas Brawijaya yang passionate di bidang Frontend Development, UI/UX Design, dan Project Management.",
  location: "Malang, Indonesia",
  email: "fadhilazalfa@gmail.com",
  linkedin: "https://linkedin.com/in/fadhila-zalfa-alisya-b2aa68259",
  github: "https://github.com/zalfaa22",
  available: true,
};

export const skills = [
  {
    type: "fe",
    icon: "⚡",
    title: "Frontend Dev",
    tags: [
      "React.js",
      "Next.js",
      "Tailwind",
      "TypeScript",
      "HTML/CSS",
      "Bootstrap",
    ],
    yellow: false,
  },
  {
    type: "ui",
    icon: "🎨",
    title: "UI/UX Design",
    tags: ["Figma", "Prototyping", "Framer", "Webflow", "User Research"],
    yellow: false,
  },
  {
    type: "pm",
    icon: "📋",
    title: "Project Manager",
    tags: ["Agile/Scrum", "Team Lead", "BEM IT", "Notion"],
    yellow: true,
  },
  // {
  //   type: "be",
  //   icon: "🛠",
  //   title: "Backend/Other",
  //   tags: ["Node.js", "SQL", "PHP", "Git"],
  //   yellow: false,
  // },
];

export const experiences = {
  professional: [
    {
      role: "Frontend Developer",
      place: "PT Sigma Cipta Caraka (Telkom Sigma)",
      year: "Agustus 2024 – Juli 2025",
      desc: "Terlibat dalam 5 proyek UI, merancang antarmuka responsif, dan melakukan evaluasi UI/UX untuk konsistensi desain sesuai standar klien.",
    },
    {
      role: "Frontend Developer (Freelance)",
      place: "PT Inagata Technosmith",
      year: "Mei 2024 – Juni 2024",
      desc: "Merancang antarmuka responsif dan menyesuaikan elemen UI/UX sesuai kebutuhan klien.",
    },
    {
      role: "Frontend Developer (Internship)",
      place: "PT Inagata Technosmith",
      year: "November 2023 – April 2024",
      desc: "Menyelesaikan 10 tugas tepat waktu, implementasi integrasi frontend-backend, dan eksplorasi teknologi baru seperti Framer & Webflow.",
    },
    {
      role: "Teaching Factory Frontend",
      place: "PT Telkom DBT",
      year: "Maret 2021 – April 2023",
      desc: "Implementasi konsumsi API, pengembangan kalkulator dan website berita sederhana secara kolaboratif dalam tim.",
    },
  ],
  organization: [
    {
      role: "Project Manager",
      place: "BEM UB — Kebiroan IT Solutions",
      year: "2025 – Sekarang",
      desc: "Memimpin dan mengelola proyek digital di lingkungan BEM, berkoordinasi lintas divisi untuk memastikan deliverable sesuai target dan timeline.",
      isNew: true,
    },
    {
      role: "Mahasiswi Aktif",
      place: "Universitas Brawijaya — Sistem Informasi",
      year: "2025 – Sekarang",
      desc: "Mendalami ilmu sistem informasi sambil aktif berkontribusi di organisasi kampus dan proyek-proyek teknologi.",
    },
  ],
};

export const education = [
  {
    icon: "🎓",
    school: "Universitas Brawijaya",
    major: "S1 Sistem Informasi — Fakultas Ilmu Komputer",
    year: "2025 – Sekarang",
    detail: "",
    iconBg: "bg-pink",
  },
  {
    icon: "SMK",
    school: "SMK Telkom Malang",
    major: "Rekayasa Perangkat Lunak",
    year: "2021 – 2024",
    detail:
      "Fokus pada React.js, Node.js, Next.js, HTML/CSS, JavaScript, Bootstrap, dan Tailwind CSS.",
    iconBg: "bg-yellow",
  },
];

export const certifications = [
  {
    icon: "🏅",
    name: "IT Specialist JavaScript",
    by: "Certiport — A Pearson Vue Business",
  },
  {
    icon: "⚛",
    name: "Uji Kompetensi Node.js & ReactJS",
    by: "PT DOT Indonesia",
  },
  {
    icon: "🖥",
    name: "Teaching Factory Specialization Frontend",
    by: "PT Telkom DBT",
  },
  {
    icon: "📝",
    name: "Uji Kemahiran Berbahasa Indonesia (UKBI)",
    by: "Badan Pengembangan dan Pembinaan Bangsa",
  },
  {
    icon: "🌐",
    name: "TOEIC — English Proficiency",
    by: "Educational Testing Service (ETS)",
  },
];

// ============================================================
// PROJECTS — tambah project baru di sini, sebanyak apapun!
// ============================================================
export type Project = {
  slug: string;
  image: string;
  title: string;
  emoji: string;
  year: string;
  tags: string[];
  category: "Frontend" | "UI/UX" | "Project Manager";
  shortDesc: string;
  longDesc: string;
  role: string;
  tech: string[];
  duration: string;
  teamSize: string;
  highlights: string[];
  liveUrl?: string;
  githubUrl?: string;
  figmaUrl?: string;
  gradient: string;
};

export const projects: Project[] = [
  {
    slug: "elayne",
    image: "/projects/2023 elayne.png",
    title: "Elayne",
    emoji: "☕",
    year: "2023",
    tags: ["NextJs", "TailwindCSS", "E-Commerce"],
    category: "Frontend",
    shortDesc:
      "Website e-commerce modern untuk brand peralatan rumah tangga dan keramik dengan desain minimalis dan responsif.",
    longDesc:
      "Elayne adalah proyek website e-commerce yang dikembangkan menggunakan Next.js dan Tailwind CSS. Website ini dirancang untuk menampilkan katalog produk dengan tampilan yang bersih, modern, dan mudah digunakan. Fokus utama pengembangan adalah menciptakan pengalaman belanja yang nyaman melalui desain responsif, navigasi yang intuitif, serta performa yang optimal pada berbagai perangkat.",
    role: "Frontend Developer",
    tech: ["Next.js", "React.js", "Tailwind CSS", "JavaScript", "Vercel"],
    duration: "Maret 2023",
    teamSize: "1 orang",
    highlights: [
      "Membangun antarmuka e-commerce yang responsif dan mobile-friendly",
      "Implementasi desain minimalis untuk meningkatkan pengalaman pengguna",
      "Optimasi performa menggunakan fitur bawaan Next.js",
      "Pengelolaan komponen UI yang reusable dengan Tailwind CSS",
      "Deployment aplikasi menggunakan Vercel",
    ],
    gradient: "linear-gradient(135deg, #d8d3cd 0%, #a89f95 100%)",
  },
  {
  slug: "web-sekolah-react",
  image: "/projects/2023 web school 1.png",
  title: "Web Sekolah",
  emoji: "🏫",
  year: "2023",
  tags: ["ReactJs", "Bootstrap"],
  category: "Frontend",
  shortDesc: "Implementasi slicing desain website sekolah menggunakan React.js dengan tampilan informatif dan responsif.",
  longDesc: "Web Sekolah merupakan proyek frontend yang berfokus pada implementasi desain antarmuka website profil sekolah. Website ini menyediakan berbagai halaman informasi seperti profil sekolah, galeri kegiatan, artikel, dokumentasi, dan kontak. Pengembangan dilakukan menggunakan React.js dan Bootstrap untuk menghasilkan tampilan yang responsif serta mudah diakses pada berbagai perangkat.",
  role: "Frontend Developer",
  tech: ["React.js", "Bootstrap", "JavaScript", "CSS3", "HTML5"],
  duration: "2023",
  teamSize: "1 orang",
  highlights: [
    "Mengimplementasikan desain UI menjadi website yang responsif",
    "Membangun halaman profil sekolah, galeri, artikel, dan kontak",
    "Menggunakan komponen React untuk struktur aplikasi yang modular",
    "Optimasi tampilan agar nyaman diakses pada desktop dan mobile",
    "Menerapkan layout dan styling menggunakan Bootstrap"
  ],
  gradient: "linear-gradient(135deg, #2563eb 0%, #60a5fa 100%)",
},
  {
  slug: "web-sekolah-nextjs",
  image: "/projects/2023 web school.png",
  title: "Web Sekolah Next.js",
  emoji: "📚",
  year: "2023",
  tags: ["NextJs", "Bootstrap"],
  category: "Frontend",
  shortDesc: "Pengembangan website sekolah menggunakan Next.js dengan fokus pada performa, navigasi cepat, dan pengalaman pengguna yang lebih baik.",
  longDesc: "Web Sekolah Next.js adalah pengembangan lanjutan website profil sekolah yang dibangun menggunakan Next.js dan Bootstrap. Proyek ini menitikberatkan pada performa aplikasi melalui fitur routing yang cepat dan optimasi bawaan Next.js. Website menampilkan informasi sekolah, galeri kegiatan, artikel edukasi, serta halaman kontak yang dirancang untuk memberikan pengalaman pengguna yang lebih modern dan efisien.",
  role: "Frontend Developer",
  tech: ["Next.js", "React.js", "Bootstrap", "JavaScript", "Vercel"],
  duration: "2023",
  teamSize: "1 orang",
  highlights: [
    "Membangun website sekolah dengan framework Next.js",
    "Memanfaatkan file-based routing untuk navigasi yang efisien",
    "Mengimplementasikan halaman informasi, galeri, artikel, dan kontak",
    "Meningkatkan performa website melalui optimasi bawaan Next.js",
    "Deployment aplikasi menggunakan Vercel"
  ],
  gradient: "linear-gradient(135deg, #7c3aed 0%, #c084fc 100%)",
},
  {
  slug: "zada-kheir",
  image: "/projects/2023 zada kheir.png",
  title: "Zada Kheir",
  emoji: "🛍️",
  year: "2023",
  tags: ["ReactJs", "Bootstrap", "E-Commerce"],
  category: "Frontend",
  shortDesc: "Website e-commerce fashion muslim dengan tampilan katalog produk yang elegan dan berfokus pada pengalaman belanja pengguna.",
  longDesc: "Zada Kheir adalah proyek implementasi frontend website e-commerce fashion yang dibangun menggunakan React.js dan Bootstrap. Website ini menampilkan katalog produk, halaman detail produk, variasi warna dan ukuran, serta informasi produk secara interaktif. Desain yang digunakan mengutamakan estetika visual dan kemudahan pengguna dalam menjelajahi koleksi produk.",
  role: "Frontend Developer",
  tech: ["React.js", "Bootstrap", "JavaScript", "HTML5", "CSS3"],
  duration: "2023",
  teamSize: "1 orang",
  highlights: [
    "Mengimplementasikan antarmuka e-commerce fashion dari desain ke kode",
    "Membangun halaman katalog dan detail produk yang interaktif",
    "Menampilkan variasi produk seperti warna dan ukuran",
    "Menerapkan desain responsif untuk berbagai ukuran layar",
    "Mengoptimalkan struktur komponen agar mudah dikembangkan"
  ],
  gradient: "linear-gradient(135deg, #e8c9ad 0%, #f59e0b 100%)",
},
  {
  slug: "tin-kantin",
  image: "/projects/2023 tin kantin.png",
  title: "TIN-KANTIN",
  emoji: "🍱",
  year: "2023",
  tags: ["Figma", "UI/UX Design", "Prototype"],
  category: "UI/UX",
  shortDesc: "Desain aplikasi pemesanan makanan kantin yang memudahkan siswa dan mahasiswa memesan makanan tanpa harus mengantre.",
  longDesc: "Tin-Kantin merupakan proyek desain UI/UX aplikasi pemesanan makanan kantin berbasis mobile yang dirancang untuk meningkatkan efisiensi proses pembelian makanan. Pengguna dapat melihat menu, memilih makanan, melakukan pemesanan, dan memantau status pesanan langsung melalui aplikasi. Fokus utama desain adalah menciptakan pengalaman pengguna yang sederhana, cepat, dan mudah digunakan oleh berbagai kalangan.",
  role: "UI/UX Designer",
  tech: ["Figma", "User Flow", "Wireframing", "Prototyping"],
  duration: "2024",
  teamSize: "3 orang",
  highlights: [
    "Merancang user flow proses pemesanan makanan dari awal hingga checkout",
    "Membuat wireframe dan high-fidelity prototype menggunakan Figma",
    "Mendesain antarmuka yang sederhana dan mudah dipahami pengguna",
    "Meningkatkan efisiensi pemesanan dengan mengurangi antrean di kantin",
    "Menyusun komponen UI yang konsisten untuk seluruh aplikasi"
  ],
  gradient: "linear-gradient(135deg, #f59e0b 0%, #f97316 100%)",
},
  {
  slug: "salam-pesantren",
  image: "/projects/2024 salam pesantren.png",
  title: "Salam Pesantren",
  emoji: "🕌",
  year: "2024",
  tags: ["Framer", "UI/UX Design", "Prototype"],
  category: "UI/UX",
  shortDesc: "Platform digital terintegrasi untuk membantu pengelolaan administrasi dan keuangan pesantren secara modern dan efisien.",
  longDesc: "Salam Pesantren adalah proyek desain UI/UX yang bertujuan menghadirkan solusi digital terpadu bagi pengelolaan pesantren. Platform ini dirancang untuk mendukung manajemen administrasi santri, pencatatan keuangan, pembayaran, pelaporan, dan berbagai kebutuhan operasional pesantren dalam satu sistem. Prototipe interaktif dikembangkan menggunakan Framer untuk memberikan pengalaman yang mendekati produk nyata dan memudahkan proses validasi desain.",
  role: "UI/UX Designer",
  tech: ["Framer", "UX Research", "Wireframing", "Interactive Prototype"],
  duration: "2024",
  teamSize: "2 orang",
  highlights: [
    "Merancang sistem manajemen pesantren dalam satu platform terintegrasi",
    "Membuat prototype interaktif menggunakan Framer",
    "Mendesain dashboard administrasi dan keuangan yang informatif",
    "Menyederhanakan alur pengelolaan data santri dan transaksi keuangan",
    "Mengutamakan usability dan kemudahan akses bagi pengurus pesantren"
  ],
  gradient: "linear-gradient(135deg, #15803d 0%, #22c55e 100%)",
},
  {
  slug: "nubatu-id",
  image: "/projects/2024 nu batu.png",
  title: "NUBatu.id",
  emoji: "🕌",
  year: "2024",
  tags: ["ReactJs", "Bootstrap"],
  category: "Frontend",
  shortDesc: "Implementasi frontend website organisasi yang menampilkan informasi program, berita, artikel, kegiatan, dan media sosial secara terintegrasi.",
  longDesc: "NUBatu.id merupakan proyek implementasi frontend website organisasi berbasis React.js dan Bootstrap. Website ini dirancang sebagai media informasi digital yang menampilkan berbagai program kerja, berita terkini, artikel, event, serta statistik organisasi seperti jumlah donatur, pengurus, dan anggota. Fokus pengembangan berada pada penyajian informasi yang terstruktur, mudah diakses, dan responsif di berbagai perangkat.",
  role: "Frontend Developer",
  tech: ["React.js", "Bootstrap", "JavaScript", "HTML5", "CSS3"],
  duration: "2023",
  teamSize: "2 orang",
  highlights: [
    "Mengimplementasikan desain website organisasi menjadi aplikasi frontend",
    "Membangun halaman program, berita, artikel, event, dan media sosial",
    "Menampilkan data statistik organisasi secara informatif",
    "Menerapkan desain responsif untuk desktop, tablet, dan mobile",
    "Menggunakan komponen React yang modular dan reusable"
  ],
  gradient: "linear-gradient(135deg, #006b3c 0%, #22c55e 100%)",
},
  {
  slug: "sma-labschool-malang",
  image: "/projects/2024 sma lab.png",
  title: "SMA Labschool Malang",
  emoji: "🎓",
  year: "2024",
  tags: ["ReactJs", "Bootstrap"],
  category: "Frontend",
  shortDesc: "Website profil sekolah yang menyajikan informasi akademik, berita, dan kegiatan sekolah dalam tampilan modern dan responsif.",
  longDesc: "SMA Labschool Malang merupakan proyek implementasi frontend website profil sekolah yang dibangun menggunakan React.js dan Bootstrap. Website ini dirancang untuk menjadi pusat informasi bagi siswa, orang tua, dan masyarakat dengan menyediakan profil sekolah, berita terbaru, informasi akademik, galeri kegiatan, serta kontak sekolah. Pengembangan difokuskan pada kemudahan navigasi, tampilan profesional, dan pengalaman pengguna yang nyaman.",
  role: "Frontend Developer",
  tech: ["React.js", "Bootstrap", "JavaScript", "HTML5", "CSS3"],
  duration: "2023",
  teamSize: "1 orang",
  highlights: [
    "Mengimplementasikan desain website profil sekolah menjadi frontend interaktif",
    "Membangun halaman profil, berita, galeri, dan informasi akademik",
    "Menyusun layout yang responsif untuk berbagai ukuran layar",
    "Mengoptimalkan struktur komponen agar mudah dikembangkan",
    "Meningkatkan aksesibilitas informasi bagi siswa dan orang tua"
  ],
  gradient: "linear-gradient(135deg, #1e3a8a 0%, #60a5fa 100%)",
},
  {
  slug: "gema",
  image: "/projects/2025 gema.png",
  title: "GEMA (Guarantee & Manageable Asset Application)",
  emoji: "🏢",
  year: "2024",
  tags: ["Nuxt.js", "Vue.js", "TailwindCSS", "Enterprise Application"],
  category: "Frontend",
  shortDesc: "Aplikasi enterprise untuk pengelolaan aset dan jaminan perusahaan yang dikembangkan menggunakan Nuxt.js dengan integrasi API dan standar pengembangan industri.",
  longDesc: "GEMA (Guarantee & Manageable Asset Application) merupakan aplikasi internal perusahaan yang digunakan untuk mendukung pengelolaan aset dan data jaminan secara terpusat. Dalam proyek ini, saya bertanggung jawab melakukan implementasi antarmuka berdasarkan desain UI/UX, membangun komponen yang reusable, serta melakukan integrasi dengan backend API. Pengembangan dilakukan mengikuti standar industri, termasuk kolaborasi lintas tim, code review, dan penerapan praktik frontend modern untuk memastikan performa serta maintainability aplikasi.",
  role: "Frontend Developer",
  tech: ["Nuxt.js", "Vue.js", "Tailwind CSS", "REST API", "Git"],
  duration: "Agustus 2024 – Oktober 2024",
  teamSize: "6 orang",
  highlights: [
    "Mengimplementasikan desain UI menjadi halaman aplikasi yang responsif dan konsisten",
    "Melakukan integrasi data dengan REST API dari backend",
    "Membangun komponen frontend yang reusable dan mudah dipelihara",
    "Berkolaborasi dengan tim backend dan QA dalam proses pengembangan",
    "Mengikuti workflow pengembangan profesional menggunakan Git dan code review"
  ],
  gradient: "linear-gradient(135deg, #0f172a 0%, #2563eb 100%)",
},
  {
  slug: "bri-box",
  image: "/projects/2025 bri box.png",
  title: "BRI BOX",
  emoji: "🎫",
  year: "2025",
  tags: ["NextJs", "React", "TailwindCSS", "Ticketing"],
  category: "Frontend",
  shortDesc: "Sistem ticketing berbasis web untuk membantu pengelolaan, monitoring, dan penyelesaian tiket layanan secara efisien.",
  longDesc: "BRI BOX merupakan sistem ticketing internal yang digunakan untuk mendukung pengelolaan tiket layanan dan monitoring performa operasional. Pada proyek ini, saya terlibat dalam pengembangan frontend menggunakan Next.js, mulai dari implementasi dashboard, manajemen tiket, hingga integrasi dengan layanan backend. Fokus pengembangan berada pada penyajian data yang informatif, pengalaman pengguna yang baik, serta performa aplikasi yang optimal untuk kebutuhan operasional sehari-hari.",
  role: "Frontend Developer",
  tech: ["Next.js", "React.js", "Tailwind CSS", "REST API", "Git"],
  duration: "Januari 2025 – Maret 2025",
  teamSize: "6 orang",
  highlights: [
    "Mengembangkan dashboard ticketing berbasis Next.js",
    "Mengimplementasikan halaman monitoring dan manajemen tiket",
    "Melakukan integrasi data dengan backend API",
    "Membangun tampilan statistik dan visualisasi data operasional",
    "Berkolaborasi dengan tim pengembang dalam pengembangan fitur dan perbaikan aplikasi"
  ],
  gradient: "linear-gradient(135deg, #00529b 0%, #1e90ff 100%)",
},
  {
  slug: "itsfill",
  image: "/projects/2025 itsfill.png",
  title: "ITSFILL",
  emoji: "📋",
  year: "2025",
  tags: ["Project Management", "Agile", "Web Application"],
  category: "Project Manager",
  shortDesc: "Sistem pengajuan kebutuhan acara berbasis web yang dikembangkan untuk mendukung digitalisasi proses administrasi dalam program kerja SGE FILKOM UB.",
  longDesc: "ITSFILL merupakan proyek yang dikembangkan dalam program kerja SGE FILKOM UB untuk menyederhanakan proses pengajuan dan pengelolaan kebutuhan acara. Platform ini memungkinkan pengguna mengajukan permintaan, memantau status, hingga memperoleh persetujuan melalui satu sistem terintegrasi. Sebagai Project Manager, saya bertanggung jawab mengelola perencanaan proyek, menyusun timeline, mengoordinasikan tim lintas divisi, serta memastikan pengembangan berjalan sesuai target dan kebutuhan pengguna.",
  role: "Project Manager",
  tech: ["Project Planning", "Agile", "Figma", "Notion"],
  duration: "2025",
  teamSize: "5 orang",
  highlights: [
    "Memimpin perencanaan dan pelaksanaan proyek dari tahap inisiasi hingga deployment",
    "Mengelola komunikasi antara stakeholder dan tim pengembang",
    "Menyusun timeline, pembagian tugas, dan monitoring progress proyek",
    "Mengidentifikasi kebutuhan pengguna dan menerjemahkannya menjadi requirement sistem",
    "Memastikan proyek selesai sesuai ruang lingkup dan target waktu yang ditetapkan"
  ],
  gradient: "linear-gradient(135deg, #2563eb 0%, #60a5fa 100%)",
},
  {
  slug: "peervia",
  image: "/projects/2026 peervia ui.png",
  title: "PEERVIA",
  emoji: "🎓",
  year: "2026",
  tags: ["UI/UX Design", "NextJs", "TailwindCSS", "Figma"],
  category: "UI/UX",
  shortDesc: "Platform peer tutoring yang membantu mahasiswa menemukan tutor terbaik, mengatur jadwal belajar secara fleksibel, dan meningkatkan pemahaman akademik.",
  longDesc: "Peervia adalah platform peer tutoring yang menghubungkan mahasiswa dengan tutor sebaya untuk menciptakan pengalaman belajar yang lebih mudah, fleksibel, dan efektif. Dalam proyek ini, saya berkontribusi sebagai UI/UX Designer dan Frontend Developer, mulai dari merancang user flow, wireframe, dan prototype hingga mengimplementasikan antarmuka menjadi aplikasi web yang responsif. Fokus utama pengembangan adalah menciptakan pengalaman pengguna yang intuitif dalam proses pencarian tutor, pemesanan sesi belajar, pengelolaan jadwal, dan pembayaran.",
  role: "UI/UX Designer & Frontend Developer",
  tech: [
    "Figma",
    "Next.js",
    "React.js",
    "Tailwind CSS",
    "TypeScript"
  ],
  duration: "2025",
  teamSize: "4 orang",
  highlights: [
    "Merancang user flow dan pengalaman pengguna untuk proses booking tutor",
    "Membuat wireframe, design system, dan high-fidelity prototype menggunakan Figma",
    "Mengimplementasikan desain menjadi antarmuka web responsif menggunakan Next.js",
    "Membangun halaman pencarian tutor, detail tutor, booking, dan pembayaran",
    "Mengoptimalkan pengalaman pengguna pada desktop dan perangkat mobile",
    "Berkolaborasi dengan tim pengembang dan stakeholder dalam pengembangan produk"
  ],
  gradient: "linear-gradient(135deg, #2563eb 0%, #06b6d4 100%)",
},
  {
  slug: "web-bem-filkom-2026",
  image: "/projects/2026 web bem.png",
  title: "Website BEM FILKOM 2026",
  emoji: "🏛️",
  year: "2026",
  tags: ["Project Management", "Website Development", "Organization"],
  category: "Project Manager",
  shortDesc: "Website resmi BEM FILKOM 2026 yang dirancang sebagai pusat informasi, publikasi program kerja, dan media komunikasi organisasi.",
  longDesc: "Website BEM FILKOM 2026 dikembangkan untuk mendukung kebutuhan digital organisasi mahasiswa dalam menyampaikan informasi, publikasi kegiatan, serta dokumentasi program kerja kepada mahasiswa dan masyarakat. Sebagai Project Manager, saya bertanggung jawab mengelola keseluruhan proses pengembangan mulai dari pengumpulan kebutuhan, penyusunan roadmap, koordinasi tim desain dan pengembang, hingga memastikan hasil akhir sesuai dengan visi organisasi dan kebutuhan pengguna.",
  role: "Project Manager",
  tech: ["Project Planning", "Requirement Gathering", "Agile", "Notion", "Figma"],
  duration: "2026",
  teamSize: "9 orang",
  highlights: [
    "Mengelola pengembangan website organisasi dari tahap perencanaan hingga peluncuran",
    "Mengoordinasikan tim UI/UX, frontend, backend, dan stakeholder organisasi",
    "Menyusun roadmap pengembangan dan prioritas fitur",
    "Memastikan komunikasi dan kolaborasi tim berjalan efektif",
    "Melakukan monitoring progres dan evaluasi pencapaian proyek secara berkala"
  ],
  gradient: "linear-gradient(135deg, #7c3aed 0%, #c084fc 100%)",
},
  // {
  //   slug: "kalkulator-app",
  //   image: "/projects/2025 bri box.png",
  //   title: "BRI BOX",
  //   emoji: "🧮",
  //   year: "2022",
  //   tags: ["JavaScript", "HTML/CSS"],
  //   category: "Frontend",
  //   shortDesc: "Kalkulator web interaktif dengan tampilan modern, hasil Teaching Factory PT Telkom DBT.",
  //   longDesc: "Salah satu proyek awal di Teaching Factory PT Telkom DBT. Membangun kalkulator web interaktif dari scratch menggunakan vanilla JavaScript dengan UI yang bersih dan intuitif. Proyek ini menjadi fondasi pemahaman DOM manipulation dan event handling.",
  //   role: "Frontend Developer",
  //   tech: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
  //   duration: "2021 – 2022",
  //   teamSize: "Solo",
  //   highlights: ["Implementasi semua operasi matematika dasar", "UI bersih dengan keyboard support", "Responsive untuk mobile dan desktop", "Penerapan prinsip clean code dan DRY"],
  //   gradient: "linear-gradient(135deg, #0d2515 0%, #1a6030 100%)",
  // },
];
