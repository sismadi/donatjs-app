/* Konfigurasi Invoice dan Billing (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: invoice-billing.data.js. */
var appInfo = {
  "nama": "Invoice dan Billing",
  "organisasi": "Usaha Contoh",
  "deskripsi": "Buat invoice dengan rincian, kirim, tandai lunas, dan cetak.",
  "prefix": "invoicebilling",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 5, Bandung",
      "Telp 022-0000-1094 | invoicebilling@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Usaha Contoh",
    "email": "invoicebilling@example.com",
    "telepon": "0812-0000-1094",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_klien": {"tb":"klien","judul":"Klien","sub":"Data master klien","cols":["kode","nama","telepon","status","#n_invoice_klien"]},
  "m_produk": {"tb":"produk","judul":"Produk","sub":"Data master produk","cols":["kode","nama","satuan","harga","status","#n_invoice_item_produk"]},
  "m_invoice": {"tb":"invoice","judul":"Invoice","sub":"Catatan invoice","cols":["nomor","tgl","nama","klien_id","status","#total_invoice"],"alur":["Draft","Terkirim","Lunas"],"anak":[{"tb":"invoice_item","cols":["produk_id","jumlah","harga","#jml_invoice_item"]}]}
};

var appHitung = {
  "jml_invoice_item": {"tb":"invoice_item","t":"Subtotal","kali":["jumlah","harga"]},
  "total_invoice": {"tb":"invoice","t":"Total","jumlah":{"tb":"invoice_item","kol":"#jml_invoice_item"}},
  "n_invoice_klien": {"tb":"klien","t":"Invoice","fmt":"angka","n":"invoice"},
  "n_invoice_item_produk": {"tb":"produk","t":"Rincian invoice","fmt":"angka","n":"invoice_item"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Invoice","tb":"invoice","meta":["nama","klien_id"],"catatan":["Dokumen ini dicetak dari aplikasi Invoice dan Billing."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"invoice_item","cols":["produk_id","jumlah","harga","#jml_invoice_item"]},"ringkas":["#total_invoice"],"terbilang":"#total_invoice","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Invoice per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"invoice","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Total","#total_invoice"]],"chip":"status"},
  "rekap": {"judul":"Rekap Invoice per Klien","sub":"Jumlah per klien","tb":"invoice","per":"klien_id","pJudul":"Klien","kolom":[["Jumlah"],["Total","#total_invoice"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Invoice",
  "tunggu": "Draft",
  "tungguTeks": "belum dikirim",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = invoice-billing). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "invoice-billing/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"invoice-billing/1/scene",
      "art": "card",
      "judul": "Invoice dan Billing",
      "teks": "Buat invoice dengan rincian, kirim, tandai lunas, dan cetak.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Invoice",
          "m_invoice-m_invoice"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"invoice-billing/2/scene",
      "art": "struk",
      "pill": "Invoice",
      "judul": "Dari draft sampai lunas",
      "teks": "Catat invoice sekali, pantau di dashboard. Saat ini {tunggu} invoice berstatus draft.",
      "tombol": [
        [
          "Invoice",
          "m_invoice-m_invoice"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"invoice-billing/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{klien} data klien dan {invoice} invoice tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Klien",
          "m_klien-m_klien"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Klien",
      "icon": "database",
      "tb": "klien"
    },
    {
      "nama": "Jumlah Produk",
      "icon": "person",
      "tb": "produk"
    },
    {
      "nama": "Jumlah Invoice",
      "icon": "struk",
      "tb": "invoice"
    },
    {
      "nama": "Total Invoice",
      "icon": "koin",
      "tb": "invoice",
      "jumlah": "#total_invoice"
    }
  ],
  "kpi2": [
    {
      "nama": "Invoice Draft",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Invoice Terkirim",
      "icon": "process",
      "tb": "invoice",
      "saring": {
        "status": "Terkirim"
      }
    },
    {
      "nama": "Invoice Lunas",
      "icon": "check",
      "tb": "invoice",
      "saring": {
        "status": "Lunas"
      }
    }
  ],
  "bar": {
    "judul": "Invoice per Klien",
    "tb": "klien",
    "per": "nama",
    "jumlah": "#n_invoice_klien",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "invoice",
    "tgl": "tgl",
    "kolom": [
      "nomor",
      "tgl",
      "nama",
      "#total_invoice"
    ]
  },
  "alur": {
    "judul": "Satu alur dari data ke laporan",
    "teks": "Setiap catatan dibuat sekali, lalu dipakai oleh cetak, laporan, dan dashboard.",
    "langkah": [
      [
        "Klien",
        "Data acuan aplikasi."
      ],
      [
        "Invoice",
        "Catatan utama; alur status di daftar."
      ],
      [
        "Cetak",
        "Cetak bukti dari detail catatan."
      ],
      [
        "Laporan",
        "Rekap per bulan dan per kelompok."
      ]
    ]
  }
};

// Warna aksen per palet. laut = aksen asli aksen.js (navy, biru, emas, langit, hijau, indigo), maka kosong.
// Palet lain: biru dan navy ikut tema (--pColor, --pDarkColor) agar benda ilustrasi hero senada; emas, langit, hijau, indigo dipilih selaras dengan palet.
var appAksenPalet = {
  laut: {},
  hutan:  { biru: "var(--pColor)", navy: "var(--pDarkColor)", emas: "#f2c14e", langit: "#4fb3bf", hijau: "#9bd36a", indigo: "#5b6fc9" },
  senja:  { biru: "var(--pColor)", navy: "var(--pDarkColor)", emas: "#fcd34d", langit: "#38a3c4", hijau: "#5aa469", indigo: "#7c5cbf" },
  anggur: { biru: "var(--pColor)", navy: "var(--pDarkColor)", emas: "#f4c95d", langit: "#5bb5d9", hijau: "#58b28a", indigo: "#6366d1" },
  batu:   { biru: "var(--pColor)", navy: "var(--pDarkColor)", emas: "#f2b544", langit: "#4fa3d1", hijau: "#4fa57a", indigo: "#6b73c9" },
  mawar:  { biru: "var(--pColor)", navy: "var(--pDarkColor)", emas: "#f6c453", langit: "#4fb0c6", hijau: "#58b08a", indigo: "#7c6bd6" },
  emas:   { biru: "var(--pColor)", navy: "var(--pDarkColor)", emas: "#f7d58b", langit: "#5fb3c9", hijau: "#6a9e5b", indigo: "#6b5b95" }
};
var appAksen = {
  // lapisan: false = tanpa lapisan gelap transparan di atas hero; bulat: false = tanpa bulatan transparan besar.
  // warna dasar hero mengikuti tema (appBeranda.tema.palet): --pColor ke --pDarkColor.
  ilustrasi: { benda: "aksen", latar: ["var(--pColor)", "var(--pDarkColor)"], lapisan: false, bulat: false, kilau: true },
  // latar dari gen.js: pada = "body" atau selector; gen = "b-xxx" (prop) atau "slug/varian/mode" (scene); daftar = bergilir per elemen
  latar: [
    // body: donut chart besar berputar pelan di kanan atas, dan satu kecil di kanan bawah
    { pada: "body", gen: "b-don", ukuran: 380, posisi: { kanan: -120, atas: -120 }, opasitas: 0.14, putar: 160 },
    { pada: "body", gen: "b-don", ukuran: 120, posisi: { kanan: "6%", bawah: "8%" }, opasitas: 0.14 },
    // hero: cincin donut chart di sudut kanan atas (depan: tampil di atas slide)
    { pada: ".lp-slider", gen: "b-don", ukuran: 230, posisi: { kanan: -70, atas: -70 }, opasitas: 0.4, depan: true },
    // kartu angka: bentuk bergilir per kartu
    { pada: ".card.aksen", gen: ["b-gra", "b-don", "b-pie"], ukuran: 40, posisi: { kanan: 14, bawah: 8 }, opasitas: 0.55 }
  ]
};
// pilih warna aksen sesuai palet aktif; palet tidak dikenal = aksen asli
appAksen.warna = appAksenPalet[appBeranda.tema.palet] || {};

var menuData = {
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_klien-m_klien":"m_klien/m_klien/1","m_produk-m_produk":"m_produk/m_produk/1","m_invoice-m_invoice":"m_invoice/m_invoice/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master klien","ikon":"","nama":"Klien","singkat":"Klien","url":"m_klien-m_klien"},
    {"id":5,"parent_id":3,"deskripsi":"Data master produk","ikon":"","nama":"Produk","singkat":"Produk","url":"m_produk-m_produk"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"card","slot":4,"nama":"Invoice","singkat":"Invoice","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan invoice","ikon":"","nama":"Invoice","singkat":"Invoice","url":"m_invoice-m_invoice"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Invoice per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per klien","ikon":"","nama":"Rekap Invoice per Klien","singkat":"Invoice per Kl","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
