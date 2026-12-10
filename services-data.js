// imm.creates — shared pricing/services data used by layanan.html
var WHATSAPP_NUMBER = '6287888865680';

var SERVICE_PACKAGES = [
  {
    id: 'landing-page',
    name: 'Landing Page Sales Turbo',
    tagline: 'Satu halaman fokus yang mengarahkan pengunjung ke chat WhatsApp',
    bestFor: 'Satu produk atau penawaran yang dipromosikan lewat iklan Instagram/TikTok atau chat WhatsApp.',
    badge: 'Paling Cepat Siap',
    price: 999000,
    duration: '3 - 4 Hari Kerja',
    minDays: 3,
    maxDays: 4,
    popular: false,
    features: [
      { text: '1 Halaman Responsif Custom (Desktop & Mobile)', included: true, highlight: true },
      { text: 'Struktur Copywriting Persuasif & Hook Jualan', included: true, highlight: true },
      { text: 'Tombol 1-Click WhatsApp Booking / Order Otomatis', included: true, highlight: true },
      { text: 'Optimasi Gambar (WebP) & Kode Ringan', included: true },
      { text: 'Gratis Domain .my.id + SSL & Hosting 1 Tahun', included: true, highlight: true },
      { text: 'Integrasi Meta Pixel & Google Analytics', included: true },
      { text: 'Halaman Tambahan / Blog Multi-halaman', included: false },
      { text: 'Sistem Pembayaran Payment Gateway Otomatis', included: false }
    ]
  },
  {
    id: 'company-profile',
    name: 'Company Profile Bisnis PRO',
    tagline: 'Tingkatkan kredibilitas & trust brand perusahaan',
    bestFor: 'Usaha yang butuh profil lengkap beberapa halaman agar tampak kredibel saat dicari di Google.',
    badge: 'Paket Rekomendasi',
    price: 1850000,
    duration: '5 - 7 Hari Kerja',
    minDays: 5,
    maxDays: 7,
    popular: true,
    features: [
      { text: 'Hingga 5 Halaman Custom (Home, About, Layanan, Portofolio, Kontak)', included: true, highlight: true },
      { text: 'Desain UI/UX Eksklusif sesuai Brand Identity', included: true, highlight: true },
      { text: 'Struktur SEO On-Page Dasar (judul, deskripsi, struktur heading)', included: true, highlight: true },
      { text: 'Gratis Domain .com (1 Tahun) + SSL & Hosting', included: true, highlight: true },
      { text: 'Katalog Layanan & Showcase Galeri Dinamis', included: true },
      { text: 'Formulir Kontak & Permintaan Penawaran Terhubung ke Email/WA', included: true },
      { text: 'Integrasi Google Maps, FAQ Interaktif, & Testimonial Slider', included: true },
      { text: 'Gratis Email Bisnis (nama@perusahaan.com)', included: true }
    ]
  },
  {
    id: 'ecommerce-catalog',
    name: 'E-Commerce & Katalog Digital',
    tagline: 'Katalog produk modern dengan alur belanja anti-ribet, dibangun di atas sistem teruji',
    bestFor: 'Toko dengan banyak produk yang menerima pesanan lewat WhatsApp.',
    badge: 'Fitur Paling Lengkap',
    price: 4000000,
    duration: '6 - 9 Hari Kerja',
    minDays: 6,
    maxDays: 9,
    popular: false,
    features: [
      { text: 'Input & Setup Katalog Produk (Hingga 50 Produk Awal Diinputkan)', included: true, highlight: true },
      { text: 'Penyesuaian Tampilan Sesuai Warna, Logo & Identitas Brand', included: true, highlight: true },
      { text: 'Sistem Keranjang Belanja & Checkout WhatsApp Otomatis', included: true, highlight: true },
      { text: 'Gratis Domain .com + SSL & Hosting Server Aktif 1 Tahun', included: true, highlight: true }
    ],
    note: 'Butuh pembayaran otomatis (QRIS/VA/E-Wallet) atau panel admin kelola stok? Tambah sesuai kebutuhanmu di kalkulator di bawah.'
  },
  {
    id: 'custom-webapp',
    name: 'Custom Web Application',
    tagline: 'Solusi sistem & aplikasi kustom untuk alur kerja unik',
    bestFor: 'Kebutuhan sistem khusus, misalnya login pengguna, dasbor, atau database.',
    badge: 'Enterprise / Custom',
    contactOnly: true,
    duration: 'Estimasi Disesuaikan Brief & Kompleksitas',
    popular: false,
    features: [
      { text: 'Fullstack Custom Development (React/Next.js + Node/Database)', included: true, highlight: true },
      { text: 'Gratis Domain .com + SSL & Hosting Cloud/VPS 1 Tahun', included: true, highlight: true },
      { text: 'Sistem Autentikasi Pengguna & Role Based Access', included: true },
      { text: 'Integrasi Database Cloud Real-time & API Eksternal', included: true, highlight: true },
      { text: 'Dasbor Analitik & Laporan Interaktif', included: true },
      { text: 'Arsitektur Scalable & Keamanan Data Enkripsi', included: true }
    ]
  }
];

