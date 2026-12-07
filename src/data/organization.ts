import type { LegalDocument, Organization } from "@/types";

/**
 * Identitas & brand core ATTACK.
 * Sumber: docs/planning/00-konteks-lembaga.md (Brand Strategy FGD & Brand Identity — v1.2).
 * Ubah konten di sini, BUKAN di komponen.
 */

const TS = "2026-12-06T00:00:00+07:00";

export const organization: Organization = {
  id: "organization-attack",
  _type: "organization",
  status: "published",
  createdAt: TS,
  updatedAt: TS,
  legalName: "Perkumpulan Aksi Talenta Anti Korupsi",
  shortName: "ATTACK",
  acronymExpansion: "Aksi Talenta Anti Korupsi",
  entityForm: "perkumpulan",
  brandCore: {
    strategicPremise: "Menyerang perilaku korupsi, bukan orang.",
    identityStatement:
      "ATTACK adalah kumpulan Aparatur Negara yang peduli pada peningkatan integritas untuk tata kelola yang lebih baik demi tercapainya kesejahteraan rakyat.",
    positioningStatement:
      "ATTACK adalah wadah aktivitas edukasi publik untuk kepemimpinan bersih, berintegritas, dan anti-korupsi.",
    purpose:
      "Menguatkan literasi publik tentang integritas kepemimpinan dan anti-korupsi agar masyarakat memiliki standar menilai pemimpin.",
    vision:
      "Mendorong lahirnya standar kepemimpinan publik yang bersih, akuntabel, dan berpihak pada rakyat.",
    missions: [
      "Edukasi publik",
      "Alat bantu membaca integritas pemimpin",
      "Kampanye nilai yang non-partisan",
      "Kolaborasi dengan media, akademisi, dan komunitas",
      "Pembentukan budaya anti-korupsi",
    ],
    coreMessage: "Integritas bukan jargon, tetapi standar kepemimpinan publik.",
    brandPromise:
      "Membantu publik memahami, mengenali, dan menuntut integritas kepemimpinan dengan standar jelas, bahasa tegas, mudah dipahami, dan non-partisan.",
    mainStrategy:
      "Mengubah isu anti-korupsi dari wacana elit menjadi standar publik yang mudah dipahami dan dapat digunakan untuk menilai pemimpin.",
    differentiation:
      "ATTACK tidak sekadar anti-korupsi, tetapi menaikkan standar publik terhadap integritas kepemimpinan.",
    closingLine: "Tegas dalam nilai, jernih dalam narasi, dan nyata dalam program.",
    closingStatement:
      "ATTACK bukan sekadar nama sebuah aktivitas. ATTACK adalah ajakan untuk menaikkan standar integritas publik. Ajakan untuk tidak lagi permisif terhadap korupsi. Ajakan untuk menilai pemimpin bukan hanya dari popularitas, tetapi dari akuntabilitas, rekam jejak, komitmen, dan keberpihakan pada rakyat. Karena integritas bukan jargon. Integritas adalah standar kepemimpinan publik.",
  },
  strategicRoles: [
    {
      key: "edukasi_publik",
      number: 1,
      title: "Edukasi Publik",
      description: "Membuat isu integritas mudah dipahami.",
    },
    {
      key: "standar_integritas",
      number: 2,
      title: "Standar Integritas",
      description: "Memberi indikator untuk menilai pemimpin.",
    },
    {
      key: "konsolidasi_warga",
      number: 3,
      title: "Konsolidasi Warga",
      description: "Mendorong tuntutan akuntabilitas.",
    },
  ],
  differentiationBoundaries: [
    "Bukan lembaga penegak hukum",
    "Bukan lembaga investigasi kasus",
    "Bukan alat kampanye politik",
  ],
  values: [
    { title: "Integritas", icon: "shield-check" },
    { title: "Keberanian", icon: "star" },
    { title: "Independensi", icon: "scale" },
    { title: "Akuntabilitas", icon: "user-check" },
    { title: "Edukasi", icon: "book-open" },
    { title: "Kolaborasi", icon: "users" },
  ],
  personality: ["Tegas", "Berani", "Edukatif", "Non-partisan", "Kredibel", "Dekat publik"],
  approach: [
    {
      key: "wisdom",
      title: "Wisdom",
      subtitle: "Kebijaksanaan",
      description: "Nilai moral, keteladanan, dan orientasi kesejahteraan rakyat.",
      icon: "brain",
    },
    {
      key: "science",
      title: "Science",
      subtitle: "Ilmu & Pengetahuan",
      description: "Indikator, data, riset ringan, checklist, dan e-learning.",
      icon: "atom",
    },
    {
      key: "spiritual",
      title: "Spirit",
      subtitle: "Transendental",
      description: "Kesadaran etik, tanggung jawab, dan akhlak kepemimpinan.",
      icon: "heart",
    },
  ],
  guardrails: [
    {
      title: "Independensi Pendanaan",
      description: "Transparan, tidak terikat kepentingan elektoral.",
    },
    { title: "Tidak Endorse", description: "Tidak mendukung tokoh atau partai tertentu." },
    {
      title: "Tidak Serangan Personal",
      description: "Yang diserang: perilaku, sistem, dan budaya korupsi.",
    },
    {
      title: "Berbasis Data & Nilai",
      description: "Pernyataan publik harus berdasar argumen dan kepentingan masyarakat.",
    },
    { title: "Pedoman Kolaborasi", description: "Kerja sama berada dalam koridor edukasi publik." },
    { title: "SOP Pernyataan Publik", description: "Menjaga konsistensi bahasa dan respons isu." },
  ],
  ruleOfEngagement:
    "ATTACK menyerang budaya korupsi, apatisme, dan sikap permisif — bukan menyerang orang atau kelompok.",
  communicationBoundaries: [
    "Tidak menyerang personal",
    "Tidak menjadi alat kampanye politik elektoral",
    "Tidak melakukan framing kebencian terhadap individu atau kelompok",
    "Tidak membuat tuduhan tanpa dasar data dan argumentasi",
    "Tidak menggantikan fungsi lembaga penegak hukum",
    "Tidak memosisikan diri sebagai lembaga investigasi kasus",
    "Tidak kehilangan posisi edukatif, kredibel, dan non-partisan",
  ],
  brandChallenge: {
    publicProblem: "Rendahnya literasi publik dalam menilai integritas pemimpin.",
    problemPoints: [
      "Publik marah setelah kasus terjadi, tetapi belum punya indikator sejak awal.",
      "Budaya permisif masih kuat terhadap penyalahgunaan kekuasaan.",
      "Integritas belum menjadi standar utama dalam menilai pemimpin.",
    ],
    issueTranslation:
      "Korupsi berdampak pada layanan publik, pembangunan, ekonomi, dan kepercayaan warga.",
    impacts: [
      { title: "Layanan publik buruk", description: "Birokrasi tidak responsif." },
      { title: "Anggaran bocor", description: "Pembangunan tidak optimal." },
      { title: "Kesempatan kerja terbatas", description: "Ekonomi warga melemah." },
      { title: "Kepercayaan turun", description: "Apatisme meningkat." },
    ],
  },
  narrativeArchitecture: [
    {
      number: "01",
      title: "Korupsi merusak masa depan",
      description: "Layanan publik buruk, anggaran bocor, pembangunan timpang.",
    },
    {
      number: "02",
      title: "Integritas menyelamatkan pelayanan publik",
      description: "Pemimpin bersih memperbaiki prioritas dan tata kelola.",
    },
    {
      number: "03",
      title: "Warga berhak menuntut pemimpin bersih",
      description: "Publik tidak hanya marah, tetapi ikut mengawasi.",
    },
    {
      number: "04",
      title: "Populer belum tentu berintegritas",
      description: "Rekam jejak dan akuntabilitas harus dibaca sejak awal.",
    },
  ],
  logoMeaning: [
    {
      element: "huruf_a",
      title: "Huruf A",
      description:
        "Melambangkan awal perubahan, aksi nyata, dan semangat memimpin melalui keteladanan.",
    },
    {
      element: "perisai",
      title: "Bentuk Perisai",
      description:
        "Perlindungan nilai integritas, akuntabilitas, dan kepentingan publik dari ancaman korupsi, apatisme, dan permisivitas.",
    },
    {
      element: "garis_diagonal",
      title: "Garis Diagonal Merah",
      description:
        "Simbol serangan terhadap budaya buruk: korupsi, apatisme, dan pembiaran yang merusak sistem.",
    },
    {
      element: "panah_emas",
      title: "Arah Panah Emas",
      description:
        "Menunjukkan arah perubahan ke depan, kemajuan, dan optimisme menuju tata kelola yang bersih dan berintegritas.",
    },
  ],
  history: [
    {
      date: "2026-06-12",
      title: "Nomor Induk Berusaha terbit",
      description:
        "Perkumpulan Aksi Talenta Anti Korupsi terdaftar melalui sistem OSS (NIB 1206260077888).",
    },
  ],
  brandGovernance: [
    {
      level: 1,
      role: "Brand Owner / Pengurus Inti",
      responsibility:
        "Menetapkan arah, nilai, keputusan strategis, dan persetujuan akhir materi strategis.",
    },
    {
      level: 2,
      role: "Brand Guardian / Tim Komunikasi",
      responsibility:
        "Menjaga guideline, mengelola aset resmi, meninjau desain, dan memberi approval operasional.",
    },
    {
      level: 3,
      role: "PIC Program / Event / Partnership",
      responsibility: "Mengajukan kebutuhan materi dan menggunakan template resmi.",
    },
    {
      level: 4,
      role: "Vendor / Mitra / Komunitas",
      responsibility: "Menggunakan brand sesuai brief, file resmi, dan izin yang disetujui.",
    },
  ],
  address: {
    street: "Jl. H. Sinen C1 No. 52",
    village: "Ragunan",
    district: "Pasar Minggu",
    city: "Kota Adm. Jakarta Selatan",
    province: "DKI Jakarta",
    postalCode: "12550",
    country: "Indonesia",
  },
};

export const legalDocuments: LegalDocument[] = [
  {
    id: "legalDocument-nib",
    _type: "legalDocument",
    status: "published",
    createdAt: TS,
    updatedAt: TS,
    type: "nib",
    title: "Nomor Induk Berusaha (NIB)",
    documentNumber: "1206260077888",
    issuedDate: "2026-06-12",
    issuer: "Kementerian Investasi dan Hilirisasi/BKPM melalui sistem OSS",
    description: "KBLI 82302 — Jasa Penyelenggara Event Khusus (Special Event).",
    // Dokumen asli memuat NPWP & nomor telepon → tampilkan metadata saja hingga disetujui.
    disclosure: "metadata_only",
    order: 1,
  },
];
