/* Konfigurasi Konverter File (Pencatat) (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: konverter-file.data.js. */
var appInfo = {
  "nama": "Konverter File (Pencatat)",
  "organisasi": "Pribadi",
  "deskripsi": "Versi sederhana: mencatat antrean dan riwayat konversi file per format. Konversi sungguhan butuh pustaka sisi klien di luar kit.",
  "prefix": "konverterfile",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 76, Bandung",
      "Telp 022-0000-1075 | konverterfile@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Pribadi",
    "email": "konverterfile@example.com",
    "telepon": "0812-0000-1075",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_format": {"tb":"format","judul":"Format","sub":"Data master format","cols":["kode","nama","ekstensi","status","#n_konversi_format"]},
  "m_konversi": {"tb":"konversi","judul":"Konversi","sub":"Catatan konversi","cols":["nomor","tgl","nama","format_id","ukuran","status"],"alur":["Antre","Proses","Selesai"]}
};

var appHitung = {
  "n_konversi_format": {"tb":"format","t":"Konversi","fmt":"angka","n":"konversi"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Konversi","tb":"konversi","meta":["nama","format_id","ukuran"],"catatan":["Dokumen ini dicetak dari aplikasi Konverter File (Pencatat)."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Konversi per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"konversi","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Ukuran","ukuran"]],"chip":"status"},
  "rekap": {"judul":"Rekap Konversi per Format","sub":"Jumlah per format","tb":"konversi","per":"format_id","pJudul":"Format","kolom":[["Jumlah"],["Ukuran","ukuran"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Konversi",
  "tunggu": "Antre",
  "tungguTeks": "masih antre",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = konverter-file). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "konverter-file/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"konverter-file/1/scene",
      "art": "file",
      "judul": "Konverter File (Pencatat)",
      "teks": "Versi sederhana: mencatat antrean dan riwayat konversi file per format. Konversi sungguhan butuh pustaka sisi klien di luar kit.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Konversi",
          "m_konversi-m_konversi"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"konverter-file/2/scene",
      "art": "struk",
      "pill": "Konversi",
      "judul": "Dari antre sampai selesai",
      "teks": "Catat konversi sekali, pantau di dashboard. Saat ini {tunggu} konversi berstatus antre.",
      "tombol": [
        [
          "Konversi",
          "m_konversi-m_konversi"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"konverter-file/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{format} data format dan {konversi} konversi tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Format",
          "m_format-m_format"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Format",
      "icon": "database",
      "tb": "format"
    },
    {
      "nama": "Jumlah Konversi",
      "icon": "struk",
      "tb": "konversi"
    },
    {
      "nama": "Total Ukuran",
      "icon": "koin",
      "tb": "konversi",
      "jumlah": "ukuran"
    }
  ],
  "kpi2": [
    {
      "nama": "Konversi Antre",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Konversi Proses",
      "icon": "process",
      "tb": "konversi",
      "saring": {
        "status": "Proses"
      }
    },
    {
      "nama": "Konversi Selesai",
      "icon": "check",
      "tb": "konversi",
      "saring": {
        "status": "Selesai"
      }
    }
  ],
  "bar": {
    "judul": "Konversi per Format",
    "tb": "format",
    "per": "nama",
    "jumlah": "#n_konversi_format",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "konversi",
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
        "Format",
        "Data acuan aplikasi."
      ],
      [
        "Konversi",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_format-m_format":"m_format/m_format/1","m_konversi-m_konversi":"m_konversi/m_konversi/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master format","ikon":"","nama":"Format","singkat":"Format","url":"m_format-m_format"},
    {"id":5,"parent_id":0,"deskripsi":"","ikon":"file","slot":4,"nama":"Konverter","singkat":"Konverter","url":""},
    {"id":6,"parent_id":5,"deskripsi":"Catatan konversi","ikon":"","nama":"Konversi","singkat":"Konversi","url":"m_konversi-m_konversi"},
    {"id":7,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":8,"parent_id":7,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Konversi per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":9,"parent_id":7,"deskripsi":"Jumlah per format","ikon":"","nama":"Rekap Konversi per Format","singkat":"Konversi per F","url":"lap-rekap"},
    {"id":10,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