var SERVICE_ADDONS = [
  {
    id: 'addon-payment-gateway',
    name: 'Integrasi Payment Gateway (QRIS, VA Bank, E-Wallet)',
    price: 2200000,
    description: 'Setup akun merchant, integrasi Midtrans/Xendit Snap API, sinkronisasi status pembayaran otomatis ke sistem pesanan, plus testing skenario sukses/gagal/pending. Biaya transaksi per pembayaran (± Rp1.500 - 1,5% tergantung provider) ditanggung terpisah oleh pemilik toko, di luar biaya jasa ini.',
    minDays: 3,
    maxDays: 5,
    addsToTimeline: true,
    timelineNote: 'Belum termasuk waktu approval akun merchant dari Midtrans/Xendit (biasanya 1-3 hari kerja tambahan, di luar kendali saya)'
  },
  {
    id: 'addon-shipping-calculator',
    name: 'Kalkulator Ongkos Kirim Otomatis (JNE, J&T, SiCepat)',
    price: 1200000,
    description: 'Integrasi API pengiriman (RajaOngkir/Komerce), hitung ongkir real-time berdasarkan kota tujuan & berat produk. Biaya langganan API bulanan ditanggung terpisah oleh pemilik toko, di luar biaya jasa ini.',
    minDays: 2,
    maxDays: 3,
    addsToTimeline: true
  },
  {
    id: 'addon-admin-dashboard',
    name: 'Panel Dashboard Admin untuk Kelola Stok & Pesanan',
    price: 2500000,
    description: 'Sistem login admin, kelola stok produk, update status pesanan, dan database pesanan real-time. Sudah termasuk testing alur belanja end-to-end sebelum go-live.',
    minDays: 3,
    maxDays: 5,
    addsToTimeline: true
  },
  {
    id: 'addon-hosting-upgrade',
    name: 'Upgrade Hosting Cloud SSD NVMe Premium (per Tahun)',
    price: 1800000,
    description: 'Server dedicated resource + SSD NVMe untuk traffic tinggi & toko online aktif. Biaya ini berlaku per tahun mengikuti biaya hosting cloud, bukan biaya sekali bayar.',
    minDays: 0,
    maxDays: 1,
    addsToTimeline: false
  },
  {
    id: 'addon-domain-upgrade',
    name: 'Ganti Ekstensi Domain ke .ID / .CO.ID (per Tahun)',
    price: 380000,
    description: 'Upgrade dari domain default ke ekstensi lokal .ID atau .CO.ID yang lebih premium & terpercaya untuk badan usaha resmi. Biaya ini berlaku per tahun mengikuti biaya perpanjangan domain, bukan biaya sekali bayar.',
    minDays: 0,
    maxDays: 1,
    addsToTimeline: false
  },
  {
    id: 'addon-copywriting',
    name: 'Copywriting Lanjutan & Storytelling Brand',
    price: 350000,
    description: 'Penulisan di luar cakupan paket: deskripsi untuk banyak produk, artikel/blog, atau storytelling brand yang lebih panjang. Copywriting dasar untuk halaman di dalam paket sudah termasuk.',
    minDays: 1,
    maxDays: 2,
    addsToTimeline: true
  },
  {
    id: 'addon-ai-ugc-pack',
    name: 'Paket 3 Video AI-UGC Ads Iklan TikTok/Reels',
    price: 600000,
    description: '3 variasi video iklan pendek gaya UGC dengan AI avatar natural, hook jualan kuat, dan background musik trending.',
    minDays: 2,
    maxDays: 3,
    addsToTimeline: true
  },
  {
    id: 'addon-seo-pro',
    name: 'Paket SEO Pro & Google Search Console Setup',
    price: 400000,
    description: 'Tambahan di luar SEO on-page dasar: riset kata kunci lokal, schema JSON-LD, sitemap, serta setup Google Search Console dan Google Profil Bisnis.',
    minDays: 1,
    maxDays: 2,
    addsToTimeline: true
  },
  {
    id: 'addon-maintenance',
    name: 'Maintenance Bulanan & Update Konten (3 Bulan)',
    price: 450000,
    description: 'Backup rutin mingguan, pemeriksaan keamanan dasar, serta pergantian teks/foto banner hingga 4x per bulan.',
    minDays: 0,
    maxDays: 0,
    addsToTimeline: false
  }
];
