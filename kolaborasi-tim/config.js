/* Konfigurasi Alat Kolaborasi Tim (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: kolaborasi-tim.data.js. */
var appInfo = {
  "nama": "Alat Kolaborasi Tim",
  "organisasi": "Tim Contoh",
  "deskripsi": "Ruang tim, diskusi, dan pesan berurutan. Chat real-time belum ada; layar perlu dimuat ulang.",
  "prefix": "kolaborasitim",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 65, Bandung",
      "Telp 022-0000-1064 | kolaborasitim@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Tim Contoh",
    "email": "kolaborasitim@example.com",
    "telepon": "0812-0000-1064",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_ruang": {"tb":"ruang","judul":"Ruang","sub":"Data master ruang","cols":["kode","nama","status","#n_diskusi_ruang"]},
  "m_diskusi": {"tb":"diskusi","judul":"Diskusi","sub":"Catatan diskusi","cols":["nomor","tgl","nama","penulis","ruang_id","status"],"alur":["Terbuka","Ditutup"],"anak":[{"tb":"pesan","cols":["tgl","oleh","isi"]}]}
};

var appHitung = {
  "n_diskusi_ruang": {"tb":"ruang","t":"Diskusi","fmt":"angka","n":"diskusi"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Diskusi","tb":"diskusi","meta":["nama","penulis","ruang_id"],"catatan":["Dokumen ini dicetak dari aplikasi Alat Kolaborasi Tim."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"pesan","cols":["tgl","oleh","isi"]},"ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Diskusi per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"diskusi","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"]],"chip":"status"},
  "rekap": {"judul":"Rekap Diskusi per Ruang","sub":"Jumlah per ruang","tb":"diskusi","per":"ruang_id","pJudul":"Ruang","kolom":[["Jumlah"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Diskusi",
  "tunggu": "Terbuka",
  "tungguTeks": "masih terbuka",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = kolaborasi-tim). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "kolaborasi-tim/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"kolaborasi-tim/1/scene",
      "art": "envelope",
      "judul": "Alat Kolaborasi Tim",
      "teks": "Ruang tim, diskusi, dan pesan berurutan. Chat real-time belum ada; layar perlu dimuat ulang.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Diskusi",
          "m_diskusi-m_diskusi"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"kolaborasi-tim/2/scene",
      "art": "struk",
      "pill": "Diskusi",
      "judul": "Dari terbuka sampai ditutup",
      "teks": "Catat diskusi sekali, pantau di dashboard. Saat ini {tunggu} diskusi berstatus terbuka.",
      "tombol": [
        [
          "Diskusi",
          "m_diskusi-m_diskusi"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"kolaborasi-tim/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{ruang} data ruang dan {diskusi} diskusi tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Ruang",
          "m_ruang-m_ruang"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Ruang",
      "icon": "database",
      "tb": "ruang"
    },
    {
      "nama": "Jumlah Diskusi",
      "icon": "struk",
      "tb": "diskusi"
    }
  ],
  "kpi2": [
    {
      "nama": "Diskusi Terbuka",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Diskusi Ditutup",
      "icon": "process",
      "tb": "diskusi",
      "saring": {
        "status": "Ditutup"
      }
    }
  ],
  "bar": {
    "judul": "Diskusi per Ruang",
    "tb": "ruang",
    "per": "nama",
    "jumlah": "#n_diskusi_ruang",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "diskusi",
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
        "Ruang",
        "Data acuan aplikasi."
      ],
      [
        "Diskusi",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_ruang-m_ruang":"m_ruang/m_ruang/1","m_diskusi-m_diskusi":"m_diskusi/m_diskusi/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master ruang","ikon":"","nama":"Ruang","singkat":"Ruang","url":"m_ruang-m_ruang"},
    {"id":5,"parent_id":0,"deskripsi":"","ikon":"envelope","slot":4,"nama":"Diskusi","singkat":"Diskusi","url":""},
    {"id":6,"parent_id":5,"deskripsi":"Catatan diskusi","ikon":"","nama":"Diskusi","singkat":"Diskusi","url":"m_diskusi-m_diskusi"},
    {"id":7,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":8,"parent_id":7,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Diskusi per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":9,"parent_id":7,"deskripsi":"Jumlah per ruang","ikon":"","nama":"Rekap Diskusi per Ruang","singkat":"Diskusi per Ru","url":"lap-rekap"},
    {"id":10,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
