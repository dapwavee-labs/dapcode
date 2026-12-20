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
  audience: string;
  metricNumber: string;
  metricLabel: string;
  checkoutUrl: string | null;
  demoUrl: string | null;
  mockupVariant: 'resto' | 'laundry' | 'beauty' | 'barber' | 'store' | 'bakery';
  releaseNote: string;
}

export const RESTOFLOW_DEMO_URL = 'https://resto-flow-dapwave.netlify.app';

export const PRODUCTS: ProductItem[] = [
  {
    id: 'restoflow',
    name: 'RestoFlow',
    category: 'Restoran & Kuliner',
    status: 'released',
    statusLabel: 'Sudah Dirilis',
    tone: 'tone-1',
    tagline: 'Website restoran modern (demo: Sore & Saji) dengan menu digital, pencarian, varian, keranjang, dan WhatsApp ordering.',
    summary:
      'Produk rilis pertama dari katalog DapCode. Dibangun dengan struktur modular agar mudah dipelajari developer maupun dikustomisasi menjadi website pemesanan restoran sungguhan.',
    features: [
      'Landing & menu favorit (Nasi Ayam Rempah, Soto, Mie Godog, dll.)',
      'Pencarian menu instan & filter kategori (Makanan, Camilan, Minuman, Dessert)',
      'Modal kustomisasi varian pedas, add-on, & catatan pesanan',
      'Status stok habis (disabled state) pada kartu menu',
      'Slide-over keranjang belanja & kalkulasi otomatis',
      'Checkout langsung ke WhatsApp dengan format pesanan rapi',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    deliverables: [
      'Paket source code lengkap (ZIP)',
      'Struktur folder modular siap kustomisasi',
      'Dokumentasi instalasi & penggunaan',
      'Akses tercatat di Dashboard Customer setelah verifikasi',
    ],
    audience: 'Developer, mahasiswa IT, freelancer, agency, dan kebutuhan akhir UMKM restoran.',
    metricNumber: '01',
    metricLabel: 'Sudah dirilis · Live demo aktif',
    checkoutUrl: null,
    demoUrl: RESTOFLOW_DEMO_URL,
    mockupVariant: 'resto',
    releaseNote:
      'Live demo aktif. Setelah pembayaran via Lynk.id terverifikasi sesuai email akunmu, akses source code RestoFlow akan muncul di Dashboard Customer.',
  },
  {
    id: 'laundryflow',
    name: 'LaundryFlow',
    category: 'Manajemen Operasional',
    status: 'planned',
    statusLabel: 'Segera Hadir',
    tone: 'tone-2',
    tagline: 'Aplikasi manajemen laundry dengan fokus pada transaksi, pelanggan, status pesanan, nota, dan laporan.',
    summary:
      'Sedang dalam tahap pengembangan dan perencanaan katalog. Dirancang untuk operasional outlet laundry tanpa biaya langganan SaaS bulanan.',
    features: [
      'Pencatatan transaksi harian',
      'Data pelanggan terpusat',
      'Pelacakan status pesanan',
      'Format nota digital',
      'Ringkasan laporan operasional',
    ],
    stack: ['Akan diumumkan saat rilis'],
    deliverables: ['Source code ZIP', 'Dokumentasi penggunaan'],
    audience: 'Developer, freelancer, dan kebutuhan akhir UMKM laundry.',
    metricNumber: '02',
    metricLabel: 'Dalam perencanaan',
    checkoutUrl: null,
    demoUrl: null,
    mockupVariant: 'laundry',
    releaseNote: 'Belum dirilis. Akan tampil lengkap dengan live demo begitu siap dipublikasikan.',
  },
  {
    id: 'beautyflow',
    name: 'BeautyFlow',
    category: 'Katalog & Pemesanan',
    status: 'planned',
    statusLabel: 'Segera Hadir',
    tone: 'tone-3',
    tagline: 'Website katalog serta pemesanan kosmetik dan skincare dengan identitas visual editorial.',
    summary:
      'Konsep storefront kecantikan yang menonjolkan presentasi produk, varian shade/ukuran, dan alur pemesanan yang bersih.',
    features: [
      'Katalog kosmetik dan skincare',
      'Kategori & filter jenis produk',
      'Halaman detail produk dan varian',
      'Alur pemesanan terstruktur',
    ],
    stack: ['Akan diumumkan saat rilis'],
    deliverables: ['Source code ZIP', 'Dokumentasi penggunaan'],
    audience: 'Developer, agency, dan brand kecantikan.',
    metricNumber: '03',
    metricLabel: 'Dalam perencanaan',
    checkoutUrl: null,
    demoUrl: null,
    mockupVariant: 'beauty',
    releaseNote: 'Belum dirilis. Desain dan fitur akhir akan disesuaikan khusus industri kecantikan.',
  },
  {
    id: 'barberflow',
    name: 'BarberFlow',
    category: 'Jasa & Booking',
    status: 'planned',
    statusLabel: 'Segera Hadir',
    tone: 'tone-4',
    tagline: 'Website layanan barbershop dan salon dengan sistem permintaan booking.',
    summary:
      'Dirancang untuk membantu developer membangun website barbershop atau salon dengan daftar layanan, profil stylist, dan form permintaan jadwal.',
    features: [
      'Daftar layanan dan tarif',
      'Profil kapster / stylist',
      'Formulir permintaan booking',
      'Desain responsif mobile-first',
    ],
    stack: ['Akan diumumkan saat rilis'],
    deliverables: ['Source code ZIP', 'Dokumentasi penggunaan'],
    audience: 'Developer, freelancer, dan bisnis barbershop/salon.',
    metricNumber: '04',
    metricLabel: 'Dalam perencanaan',
    checkoutUrl: null,
    demoUrl: null,
    mockupVariant: 'barber',
    releaseNote: 'Belum dirilis. Sedang dalam pemetaan fitur dan desain.',
  },
  {
    id: 'storeflow',
    name: 'StoreFlow',
    category: 'Retail & Katalog',
    status: 'planned',
    statusLabel: 'Segera Hadir',
    tone: 'tone-5',
    tagline: 'Website atau aplikasi untuk kebutuhan katalog dan operasional toko retail.',
    summary:
      'Rencana produk untuk membantu toko retail mengelola tampilan produk dan kebutuhan operasional dasar dengan arsitektur kode modular.',
    features: [
      'Katalog produk retail',
      'Kategori & pencarian cepat',
      'Ringkasan operasional toko',
      'Struktur mudah diperluas',
    ],
    stack: ['Akan diumumkan saat rilis'],
    deliverables: ['Source code ZIP', 'Dokumentasi penggunaan'],
    audience: 'Developer, agency, dan toko retail.',
    metricNumber: '05',
    metricLabel: 'Dalam perencanaan',
    checkoutUrl: null,
    demoUrl: null,
    mockupVariant: 'store',
    releaseNote: 'Belum dirilis. Termasuk dalam roadmap katalog DapCode.',
  },
  {
    id: 'bakeryflow',
    name: 'BakeryFlow',
    category: 'Kuliner & Pre-Order',
    status: 'planned',
    statusLabel: 'Segera Hadir',
    tone: 'tone-3',
    tagline: 'Website bakery dengan katalog produk dan sistem pre-order.',
    summary:
      'Konsep produk khusus usaha bakery dan kue rumahan dengan katalog visual dan alur permintaan pre-order.',
    features: [
      'Katalog roti, kue, dan hampers',
      'Informasi jadwal pre-order',
      'Form permintaan pesanan',
      'Optimasi tampilan mobile',
    ],
    stack: ['Akan diumumkan saat rilis'],
    deliverables: ['Source code ZIP', 'Dokumentasi penggunaan'],
    audience: 'Developer, freelancer, dan usaha bakery.',
    metricNumber: '06',
    metricLabel: 'Dalam perencanaan',
    checkoutUrl: null,
    demoUrl: null,
    mockupVariant: 'bakery',
    releaseNote: 'Belum dirilis. Akan memiliki identitas visual tersendiri.',
  },
];

export const ECOSYSTEM_PLATES = [
  { id: 'restoflow', name: 'Resto', product: 'RestoFlow', status: 'Dirilis', detail: 'Menu & WA Ordering', tone: 'tone-1' },
  { id: 'laundryflow', name: 'Laundry', product: 'LaundryFlow', status: 'Segera', detail: 'Transaksi & Nota', tone: 'tone-2' },
  { id: 'beautyflow', name: 'Beauty', product: 'BeautyFlow', status: 'Segera', detail: 'Katalog Skincare', tone: 'tone-3' },
  { id: 'barberflow', name: 'Barber', product: 'BarberFlow', status: 'Segera', detail: 'Permintaan Booking', tone: 'tone-4' },
  { id: 'storeflow', name: 'Retail', product: 'StoreFlow · BakeryFlow', status: 'Segera', detail: 'Toko & Pre-Order', tone: 'tone-5' },
];

export const PURCHASE_STEPS = [
  {
    time: 'Langkah 01',
    title: 'Buat Akun / Masuk',
    text: 'Daftar atau login menggunakan akun Google maupun email & password pilihanmu di DapCode.',
  },
  {
    time: 'Langkah 02',
    title: 'Checkout via Lynk.id',
    text: 'Pilih produk di katalog, lalu lakukan pembayaran melalui halaman checkout resmi Lynk.id.',
  },
  {
    time: 'Langkah 03',
    title: 'Verifikasi Email & Link ID',
    text: 'Transaksi dicocokkan dengan email akun dan link ID pembayaran melalui sistem verifikasi & Admin Panel.',
  },
  {
    time: 'Langkah 04',
    title: 'Akses di Dashboard',
    text: 'Setelah terverifikasi, semua produk yang sudah kamu beli tampil dan bisa diakses dari Dashboard Customer.',
  },
];

export const PRINCIPLES = [
  { text: 'Sekali beli source code ZIP + dokumentasi, bukan langganan bulanan.', tag: 'Model Produk' },
  { text: 'Setiap produk punya identitas visual dan fitur sesuai kebutuhan industrinya.', tag: 'Kualitas Desain' },
  { text: 'Akun Google atau Email/Password untuk menyimpan daftar produk yang sudah dibeli.', tag: 'Dashboard Customer' },
  { text: 'Verifikasi pembayaran Lynk.id terhubung dengan email pembeli dan Admin Panel.', tag: 'Verifikasi' },
  { text: 'Live demo asli tersedia agar kamu bisa mencoba produk sebelum membeli.', tag: 'Transparansi' },
  { text: 'Struktur kode rapi, modular, dan mudah dikustomisasi untuk proyek klien.', tag: 'Developer First' },
];

export const FAQ_ITEMS = [
  {
    q: 'Apakah saya perlu membuat akun sebelum membeli produk?',
    a: 'Ya, akun DapCode (login dengan Google atau email & password) digunakan agar setiap pembelian yang sudah diverifikasi lewat Lynk.id otomatis tercatat dan bisa kamu akses kapan saja dari Dashboard Customer.',
  },
  {
    q: 'Bagaimana proses verifikasi pembayaran Lynk.id?',
    a: 'Setelah checkout di Lynk.id, email akunmu dan link ID / bukti transaksi akan dicocokkan melalui Admin Panel. Begitu terverifikasi, produk langsung muncul di daftar pembelian pada Dashboard Customer.',
  },
  {
    q: 'Produk mana saja yang sudah dirilis saat ini?',
    a: 'RestoFlow sudah dirilis dan memiliki live demo aktif. Produk berikutnya — LaundryFlow, BeautyFlow, BarberFlow, StoreFlow, dan BakeryFlow — sedang disiapkan secara bertahap.',
  },
  {
    q: 'Apakah DapCode menggunakan sistem langganan bulanan?',
    a: 'Tidak. DapCode menjual produk digital berupa source code yang dapat dipelajari dan dikembangkan lebih lanjut sesuai ketentuan lisensi masing-masing produk.',
  },
  {
    q: 'Apakah pembelian sudah termasuk hosting atau custom development?',
    a: 'Tidak otomatis termasuk. Paket standar berisi source code ZIP dan dokumentasi penggunaan sesuai keterangan di halaman detail produk.',
  },
];
