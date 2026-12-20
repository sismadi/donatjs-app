/* Konfigurasi Manajemen Legal dan Kasus (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: manajemen-legal.data.js. */
var appInfo = {
  "nama": "Manajemen Legal dan Kasus",
  "organisasi": "Biro Hukum Contoh",
  "deskripsi": "Perkara per jenis, prioritas, tahap penanganan, dan catatan tindakan.",
  "prefix": "manajemenlegal",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 8, Bandung",
      "Telp 022-0000-1097 | manajemenlegal@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Biro Hukum Contoh",
    "email": "manajemenlegal@example.com",
    "telepon": "0812-0000-1097",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_perkara": {"tb":"perkara","judul":"Perkara","sub":"Data master perkara","cols":["kode","nama","status","#n_kasus_perkara"]},
  "m_kasus": {"tb":"kasus","judul":"Kasus","sub":"Catatan kasus","cols":["nomor","tgl","nama","pengaju","perkara_id","status"],"alur":["Dibuka","Proses","Ditutup"],"anak":[{"tb":"tindak_kasus","cols":["tgl","nama","petugas"]}]}
};

var appHitung = {
  "n_kasus_perkara": {"tb":"perkara","t":"Kasus","fmt":"angka","n":"kasus"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Kasus","tb":"kasus","meta":["nama","pengaju","perkara_id"],"catatan":["Dokumen ini dicetak dari aplikasi Manajemen Legal dan Kasus."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"tindak_kasus","cols":["tgl","nama","petugas"]},"ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Kasus per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"kasus","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"]],"chip":"status"},
  "rekap": {"judul":"Rekap Kasus per Perkara","sub":"Jumlah per perkara","tb":"kasus","per":"perkara_id","pJudul":"Perkara","kolom":[["Jumlah"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Kasus",
  "tunggu": "Dibuka",
  "tungguTeks": "belum diproses",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = manajemen-legal). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "manajemen-legal/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"manajemen-legal/1/scene",
      "art": "file",
      "judul": "Manajemen Legal dan Kasus",
      "teks": "Perkara per jenis, prioritas, tahap penanganan, dan catatan tindakan.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Kasus",
          "m_kasus-m_kasus"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"manajemen-legal/2/scene",
      "art": "struk",
      "pill": "Kasus",
      "judul": "Dari dibuka sampai ditutup",
      "teks": "Catat kasus sekali, pantau di dashboard. Saat ini {tunggu} kasus berstatus dibuka.",
      "tombol": [
        [
          "Kasus",
          "m_kasus-m_kasus"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"manajemen-legal/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{perkara} data perkara dan {kasus} kasus tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Perkara",
          "m_perkara-m_perkara"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Perkara",
      "icon": "database",
      "tb": "perkara"
    },
    {
      "nama": "Jumlah Kasus",
      "icon": "struk",
      "tb": "kasus"
    }
  ],
  "kpi2": [
    {
      "nama": "Kasus Dibuka",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Kasus Proses",
      "icon": "process",
      "tb": "kasus",
      "saring": {
        "status": "Proses"
      }
    },
    {
      "nama": "Kasus Ditutup",
      "icon": "check",
      "tb": "kasus",
      "saring": {
        "status": "Ditutup"
      }
    }
  ],
  "bar": {
    "judul": "Kasus per Perkara",
    "tb": "perkara",
    "per": "nama",
    "jumlah": "#n_kasus_perkara",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "kasus",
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
        "Perkara",
        "Data acuan aplikasi."
      ],
      [
        "Kasus",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_perkara-m_perkara":"m_perkara/m_perkara/1","m_kasus-m_kasus":"m_kasus/m_kasus/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master perkara","ikon":"","nama":"Perkara","singkat":"Perkara","url":"m_perkara-m_perkara"},
    {"id":5,"parent_id":0,"deskripsi":"","ikon":"file","slot":4,"nama":"Kasus","singkat":"Kasus","url":""},
    {"id":6,"parent_id":5,"deskripsi":"Catatan kasus","ikon":"","nama":"Kasus","singkat":"Kasus","url":"m_kasus-m_kasus"},
    {"id":7,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":8,"parent_id":7,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Kasus per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":9,"parent_id":7,"deskripsi":"Jumlah per perkara","ikon":"","nama":"Rekap Kasus per Perkara","singkat":"Kasus per Perk","url":"lap-rekap"},
    {"id":10,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
