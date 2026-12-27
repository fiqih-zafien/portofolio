/**
 * SEMUA ISI WEB ADA DI FILE INI.
 * Cukup edit teks di sini, tampilan akan ikut berubah.
 * Setiap teks dua bahasa: { en: "...", id: "..." }
 */
export type L = { en: string; id: string };
const l = (en: string, id: string): L => ({ en, id });

export const profile = {
  name: "Muhammad Fiqih Mu'azaidin",
  handle: "fiqih",
  email: "muazaidinmfiqih@gmail.com",
  location: l("Gresik, East Java, Indonesia", "Gresik, Jawa Timur, Indonesia"),
  avatar: "./avatar.jpg",
  cv: "./cv/CV_Muhammad_Fiqih_Muazaidin.pdf",
  links: {
    github: "https://github.com/fiqih-zafien",
    linkedin: "https://www.linkedin.com/in/m-fiqih-muazaidin/",
    // Link Credly persis seperti yang kamu kirim. Kalau error, coba:
    // https://www.credly.com/users/m-fiqih/badges
    credly: "https://www.credly.com/users/m-fiqih/badges/credly",
  },
  status: l("Open for internships", "Terbuka untuk magang"),
  roles: [
    l("Cybersecurity Enthusiast", "Penggiat Cybersecurity"),
    l("SOC & Network Security", "SOC & Keamanan Jaringan"),
    l("Full-Stack Developer", "Full-Stack Developer"),
  ],
  tagline: l(
    "Informatics Engineering student who likes to defend systems and build them: SOC, network and cloud security, plus full-stack development.",
    "Mahasiswa Teknik Informatika yang suka membangun sekaligus mengamankan sistem: SOC, keamanan jaringan dan cloud, plus pengembangan full-stack."
  ),
  about: [
    l(
      "I'm an Informatics Engineering student at Universitas Negeri Surabaya (UNESA) with a GPA of 3.88/4.00. My main interest is cybersecurity, especially SOC roles, network security, and DevOps.",
      "Saya mahasiswa Teknik Informatika di Universitas Negeri Surabaya (UNESA) dengan IPK 3.88/4.00. Fokus utama saya adalah cybersecurity, khususnya peran SOC, keamanan jaringan, dan DevOps."
    ),
    l(
      "I learn by doing: TryHackMe rooms, Cisco networking, firewall labs, and cloud and security training from AWS and Google Cloud. On the build side, I've worked on machine learning, big data analysis, and a Laravel backend.",
      "Saya belajar lewat praktik langsung: room TryHackMe, jaringan Cisco, lab firewall, serta pelatihan cloud dan security dari AWS dan Google Cloud. Di sisi pengembangan, saya pernah mengerjakan machine learning, analisis big data, dan backend Laravel."
    ),
    l(
      "I'm looking for internship, volunteer, or professional opportunities where I can grow in cybersecurity and DevOps.",
      "Saya mencari peluang magang, volunteer, maupun profesional untuk berkembang di bidang cybersecurity dan DevOps."
    ),
  ],
  stats: [
    { value: "3.88", label: l("GPA / 4.00", "IPK / 4.00") },
    { value: "AWS", label: l("Certified AI Practitioner", "Certified AI Practitioner") },
    { value: "5", label: l("Projects", "Proyek") },
    { value: "#certs", label: l("Certificates & badges", "Sertifikat & badge") },
  ],
};

export const skills: { title: L; items: string[] }[] = [
  {
    title: l("Cybersecurity & Networking", "Cybersecurity & Jaringan"),
    items: [
      "Information Security", "Defensive Security", "Firewall (pfSense)", "IDS/IPS (Suricata)",
      "Squid Proxy", "pfBlockerNG", "VLAN Segmentation", "Cisco Networking", "Cloud Security", "Cryptography (RSA)",
    ],
  },
  {
    title: l("Programming & Web", "Pemrograman & Web"),
    items: ["Python", "C++", "PHP", "Laravel", "JavaScript", "HTML", "CSS", "SQL"],
  },
  {
    title: l("Cloud & Platforms", "Cloud & Platform"),
    items: ["AWS", "Google Cloud", "TryHackMe", "IBM SkillsBuild"],
  },
  {
    title: l("Big Data & ML", "Big Data & ML"),
    items: ["Hadoop HDFS", "Apache Spark", "Spark MLlib", "FP-Growth"],
  },
];

