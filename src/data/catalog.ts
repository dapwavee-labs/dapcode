export type ProductStatus = 'released' | 'planned';

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  status: ProductStatus;
  statusLabel: string;
  tone: 'tone-1' | 'tone-2' | 'tone-3' | 'tone-4' | 'tone-5';
  tagline: string;
  summary: string;
  features: string[];
  stack: string[];
  deliverables: string[];
  aiClassification: 'AI-Built Product' | 'AI-Powered Product';
  aiNote: string;
  audience: string;
  metricNumber: string;
  metricLabel: string;
  checkoutUrl: string | null;
  demoUrl: string | null;
  mockupVariant: 'resto' | 'laundry' | 'beauty' | 'barber' | 'store' | 'bakery';
  releaseNote: string;
}

export const PRODUCTS: ProductItem[] = [
  {
    id: 'restoflow',
    name: 'RestoFlow',
    category: 'Restoran & Kuliner',
    status: 'released',
    statusLabel: 'Sudah Dirilis',
    tone: 'tone-1',
    tagline: 'Website restoran dengan menu digital, filter, varian, keranjang, dan WhatsApp ordering.',
    summary:
      'Fondasi storefront restoran modern yang responsif dan siap dikembangkan. Dirancang agar developer dapat mempelajari struktur React/TypeScript yang bersih atau memodifikasinya untuk kebutuhan bisnis kuliner.',
    features: [
      'Menu digital terstruktur berdasarkan kategori',
      'Pencarian dan filter menu secara instan',
      'Varian produk dan catatan pesanan',
      'Keranjang belanja interaktif',
      'Alur pemesanan langsung ke WhatsApp',
      'Desain responsif untuk desktop dan mobile',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    deliverables: [
      'Paket source code lengkap (ZIP)',
      'Struktur folder modular dan mudah dikustomisasi',
      'Dokumentasi instalasi dan penggunaan',
      'Ketentuan lisensi produk',
    ],
    aiClassification: 'AI-Built Product',
    aiNote:
      'Dikembangkan menggunakan AI-driven workflow oleh DapWave. Tidak menggunakan fitur AI aktif di dalam aplikasi.',
    audience: 'Developer, mahasiswa IT, freelancer, dan kebutuhan akhir UMKM restoran.',
    metricNumber: '01',
    metricLabel: 'Produk dirilis · AI-Built',
    checkoutUrl: null,
    demoUrl: null,
    mockupVariant: 'resto',
    releaseNote:
      'Sudah dirilis. Tautan checkout resmi (Lynk.id / BeliSC) dan live demo akan dihubungkan langsung pada halaman ini saat dipublikasikan.',
  },
  {
    id: 'laundryflow',
    name: 'LaundryFlow',
    category: 'Manajemen Operasional',
    status: 'planned',
    statusLabel: 'Perencanaan',
    tone: 'tone-2',
    tagline: 'Aplikasi manajemen laundry dengan fokus pada transaksi, pelanggan, status pesanan, nota, dan laporan.',
    summary:
      'Sedang dalam tahap perencanaan produk oleh DapWave. Akan dirancang untuk alur operasional outlet laundry yang membutuhkan pencatatan rapi tanpa ketergantungan SaaS bulanan.',
    features: [
      'Pencatatan transaksi harian',
      'Data pelanggan terpusat',
      'Pelacakan status pengerjaan pesanan',
      'Cetak dan format nota digital',
      'Ringkasan laporan operasional',
    ],
    stack: ['Ditentukan saat tahap spec'],
    deliverables: ['Source code ZIP (rencana)', 'Dokumentasi penggunaan (rencana)'],
    aiClassification: 'AI-Built Product',
    aiNote: 'Akan dikembangkan melalui AI-first workflow DapWave.',
    audience: 'Developer, freelancer, dan kebutuhan akhir UMKM laundry.',
    metricNumber: '02',
    metricLabel: 'Tahap perencanaan',
    checkoutUrl: null,
    demoUrl: null,
    mockupVariant: 'laundry',
    releaseNote: 'Belum dirilis. Informasi spesifikasi teknis dan jadwal rilis akan diumumkan melalui komunitas Discord DapCode.',
  },
  {
    id: 'beautyflow',
    name: 'BeautyFlow',
    category: 'Katalog & Pemesanan',
    status: 'planned',
    statusLabel: 'Perencanaan',
    tone: 'tone-3',
    tagline: 'Website katalog serta pemesanan kosmetik dan skincare dengan identitas visual editorial.',
    summary:
      'Direncanakan sebagai storefront katalog kecantikan dengan fokus pada presentasi produk, varian shade/ukuran, dan alur pemesanan yang jelas.',
    features: [
      'Katalog kosmetik dan skincare',
      'Kategori & filter jenis produk',
      'Halaman detail produk dan varian',
      'Alur pemesanan terstruktur',
    ],
    stack: ['Ditentukan saat tahap spec'],
    deliverables: ['Source code ZIP (rencana)', 'Dokumentasi penggunaan (rencana)'],
    aiClassification: 'AI-Built Product',
    aiNote: 'Akan dikembangkan melalui AI-first workflow DapWave.',
    audience: 'Developer, agency, dan kebutuhan akhir brand kecantikan.',
    metricNumber: '03',
    metricLabel: 'Tahap perencanaan',
    checkoutUrl: null,
    demoUrl: null,
    mockupVariant: 'beauty',
    releaseNote: 'Belum dirilis. Desain dan fitur akhir akan berbeda sesuai karakter industri kecantikan.',
  },
  {
    id: 'barberflow',
    name: 'BarberFlow',
    category: 'Jasa & Booking',
    status: 'planned',
    statusLabel: 'Perencanaan',
    tone: 'tone-4',
    tagline: 'Website layanan barbershop dan salon dengan sistem permintaan booking.',
    summary:
      'Direncanakan untuk membantu developer membangun website layanan jasa grooming dan salon dengan tampilan daftar layanan, estimasi durasi, dan permintaan jadwal.',
    features: [
      'Daftar layanan dan tarif',
      'Profil kapster / stylist',
      'Formulir permintaan booking',
      'Desain responsif mobile-first',
    ],
    stack: ['Ditentukan saat tahap spec'],
    deliverables: ['Source code ZIP (rencana)', 'Dokumentasi penggunaan (rencana)'],
    aiClassification: 'AI-Built Product',
    aiNote: 'Akan dikembangkan melalui AI-first workflow DapWave.',
    audience: 'Developer, freelancer, dan kebutuhan akhir barbershop/salon.',
    metricNumber: '04',
    metricLabel: 'Tahap perencanaan',
    checkoutUrl: null,
    demoUrl: null,
    mockupVariant: 'barber',
    releaseNote: 'Belum dirilis. Sedang dalam tahap pemetaan kebutuhan bisnis nyata.',
  },
  {
    id: 'storeflow',
    name: 'StoreFlow',
    category: 'Retail & Inventori',
    status: 'planned',
    statusLabel: 'Perencanaan',
    tone: 'tone-5',
    tagline: 'Website atau aplikasi untuk kebutuhan katalog dan operasional toko retail.',
    summary:
      'Rencana produk untuk membantu toko retail mengelola tampilan produk dan kebutuhan operasional dasar dengan arsitektur kode yang mudah dikembangkan.',
    features: [
      'Katalog produk retail',
      'Kategori & pencarian cepat',
      'Ringkasan operasional toko',
      'Struktur mudah diperluas',
    ],
    stack: ['Ditentukan saat tahap spec'],
    deliverables: ['Source code ZIP (rencana)', 'Dokumentasi penggunaan (rencana)'],
    aiClassification: 'AI-Built Product',
    aiNote: 'Akan dikembangkan melalui AI-first workflow DapWave.',
    audience: 'Developer, agency, dan kebutuhan akhir toko retail.',
    metricNumber: '05',
    metricLabel: 'Tahap perencanaan',
    checkoutUrl: null,
    demoUrl: null,
    mockupVariant: 'store',
    releaseNote: 'Belum dirilis. Termasuk dalam roadmap perluasan katalog DapCode.',
  },
  {
    id: 'bakeryflow',
    name: 'BakeryFlow',
    category: 'Kuliner & Pre-Order',
    status: 'planned',
    statusLabel: 'Perencanaan',
    tone: 'tone-3',
    tagline: 'Website bakery dengan katalog produk dan sistem pre-order.',
    summary:
      'Rencana produk khusus usaha bakery dan kue rumahan dengan penekanan pada katalog visual dan alur permintaan pre-order yang rapi.',
    features: [
      'Katalog roti, kue, dan hampers',
      'Informasi jadwal pre-order',
      'Form permintaan pesanan',
      'Optimasi tampilan mobile',
    ],
    stack: ['Ditentukan saat tahap spec'],
    deliverables: ['Source code ZIP (rencana)', 'Dokumentasi penggunaan (rencana)'],
    aiClassification: 'AI-Built Product',
    aiNote: 'Akan dikembangkan melalui AI-first workflow DapWave.',
    audience: 'Developer, freelancer, dan kebutuhan akhir usaha bakery.',
    metricNumber: '06',
    metricLabel: 'Tahap perencanaan',
    checkoutUrl: null,
    demoUrl: null,
    mockupVariant: 'bakery',
    releaseNote: 'Belum dirilis. Akan dirancang dengan visual tersendiri dari RestoFlow.',
  },
];

export const ECOSYSTEM_PLATES = [
  {
    id: 'restoflow',
    name: 'Resto',
    product: 'RestoFlow',
    status: 'Dirilis',
    detail: 'Menu & WA Ordering',
    tone: 'tone-1',
    variant: 'resto' as const,
  },
  {
    id: 'laundryflow',
    name: 'Laundry',
    product: 'LaundryFlow',
    status: 'Rencana',
    detail: 'Transaksi & Nota',
    tone: 'tone-2',
    variant: 'laundry' as const,
  },
  {
    id: 'beautyflow',
    name: 'Beauty',
    product: 'BeautyFlow',
    status: 'Rencana',
    detail: 'Katalog Skincare',
    tone: 'tone-3',
    variant: 'beauty' as const,
  },
  {
    id: 'barberflow',
    name: 'Barber',
    product: 'BarberFlow',
    status: 'Rencana',
    detail: 'Permintaan Booking',
    tone: 'tone-4',
    variant: 'barber' as const,
  },
  {
    id: 'storeflow',
    name: 'Retail',
    product: 'StoreFlow · BakeryFlow',
    status: 'Rencana',
    detail: 'Toko & Pre-Order',
    tone: 'tone-5',
    variant: 'store' as const,
  },
];

export const PROCESS_STEPS = [
  {
    time: 'Tahap 01',
    title: 'Idea & AI Planning',
    text: 'Riset kebutuhan industri nyata, penentuan scope fitur, dan penyusunan PRD bersama AI coding agents.',
  },
  {
    time: 'Tahap 02',
    title: 'AI Design & Build',
    text: 'Perancangan UI/UX editorial dan penulisan source code modular dengan pendekatan vibe coding terstruktur.',
  },
  {
    time: 'Tahap 03',
    title: 'Human Review & QA',
    text: 'Founder memeriksa fungsi, keamanan dasar, responsivitas, dan kualitas visual sebelum produk disetujui.',
  },
  {
    time: 'Tahap 04',
    title: 'Product Release',
    text: 'Penyusunan dokumentasi, pengemasan source code ZIP, lalu publikasi melalui storefront DapCode.',
  },
];

export const TRANSPARENCY_BARS = [
  { label: 'RestoFlow (Status Rilis)', value: '100%', note: 'Sudah dirilis', tone: 'tone-1' },
  { label: 'Source Code + Dokumentasi', value: '100%', note: 'Standar paket rilis', tone: 'tone-5' },
  { label: 'LaundryFlow (Roadmap)', value: '20%', note: 'Tahap perencanaan', tone: 'tone-2' },
  { label: 'BeautyFlow & BarberFlow', value: '15%', note: 'Tahap perencanaan', tone: 'tone-3' },
  { label: 'StoreFlow & BakeryFlow', value: '10%', note: 'Tahap perencanaan', tone: 'tone-4' },
];

export const PRINCIPLES = [
  {
    text: 'Bukan platform pembuat website otomatis dan bukan SaaS berlangganan bulanan.',
    tag: 'Model Bisnis',
  },
  {
    text: 'DapWave merancang dan membangun produk. DapCode mendistribusikannya ke developer dan bisnis.',
    tag: 'Ekosistem',
  },
  {
    text: 'AI-Built bukan berarti AI-Powered. Kami tidak mengklaim fitur AI jika AI hanya dipakai saat produksi.',
    tag: 'Transparansi',
  },
  {
    text: 'Setiap produk memiliki kebutuhan teknis dan identitas visual berbeda sesuai industrinya.',
    tag: 'Kualitas Desain',
  },
  {
    text: 'Pembeli source code berbeda dengan pengguna akhir. Kode ditulis agar mudah dipelajari dan dikembangkan.',
    tag: 'Arsitektur',
  },
  {
    text: 'Komunitas Discord melengkapi update dan diskusi, bukan menggantikan dokumentasi produk.',
    tag: 'Komunitas',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'Apa perbedaan antara DapCode dan DapWave?',
    a: 'DapWave adalah AI-powered development studio yang merencanakan, mendesain, membangun, menguji, dan mendokumentasikan produk. DapCode adalah marketplace dan distribution brand tempat katalog, detail produk, informasi lisensi, dan komunitas dikelola.',
  },
  {
    q: 'Apa perbedaan AI-Built Product dan AI-Powered Product?',
    a: 'AI-Built Product berarti produk dikembangkan menggunakan workflow berbasis AI dan vibe coding oleh DapWave dengan pengawasan manusia. AI-Powered Product berarti ada fitur AI aktif yang berjalan di dalam sistem aplikasinya. RestoFlow saat ini adalah AI-Built Product.',
  },
  {
    q: 'Apakah DapCode menggunakan sistem langganan (SaaS)?',
    a: 'Tidak. DapCode fokus pada penjualan produk digital berupa paket source code ZIP dan dokumentasi yang dapat dikembangkan lebih lanjut sesuai ketentuan lisensi masing-masing produk.',
  },
  {
    q: 'Produk mana saja yang sudah bisa dibeli saat ini?',
    a: 'Untuk tahap awal, hanya RestoFlow (website restoran dengan menu digital, filter, varian, keranjang, dan WhatsApp ordering) yang sudah dirilis. LaundryFlow, BeautyFlow, BarberFlow, StoreFlow, dan BakeryFlow masih dalam tahap perencanaan.',
  },
  {
    q: 'Bagaimana alur pembelian source code di DapCode?',
    a: 'Website DapCode bukan payment gateway mandiri. Pengunjung menjelajahi katalog, membuka detail produk, lalu klik tombol beli untuk diarahkan ke halaman checkout resmi di Lynk.id atau kanal BeliSC saat tautan resmi sudah aktif.',
  },
  {
    q: 'Apakah pembelian sudah termasuk hosting atau pengembangan custom?',
    a: 'Tidak otomatis termasuk. Paket standar berisi source code ZIP dan dokumentasi yang relevan. Jangan ragu memeriksa detail setiap produk dan ketentuan lisensi sebelum membeli.',
  },
  {
    q: 'Apa fungsi komunitas Discord DapCode?',
    a: 'Komunitas Discord digunakan untuk pengumuman produk baru, changelog, update, diskusi developer, bug reports, feedback, dan berbagi hasil pengembangan. Terdapat juga bot DapCode Assistant untuk membantu pengelolaan komunitas.',
  },
];

export const REPO_URL = 'https://github.com/dapwavee-labs/dapcode';
