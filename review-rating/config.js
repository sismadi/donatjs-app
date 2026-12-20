/* Konfigurasi Review dan Rating (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: review-rating.data.js. */
var appInfo = {
  "nama": "Review dan Rating",
  "organisasi": "Portal Ulasan",
  "deskripsi": "Kumpulkan ulasan dan rating produk, moderasi sebelum ditampilkan, dan rekap per produk.",
  "prefix": "reviewrating",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 67, Bandung",
      "Telp 022-0000-1066 | reviewrating@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Portal Ulasan",
    "email": "reviewrating@example.com",
    "telepon": "0812-0000-1066",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_produk": {"tb":"produk","judul":"Produk","sub":"Data master produk","cols":["kode","nama","kategori","status","#n_ulasan_produk"]},
  "m_ulasan": {"tb":"ulasan","judul":"Ulasan","sub":"Catatan ulasan","cols":["nomor","tgl","nama","produk_id","reviewer","status"],"alur":["Menunggu","Disetujui","Ditolak"]}
};

var appHitung = {
  "n_ulasan_produk": {"tb":"produk","t":"Ulasan","fmt":"angka","n":"ulasan"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Ulasan","tb":"ulasan","meta":["nama","produk_id","reviewer"],"catatan":["Dokumen ini dicetak dari aplikasi Review dan Rating."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Ulasan per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"ulasan","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"]],"chip":"status"},
  "rekap": {"judul":"Rekap Ulasan per Produk","sub":"Jumlah per produk","tb":"ulasan","per":"produk_id","pJudul":"Produk","kolom":[["Jumlah"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Ulasan",
  "tunggu": "Menunggu",
  "tungguTeks": "belum dimoderasi",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = review-rating). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "review-rating/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"review-rating/1/scene",
      "art": "check",
      "judul": "Review dan Rating",
      "teks": "Kumpulkan ulasan dan rating produk, moderasi sebelum ditampilkan, dan rekap per produk.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Ulasan",
          "m_ulasan-m_ulasan"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"review-rating/2/scene",
      "art": "struk",
      "pill": "Ulasan",
      "judul": "Dari menunggu sampai ditolak",
      "teks": "Catat ulasan sekali, pantau di dashboard. Saat ini {tunggu} ulasan berstatus menunggu.",
      "tombol": [
        [
          "Ulasan",
          "m_ulasan-m_ulasan"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"review-rating/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{produk} data produk dan {ulasan} ulasan tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Produk",
          "m_produk-m_produk"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Produk",
      "icon": "database",
      "tb": "produk"
    },
    {
      "nama": "Jumlah Ulasan",
      "icon": "struk",
      "tb": "ulasan"
    }
  ],
  "kpi2": [
    {
      "nama": "Ulasan Menunggu",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Ulasan Disetujui",
      "icon": "process",
      "tb": "ulasan",
      "saring": {
        "status": "Disetujui"
      }
    },
    {
      "nama": "Ulasan Ditolak",
      "icon": "check",
      "tb": "ulasan",
      "saring": {
        "status": "Ditolak"
      }
    }
  ],
  "bar": {
    "judul": "Ulasan per Produk",
    "tb": "produk",
    "per": "nama",
    "jumlah": "#n_ulasan_produk",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "ulasan",
    "tgl": "tgl",
    "kolom": [
      "nomor",
      "tgl",
      "nama"
    ]
  },
  "alur": {
    "judul": "Satu alur dari data ke laporan",
    "teks": "Setiap catatan dibuat sekali, lalu dipakai oleh cetak, laporan, dan dashboard.",
    "langkah": [
      [
        "Produk",
        "Data acuan aplikasi."
      ],
      [
        "Ulasan",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_produk-m_produk":"m_produk/m_produk/1","m_ulasan-m_ulasan":"m_ulasan/m_ulasan/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master produk","ikon":"","nama":"Produk","singkat":"Produk","url":"m_produk-m_produk"},
    {"id":5,"parent_id":0,"deskripsi":"","ikon":"check","slot":4,"nama":"Ulasan","singkat":"Ulasan","url":""},
    {"id":6,"parent_id":5,"deskripsi":"Catatan ulasan","ikon":"","nama":"Ulasan","singkat":"Ulasan","url":"m_ulasan-m_ulasan"},
    {"id":7,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":8,"parent_id":7,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Ulasan per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":9,"parent_id":7,"deskripsi":"Jumlah per produk","ikon":"","nama":"Rekap Ulasan per Produk","singkat":"Ulasan per Pro","url":"lap-rekap"},
    {"id":10,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