export const competencies: L[] = [
  l("Team Collaboration", "Kerja Sama Tim"),
  l("Effective Communication", "Komunikasi Efektif"),
  l("Problem Solving", "Pemecahan Masalah"),
  l("Time Management", "Manajemen Waktu"),
  l("Attention to Detail", "Ketelitian"),
  l("Adaptability", "Adaptif"),
  l("Technical Documentation", "Dokumentasi Teknis"),
];

export const languages = [
  { name: l("Indonesian", "Indonesia"), level: l("Active", "Aktif") },
  { name: l("English", "Inggris"), level: l("Passive", "Pasif") },
];

export type Project = {
  title: L;
  kind: L;
  year: string;
  tags: string[];
  points: L[];
  featured?: boolean;
  /** isi kalau sudah punya repo/demo, tombolnya muncul otomatis */
  repo?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    title: l("Next-Generation Firewall (NGFW) Lab Design", "Desain Lab Next-Generation Firewall (NGFW)"),
    kind: l("Course Project: Data and Information Security", "Proyek Mata Kuliah: Keamanan Data dan Informasi"),
    year: "2025–2026",
    featured: true,
    tags: ["pfSense", "Suricata", "Squid", "pfBlockerNG", "VLAN"],
    points: [
      l("Collaborated in a five-member team to design and document a virtual NGFW architecture integrating firewall management, intrusion prevention, proxy-based traffic inspection, and DNS threat filtering.",
        "Berkolaborasi dalam tim lima orang untuk merancang dan mendokumentasikan arsitektur NGFW virtual yang mengintegrasikan manajemen firewall, pencegahan intrusi, inspeksi lalu lintas berbasis proxy, dan penyaringan ancaman DNS."),
      l("Documented network segmentation using VLANs for LAN, DMZ, Management, Guest, and IoT environments.",
        "Mendokumentasikan segmentasi jaringan dengan VLAN untuk lingkungan LAN, DMZ, Manajemen, Tamu, dan IoT."),
      l("Prepared technical documentation covering firewall policies, security architecture, threat intelligence integration, and network security testing.",
        "Menyusun dokumentasi teknis: kebijakan firewall, arsitektur keamanan, integrasi threat intelligence, dan pengujian keamanan jaringan."),
    ],
  },
  {
    title: l("RSA Encryption Implementation", "Implementasi Enkripsi RSA"),
    kind: l("Academic Project", "Proyek Akademik"),
    year: "2025–2026",
    tags: ["Python", "Cryptography"],
    points: [
      l("Implemented the RSA algorithm in Python: key generation, encryption, and decryption.",
        "Mengimplementasikan algoritma RSA dengan Python: pembangkitan kunci, enkripsi, dan dekripsi."),
      l("Explored asymmetric cryptography through public-key and private-key mechanisms.",
        "Mempelajari kriptografi asimetris lewat mekanisme kunci publik dan kunci privat."),
    ],
  },
  {
    title: l("Pacotta: Bakery E-Commerce Platform", "Pacotta: Platform E-Commerce Toko Roti"),
    kind: l("Backend Developer (Team Project)", "Backend Developer (Proyek Tim)"),
    year: "2026",
    tags: ["PHP", "Laravel", "Authentication", "Payment"],
    points: [
      l("Built backend features for a bakery e-commerce platform using PHP and Laravel.",
        "Membangun fitur backend platform e-commerce toko roti dengan PHP dan Laravel."),
      l("Developed user authentication and account management.",
        "Mengembangkan autentikasi pengguna dan manajemen akun."),
      l("Implemented static payment functionality for the checkout flow.",
        "Mengimplementasikan fitur pembayaran statis untuk alur checkout."),
    ],
  },
  {
    title: l("NutriTumbuh: Child Nutrition Monitoring & Recommendation", "NutriTumbuh: Monitoring & Rekomendasi Gizi Anak"),
    kind: l("Machine Learning Team, Unesatech 11", "Tim Machine Learning, Unesatech 11"),
    year: "2026",
    tags: ["Machine Learning", "Python"],
    points: [
      l("Contributed to the machine learning component of a system that supports stunting prevention.",
        "Berkontribusi pada komponen machine learning untuk sistem pendukung pencegahan stunting."),
      l("Worked with the team to integrate ML functionality into the application.",
        "Berkolaborasi dengan tim untuk mengintegrasikan fungsi ML ke dalam aplikasi."),
    ],
  },
  {
    title: l("Consumer Purchase Pattern Analysis (FP-Growth)", "Analisis Pola Pembelian Konsumen (FP-Growth)"),
    kind: l("Big Data Project", "Proyek Big Data"),
    year: "2026",
    tags: ["Hadoop HDFS", "Apache Spark", "Spark MLlib"],
    points: [
      l("Analyzed FP-Growth outputs from retail transactions to find and summarize purchasing patterns.",
        "Menganalisis keluaran FP-Growth dari transaksi ritel untuk menemukan dan merangkum pola pembelian."),
      l("Wrote the technical documentation and final-stage analysis.",
        "Menyusun dokumentasi teknis dan analisis tahap akhir."),
    ],
  },
];

