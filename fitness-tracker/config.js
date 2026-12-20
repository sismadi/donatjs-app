/* Konfigurasi Fitness Tracker (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: fitness-tracker.data.js. */
var appInfo = {
  "nama": "Fitness Tracker",
  "organisasi": "Pribadi",
  "deskripsi": "Catat sesi latihan, durasi, dan rencana mingguan dari satu aplikasi.",
  "prefix": "fitnesstracker",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 88, Bandung",
      "Telp 022-0000-1087 | fitnesstracker@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Pribadi",
    "email": "fitnesstracker@example.com",
    "telepon": "0812-0000-1087",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_latihan": {"tb":"latihan","judul":"Latihan","sub":"Data master latihan","cols":["kode","nama","kategori","kalori","status","#n_sesi_latihan"]},
  "m_sesi": {"tb":"sesi","judul":"Sesi","sub":"Catatan sesi","cols":["nomor","tgl","nama","latihan_id","durasi","status"],"alur":["Rencana","Selesai"]}
};

var appHitung = {
  "n_sesi_latihan": {"tb":"latihan","t":"Sesi","fmt":"angka","n":"sesi"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Sesi","tb":"sesi","meta":["nama","latihan_id","durasi"],"catatan":["Dokumen ini dicetak dari aplikasi Fitness Tracker."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Sesi per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"sesi","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Durasi","durasi"]],"chip":"status"},
  "rekap": {"judul":"Rekap Sesi per Latihan","sub":"Jumlah per latihan","tb":"sesi","per":"latihan_id","pJudul":"Latihan","kolom":[["Jumlah"],["Durasi","durasi"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Sesi",
  "tunggu": "Rencana",
  "tungguTeks": "belum dilakukan",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = fitness-tracker). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "fitness-tracker/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"fitness-tracker/1/scene",
      "art": "process",
      "judul": "Fitness Tracker",
      "teks": "Catat sesi latihan, durasi, dan rencana mingguan dari satu aplikasi.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Sesi",
          "m_sesi-m_sesi"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"fitness-tracker/2/scene",
      "art": "struk",
      "pill": "Sesi",
      "judul": "Dari rencana sampai selesai",
      "teks": "Catat sesi sekali, pantau di dashboard. Saat ini {tunggu} sesi berstatus rencana.",
      "tombol": [
        [
          "Sesi",
          "m_sesi-m_sesi"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"fitness-tracker/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{latihan} data latihan dan {sesi} sesi tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Latihan",
          "m_latihan-m_latihan"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Latihan",
      "icon": "database",
      "tb": "latihan"
    },
    {
      "nama": "Jumlah Sesi",
      "icon": "struk",
      "tb": "sesi"
    },
    {
      "nama": "Total Durasi",
      "icon": "koin",
      "tb": "sesi",
      "jumlah": "durasi"
    }
  ],
  "kpi2": [
    {
      "nama": "Sesi Rencana",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Sesi Selesai",
      "icon": "process",
      "tb": "sesi",
      "saring": {
        "status": "Selesai"
      }
    }
  ],
  "bar": {
    "judul": "Sesi per Latihan",
    "tb": "latihan",
    "per": "nama",
    "jumlah": "#n_sesi_latihan",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "sesi",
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
        "Latihan",
        "Data acuan aplikasi."
      ],
      [
        "Sesi",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_latihan-m_latihan":"m_latihan/m_latihan/1","m_sesi-m_sesi":"m_sesi/m_sesi/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master latihan","ikon":"","nama":"Latihan","singkat":"Latihan","url":"m_latihan-m_latihan"},
    {"id":5,"parent_id":0,"deskripsi":"","ikon":"process","slot":4,"nama":"Latihan","singkat":"Latihan","url":""},
    {"id":6,"parent_id":5,"deskripsi":"Catatan sesi","ikon":"","nama":"Sesi","singkat":"Sesi","url":"m_sesi-m_sesi"},
    {"id":7,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":8,"parent_id":7,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Sesi per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":9,"parent_id":7,"deskripsi":"Jumlah per latihan","ikon":"","nama":"Rekap Sesi per Latihan","singkat":"Sesi per Latih","url":"lap-rekap"},
    {"id":10,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
