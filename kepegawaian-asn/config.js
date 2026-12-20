/* Konfigurasi Kepegawaian ASN dan e-Kinerja (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: kepegawaian-asn.data.js. */
var appInfo = {
  "nama": "Kepegawaian ASN dan e-Kinerja",
  "organisasi": "Instansi Contoh",
  "deskripsi": "Pegawai per unit dan penilaian kinerja bulanan atau tahunan.",
  "prefix": "kepegawaianasn",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 13, Bandung",
      "Telp 022-0000-1102 | kepegawaianasn@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Instansi Contoh",
    "email": "kepegawaianasn@example.com",
    "telepon": "0812-0000-1102",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_unit": {"tb":"unit","judul":"Unit","sub":"Data master unit","cols":["kode","nama","status"]},
  "m_pegawai": {"tb":"pegawai","judul":"Pegawai","sub":"Data master pegawai","cols":["kode","nama","unit_id","telepon","alamat","#n_kinerja_pegawai"]},
  "m_kinerja": {"tb":"kinerja","judul":"Kinerja","sub":"Catatan kinerja","cols":["nomor","tgl","nama","pegawai_id","jenis","status"],"alur":["Diajukan","Dinilai"]}
};

var appHitung = {
  "n_kinerja_pegawai": {"tb":"pegawai","t":"Kinerja","fmt":"angka","n":"kinerja"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Kinerja","tb":"kinerja","meta":["nama","pegawai_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Kepegawaian ASN dan e-Kinerja."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Kinerja per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"kinerja","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Skor","skor"]],"chip":"status"},
  "rekap": {"judul":"Rekap Kinerja per Pegawai","sub":"Jumlah per pegawai","tb":"kinerja","per":"pegawai_id","pJudul":"Pegawai","kolom":[["Jumlah"],["Skor","skor"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Kinerja",
  "tunggu": "Diajukan",
  "tungguTeks": "belum dinilai",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = kepegawaian-asn). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "kepegawaian-asn/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"kepegawaian-asn/1/scene",
      "art": "person",
      "judul": "Kepegawaian ASN dan e-Kinerja",
      "teks": "Pegawai per unit dan penilaian kinerja bulanan atau tahunan.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Kinerja",
          "m_kinerja-m_kinerja"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"kepegawaian-asn/2/scene",
      "art": "struk",
      "pill": "Kinerja",
      "judul": "Dari diajukan sampai dinilai",
      "teks": "Catat kinerja sekali, pantau di dashboard. Saat ini {tunggu} kinerja berstatus diajukan.",
      "tombol": [
        [
          "Kinerja",
          "m_kinerja-m_kinerja"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"kepegawaian-asn/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{unit} data unit dan {kinerja} kinerja tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Unit",
          "m_unit-m_unit"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Unit",
      "icon": "database",
      "tb": "unit"
    },
    {
      "nama": "Jumlah Pegawai",
      "icon": "person",
      "tb": "pegawai"
    },
    {
      "nama": "Jumlah Kinerja",
      "icon": "struk",
      "tb": "kinerja"
    },
    {
      "nama": "Total Skor",
      "icon": "koin",
      "tb": "kinerja",
      "jumlah": "skor"
    }
  ],
  "kpi2": [
    {
      "nama": "Kinerja Diajukan",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Kinerja Dinilai",
      "icon": "process",
      "tb": "kinerja",
      "saring": {
        "status": "Dinilai"
      }
    }
  ],
  "bar": {
    "judul": "Kinerja per Pegawai",
    "tb": "pegawai",
    "per": "nama",
    "jumlah": "#n_kinerja_pegawai",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "kinerja",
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
        "Unit",
        "Data acuan aplikasi."
      ],
      [
        "Kinerja",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_unit-m_unit":"m_unit/m_unit/1","m_pegawai-m_pegawai":"m_pegawai/m_pegawai/1","m_kinerja-m_kinerja":"m_kinerja/m_kinerja/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master unit","ikon":"","nama":"Unit","singkat":"Unit","url":"m_unit-m_unit"},
    {"id":5,"parent_id":3,"deskripsi":"Data master pegawai","ikon":"","nama":"Pegawai","singkat":"Pegawai","url":"m_pegawai-m_pegawai"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"person","slot":4,"nama":"Kinerja","singkat":"Kinerja","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan kinerja","ikon":"","nama":"Kinerja","singkat":"Kinerja","url":"m_kinerja-m_kinerja"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Kinerja per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per pegawai","ikon":"","nama":"Rekap Kinerja per Pegawai","singkat":"Kinerja per Pe","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