export type Cert = {
  id: string;
  title: L;
  issuer: string;
  date: L;
  cat: "security" | "cloud" | "ai" | "dev" | "campus";
  /** nama file di public/certificates (tanpa ekstensi). kosong = tidak ada berkas */
  file?: string;
  /** ekstensi gambar di public/certificates (default: jpg) */
  ext?: "jpg" | "png";
  highlight?: boolean;
};

export const certCategories: { key: "all" | Cert["cat"]; label: L }[] = [
  { key: "all", label: l("All", "Semua") },
  { key: "security", label: l("Security", "Keamanan") },
  { key: "cloud", label: l("Cloud", "Cloud") },
  { key: "ai", label: l("AI & Data", "AI & Data") },
  { key: "dev", label: l("Programming", "Pemrograman") },
  { key: "campus", label: l("Campus & Events", "Kampus & Acara") },
];

export const certs: Cert[] = [
  { id: "aif", title: l("AWS Certified AI Practitioner (Foundational)", "AWS Certified AI Practitioner (Foundational)"), issuer: "Amazon Web Services", date: l("Dec 2026 · valid through Dec 2029", "Des 2026 · berlaku hingga Des 2029"), cat: "ai", file: "aws-certified-ai-practitioner", ext: "png", highlight: true },
  { id: "restart", title: l("AWS re/Start Graduate", "Lulusan AWS re/Start"), issuer: "AWS · Orbit Future Academy", date: l("Sep 2026", "Sep 2026"), cat: "cloud", file: "aws-restart", highlight: true },
  { id: "secchamp", title: l("AWS Security Champion: Badge Assessment", "AWS Security Champion: Badge Assessment"), issuer: "AWS Training & Certification", date: l("Jul 2026", "Jul 2026"), cat: "security", file: "aws-security-champion" },
  { id: "cspm", title: l("Automating Cloud Security Posture Management on AWS", "Automating Cloud Security Posture Management on AWS"), issuer: "AWS Training & Certification", date: l("Jul 2026", "Jul 2026"), cat: "security", file: "aws-automating-cspm" },
  { id: "smb", title: l("Cybersecurity for Small Business Owners", "Cybersecurity for Small Business Owners"), issuer: "AWS Training & Certification", date: l("Jul 2026", "Jul 2026"), cat: "security", file: "aws-cybersecurity-smb" },
  { id: "cpe", title: l("AWS Cloud Practitioner Essentials", "AWS Cloud Practitioner Essentials"), issuer: "AWS Training & Certification", date: l("Jul 2026", "Jul 2026"), cat: "cloud", file: "aws-cloud-practitioner-essentials" },
  { id: "te", title: l("AWS Technical Essentials", "AWS Technical Essentials"), issuer: "AWS Training & Certification", date: l("Aug 2026", "Agu 2026"), cat: "cloud", file: "aws-technical-essentials" },
  { id: "educate", title: l("AWS Educate: Introduction to Generative AI", "AWS Educate: Introduction to Generative AI"), issuer: "AWS Educate", date: l("Oct 2026", "Okt 2026"), cat: "ai", file: "aws-educate-generative-ai", ext: "png" },
  { id: "scc", title: l("Mitigate Threats and Vulnerabilities with Security Command Center", "Mitigate Threats and Vulnerabilities with Security Command Center"), issuer: "Google Cloud · Intermediate Skill Badge", date: l("Jul 2026", "Jul 2026"), cat: "security", file: "google-cloud-security-command-center", ext: "png" },
  { id: "gcp", title: l("The Basics of Google Cloud Compute", "The Basics of Google Cloud Compute"), issuer: "Google Cloud · Foundational Skill Badge", date: l("Jul 2026", "Jul 2026"), cat: "cloud", file: "google-cloud-compute-basics", ext: "png" },
  { id: "gemini-app", title: l("Create Your First Gemini Application", "Create Your First Gemini Application"), issuer: "Google Cloud · Introductory Skill Badge", date: l("Jul 2026", "Jul 2026"), cat: "ai", file: "google-cloud-gemini-application", ext: "png" },
  { id: "gemini", title: l("Gemini Certified Student (University)", "Gemini Certified Student (University)"), issuer: "Google for Education", date: l("2026 · valid through 2029", "2026 · berlaku hingga 2029"), cat: "ai", file: "google-gemini-certified-student" },
  { id: "ibm3", title: l("Data Classification and Summarization Using IBM Granite", "Data Classification and Summarization Using IBM Granite"), issuer: "IBM SkillsBuild", date: l("Jul 2025", "Jul 2025"), cat: "ai", file: "ibm-classification-summarization-granite" },
  { id: "ibm1", title: l("Classifying Data Using IBM Granite", "Classifying Data Using IBM Granite"), issuer: "IBM SkillsBuild", date: l("Jul 2025", "Jul 2025"), cat: "ai", file: "ibm-classifying-granite" },
  { id: "ibm2", title: l("Summarizing Data Using IBM Granite", "Summarizing Data Using IBM Granite"), issuer: "IBM SkillsBuild", date: l("Jul 2025", "Jul 2025"), cat: "ai", file: "ibm-summarizing-granite" },
  { id: "sic", title: l("Samsung Innovation Campus Batch 6: Logic Test", "Samsung Innovation Campus Batch 6: Logic Test"), issuer: "Hacktiv8 Indonesia", date: l("Dec 2024", "Des 2024"), cat: "dev", file: "samsung-innovation-campus-6" },
  { id: "cpp", title: l("Free Class: C++ Programming (Batch 5)", "Free Class: Pemrograman C++ (Batch 5)"), issuer: "Dilesin Academy", date: l("Sep 2024", "Sep 2024"), cat: "dev", file: "dilesin-cpp" },
  { id: "bigcamp", title: l("Committee, Informatics Big Camp 2025", "Panitia, Informatics Big Camp 2025"), issuer: "UNESA · Faculty of Engineering", date: l("Jun 2025", "Jun 2025"), cat: "campus", file: "unesa-informatics-big-camp-2025" },
  { id: "lkmm", title: l("Committee, LKMM Pra-TD Informatika 2025", "Panitia, LKMM Pra-TD Informatika 2025"), issuer: "UNESA · Faculty of Engineering", date: l("Nov 2025", "Nov 2025"), cat: "campus", file: "unesa-lkmm-pra-td-2025" },
  { id: "ameliorer", title: l("Participant, Ameliorer 2024", "Peserta, Ameliorer 2024"), issuer: "UNESA · Faculty of Engineering", date: l("Sep–Nov 2024", "Sep–Nov 2024"), cat: "campus", file: "unesa-ameliorer-2024" },
  { id: "nextstep", title: l("Participant, Next Step Engineering Career 2026", "Peserta, Next Step Engineering Career 2026"), issuer: "BEM FT UNESA", date: l("Nov 2026", "Nov 2026"), cat: "campus", file: "unesa-next-step-engineering-career-2026" },
  { id: "studyabroad", title: l("Study Abroad Webinar Participant", "Peserta Webinar Study Abroad"), issuer: "Online webinar", date: l("Jul 2026", "Jul 2026"), cat: "campus", file: "study-abroad-webinar-2026" },
];

