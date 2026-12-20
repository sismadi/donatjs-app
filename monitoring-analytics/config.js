/* Konfigurasi Monitoring dan Analytics (Pencatat) (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: monitoring-analytics.data.js. */
var appInfo = {
  "nama": "Monitoring dan Analytics (Pencatat)",
  "organisasi": "Tim Operasi",
  "deskripsi": "Sumber pantau dan peringatan yang dicatat manual. Penampungan log dan metrik otomatis belum ada.",
  "prefix": "monitoringanalytics",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 77, Bandung",
      "Telp 022-0000-1076 | monitoringanalytics@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Tim Operasi",
    "email": "monitoringanalytics@example.com",
    "telepon": "0812-0000-1076",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_sumber": {"tb":"sumber","judul":"Sumber","sub":"Data master sumber","cols":["kode","nama","jenis","status","#n_peringatan_sumber"]},
  "m_peringatan": {"tb":"peringatan","judul":"Peringatan","sub":"Catatan peringatan","cols":["nomor","tgl","nama","sumber_id","tingkat","status"],"alur":["Baru","Ditangani","Selesai"]}
};

var appHitung = {
  "n_peringatan_sumber": {"tb":"sumber","t":"Peringatan","fmt":"angka","n":"peringatan"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Peringatan","tb":"peringatan","meta":["nama","sumber_id","tingkat"],"catatan":["Dokumen ini dicetak dari aplikasi Monitoring dan Analytics (Pencatat)."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Peringatan per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"peringatan","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"]],"chip":"status"},
  "rekap": {"judul":"Rekap Peringatan per Sumber","sub":"Jumlah per sumber","tb":"peringatan","per":"sumber_id","pJudul":"Sumber","kolom":[["Jumlah"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Peringatan",
  "tunggu": "Baru",
  "tungguTeks": "belum ditangani",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = monitoring-analytics). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "monitoring-analytics/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"monitoring-analytics/1/scene",
      "art": "chart",
      "judul": "Monitoring dan Analytics (Pencatat)",
      "teks": "Sumber pantau dan peringatan yang dicatat manual. Penampungan log dan metrik otomatis belum ada.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Peringatan",
          "m_peringatan-m_peringatan"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"monitoring-analytics/2/scene",
      "art": "struk",
      "pill": "Peringatan",
      "judul": "Dari baru sampai selesai",
      "teks": "Catat peringatan sekali, pantau di dashboard. Saat ini {tunggu} peringatan berstatus baru.",
      "tombol": [
        [
          "Peringatan",
          "m_peringatan-m_peringatan"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"monitoring-analytics/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{sumber} data sumber dan {peringatan} peringatan tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Sumber",
          "m_sumber-m_sumber"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Sumber",
      "icon": "database",
      "tb": "sumber"
    },
    {
      "nama": "Jumlah Peringatan",
      "icon": "struk",
      "tb": "peringatan"
    }
  ],
  "kpi2": [
    {
      "nama": "Peringatan Baru",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Peringatan Ditangani",
      "icon": "process",
      "tb": "peringatan",
      "saring": {
        "status": "Ditangani"
      }
    },
    {
      "nama": "Peringatan Selesai",
      "icon": "check",
      "tb": "peringatan",
      "saring": {
        "status": "Selesai"
      }
    }
  ],
  "bar": {
    "judul": "Peringatan per Sumber",
    "tb": "sumber",
    "per": "nama",
    "jumlah": "#n_peringatan_sumber",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "peringatan",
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
        "Sumber",
        "Data acuan aplikasi."
      ],
      [
        "Peringatan",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_sumber-m_sumber":"m_sumber/m_sumber/1","m_peringatan-m_peringatan":"m_peringatan/m_peringatan/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master sumber","ikon":"","nama":"Sumber","singkat":"Sumber","url":"m_sumber-m_sumber"},
    {"id":5,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Peringatan","singkat":"Peringatan","url":""},
    {"id":6,"parent_id":5,"deskripsi":"Catatan peringatan","ikon":"","nama":"Peringatan","singkat":"Peringatan","url":"m_peringatan-m_peringatan"},
    {"id":7,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":8,"parent_id":7,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Peringatan per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":9,"parent_id":7,"deskripsi":"Jumlah per sumber","ikon":"","nama":"Rekap Peringatan per Sumber","singkat":"Peringatan per","url":"lap-rekap"},
    {"id":10,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
