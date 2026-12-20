/* Konfigurasi Peternakan dan Pertanian (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: peternakan-pertanian.data.js. */
var appInfo = {
  "nama": "Peternakan dan Pertanian",
  "organisasi": "Kelompok Tani Contoh",
  "deskripsi": "Kandang atau lahan per komoditas, kegiatan harian, dan biaya produksi.",
  "prefix": "peternakanpertanian",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 1, Bandung",
      "Telp 022-0000-1090 | peternakanpertanian@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Kelompok Tani Contoh",
    "email": "peternakanpertanian@example.com",
    "telepon": "0812-0000-1090",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_komoditas": {"tb":"komoditas","judul":"Komoditas","sub":"Data master komoditas","cols":["kode","nama","status"]},
  "m_lahan": {"tb":"lahan","judul":"Lahan","sub":"Data master lahan","cols":["kode","nama","komoditas_id","lokasi","status","#n_kegiatan_lahan"]},
  "m_kegiatan": {"tb":"kegiatan","judul":"Kegiatan","sub":"Catatan kegiatan","cols":["nomor","tgl","nama","lahan_id","jenis","status"],"alur":["Direncanakan","Berjalan","Selesai"]}
};

var appHitung = {
  "n_kegiatan_lahan": {"tb":"lahan","t":"Kegiatan","fmt":"angka","n":"kegiatan"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Kegiatan","tb":"kegiatan","meta":["nama","lahan_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Peternakan dan Pertanian."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Kegiatan per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"kegiatan","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Biaya","biaya"]],"chip":"status"},
  "rekap": {"judul":"Rekap Kegiatan per Lahan","sub":"Jumlah per lahan","tb":"kegiatan","per":"lahan_id","pJudul":"Lahan","kolom":[["Jumlah"],["Biaya","biaya"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Kegiatan",
  "tunggu": "Direncanakan",
  "tungguTeks": "belum dikerjakan",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = peternakan-pertanian). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "peternakan-pertanian/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"peternakan-pertanian/1/scene",
      "art": "database",
      "judul": "Peternakan dan Pertanian",
      "teks": "Kandang atau lahan per komoditas, kegiatan harian, dan biaya produksi.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Kegiatan",
          "m_kegiatan-m_kegiatan"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"peternakan-pertanian/2/scene",
      "art": "struk",
      "pill": "Kegiatan",
      "judul": "Dari direncanakan sampai selesai",
      "teks": "Catat kegiatan sekali, pantau di dashboard. Saat ini {tunggu} kegiatan berstatus direncanakan.",
      "tombol": [
        [
          "Kegiatan",
          "m_kegiatan-m_kegiatan"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"peternakan-pertanian/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{komoditas} data komoditas dan {kegiatan} kegiatan tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Komoditas",
          "m_komoditas-m_komoditas"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Komoditas",
      "icon": "database",
      "tb": "komoditas"
    },
    {
      "nama": "Jumlah Lahan",
      "icon": "person",
      "tb": "lahan"
    },
    {
      "nama": "Jumlah Kegiatan",
      "icon": "struk",
      "tb": "kegiatan"
    },
    {
      "nama": "Total Biaya",
      "icon": "koin",
      "tb": "kegiatan",
      "jumlah": "biaya"
    }
  ],
  "kpi2": [
    {
      "nama": "Kegiatan Direncanakan",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Kegiatan Berjalan",
      "icon": "process",
      "tb": "kegiatan",
      "saring": {
        "status": "Berjalan"
      }
    },
    {
      "nama": "Kegiatan Selesai",
      "icon": "check",
      "tb": "kegiatan",
      "saring": {
        "status": "Selesai"
      }
    }
  ],
  "bar": {
    "judul": "Kegiatan per Lahan",
    "tb": "lahan",
    "per": "nama",
    "jumlah": "#n_kegiatan_lahan",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "kegiatan",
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
        "Komoditas",
        "Data acuan aplikasi."
      ],
      [
        "Kegiatan",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_komoditas-m_komoditas":"m_komoditas/m_komoditas/1","m_lahan-m_lahan":"m_lahan/m_lahan/1","m_kegiatan-m_kegiatan":"m_kegiatan/m_kegiatan/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master komoditas","ikon":"","nama":"Komoditas","singkat":"Komoditas","url":"m_komoditas-m_komoditas"},
    {"id":5,"parent_id":3,"deskripsi":"Data master lahan","ikon":"","nama":"Lahan","singkat":"Lahan","url":"m_lahan-m_lahan"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"database","slot":4,"nama":"Kegiatan","singkat":"Kegiatan","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan kegiatan","ikon":"","nama":"Kegiatan","singkat":"Kegiatan","url":"m_kegiatan-m_kegiatan"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Kegiatan per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per lahan","ikon":"","nama":"Rekap Kegiatan per Lahan","singkat":"Kegiatan per L","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