export const learning: L[] = [
  l("Dicoding: Belajar Dasar Cloud dan Gen AI di AWS", "Dicoding: Belajar Dasar Cloud dan Gen AI di AWS"),
  l("Dicoding: Spec-Driven Development dengan Kiro", "Dicoding: Spec-Driven Development dengan Kiro"),
  l("TryHackMe: Defensive Security Intro, Search Skills", "TryHackMe: Defensive Security Intro, Search Skills"),
  l("Cisco Networking & Digital Security (Firewall Concepts and Configuration)", "Cisco Networking & Keamanan Digital (Konsep dan Konfigurasi Firewall)"),
];

export type Timeline = { role: L; org: string; period: L; points: L[] };

export const experience: Timeline[] = [
  {
    role: l("Junior Staff, Community Social Division", "Staff Muda, Divisi Sosial Masyarakat"),
    org: "HMTI UNESA",
    period: l("Jul 2025 – Apr 2026", "Jul 2025 – Apr 2026"),
    points: [
      l("Served on the organizing committees of Logicodix, X-Project, Blood Donation, Amiliorer, and Informatic Sport Cup.",
        "Menjadi panitia Logicodix, X-Project, Donor Darah, Amiliorer, dan Informatic Sport Cup."),
      l("Took on different roles across programs: secretary, publicist, equipment, and health.",
        "Mengambil peran berbeda di tiap program: sekretaris, publikasi, perlengkapan, dan kesehatan."),
    ],
  },
  {
    role: l("Member", "Anggota"),
    org: "Google Developer Groups on Campus",
    period: l("2025", "2025"),
    points: [
      l("Joined cloud computing and web development learning programs.",
        "Mengikuti program belajar cloud computing dan pengembangan web."),
    ],
  },
  {
    role: l("Treasurer", "Bendahara"),
    org: "Karang Taruna",
    period: l("2024 – Present", "2024 – Sekarang"),
    points: [
      l("Managed budgets and recorded income and expenses accurately.",
        "Mengelola anggaran serta mencatat pemasukan dan pengeluaran secara akurat."),
      l("Prepared periodic financial reports for transparent accountability.",
        "Menyusun laporan keuangan berkala untuk akuntabilitas yang transparan."),
    ],
  },
  {
    role: l("Part-Time Store Crew", "Part-Time Store Crew"),
    org: "NICESO, Surabaya",
    period: l("Nov 2024 – Present", "Nov 2024 – Sekarang"),
    points: [
      l("Helped customers, managed product displays and restocking, and kept the store running smoothly with the team.",
        "Melayani pelanggan, mengelola display dan stok produk, serta menjaga operasional toko bersama tim."),
    ],
  },
];

export const education = [
  {
    school: "Universitas Negeri Surabaya (UNESA)",
    program: l("B.Eng. in Informatics Engineering", "S1 Teknik Informatika"),
    period: l("Aug 2024 – Present", "Agu 2024 – Sekarang"),
    note: l("GPA 3.88 / 4.00", "IPK 3.88 / 4.00"),
    courses: l(
      "Data Structures, Basic Programming, Object-Oriented Programming, Database Systems, Computer Networks, Digital Security, Big Data",
      "Struktur Data, Pemrograman Dasar, Pemrograman Berorientasi Objek, Sistem Basis Data, Jaringan Komputer, Keamanan Digital, Big Data"
    ),
  },
  {
    school: "SMA Negeri 1 Menganti",
    program: l("Mathematics and Science (MIPA)", "Matematika dan Ilmu Pengetahuan Alam (MIPA)"),
    period: l("Jul 2021 – May 2024", "Jul 2021 – Mei 2024"),
    note: l("", ""),
    courses: l("", ""),
  },
];

export const ui = {
  nav: {
    about: l("About", "Tentang"),
    skills: l("Skills", "Skill"),
    projects: l("Projects", "Proyek"),
    certs: l("Certificates", "Sertifikat"),
    experience: l("Experience", "Pengalaman"),
    contact: l("Contact", "Kontak"),
  },
  hero: {
    cta1: l("View projects", "Lihat proyek"),
    cta2: l("Download CV", "Unduh CV"),
  },
  sections: {
    about: l("About me", "Tentang saya"),
    skills: l("Technical skills", "Keahlian teknis"),
    projects: l("Selected projects", "Proyek pilihan"),
    certs: l("Certificates & badges", "Sertifikat & badge"),
    experience: l("Experience & leadership", "Pengalaman & kepemimpinan"),
    education: l("Education", "Pendidikan"),
    contact: l("Let's talk", "Mari terhubung"),
  },
  misc: {
    featured: l("Featured", "Unggulan"),
    competencies: l("Core competencies", "Kompetensi inti"),
    languages: l("Languages", "Bahasa"),
    learning: l("Additional learning", "Pembelajaran tambahan"),
    openPdf: l("Open PDF", "Buka PDF"),
    close: l("Close", "Tutup"),
    menu: l("Open menu", "Buka menu"),
    noFile: l("Verify on Credly", "Verifikasi di Credly"),
    viewOnCredly: l("All badges on Credly", "Semua badge di Credly"),
    repo: l("Repository", "Repositori"),
    demo: l("Live demo", "Demo"),
    coursework: l("Relevant coursework", "Mata kuliah relevan"),
    contactText: l(
      "Open to internships, volunteering, and collaboration in cybersecurity, DevOps, and web development. Say hi!",
      "Terbuka untuk magang, volunteer, dan kolaborasi di bidang cybersecurity, DevOps, dan pengembangan web. Silakan sapa!"
    ),
    sendEmail: l("Send an email", "Kirim email"),
    built: l("Built with React + TypeScript", "Dibangun dengan React + TypeScript"),
    toTop: l("Back to top", "Kembali ke atas"),
  },
};
