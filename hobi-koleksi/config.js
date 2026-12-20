/* Konfigurasi Manajemen Hobi dan Koleksi (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: hobi-koleksi.data.js. */
var appInfo = {
  "nama": "Manajemen Hobi dan Koleksi",
  "organisasi": "Kolektor",
  "deskripsi": "Katalog koleksi pribadi: jenis, kondisi, dan riwayat perolehan atau perawatan.",
  "prefix": "hobikoleksi",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 90, Bandung",
      "Telp 022-0000-1089 | hobikoleksi@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Kolektor",
    "email": "hobikoleksi@example.com",
    "telepon": "0812-0000-1089",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_jenis": {"tb":"jenis","judul":"Jenis","sub":"Data master jenis","cols":["kode","nama","status"]},
  "m_koleksi": {"tb":"koleksi","judul":"Koleksi","sub":"Data master koleksi","cols":["kode","nama","jenis_id","lokasi","status","#n_perolehan_koleksi"]},
  "m_perolehan": {"tb":"perolehan","judul":"Perolehan","sub":"Catatan perolehan","cols":["nomor","tgl","nama","koleksi_id","jenis","status"],"alur":["Dicatat","Dipajang"]}
};

var appHitung = {
  "n_perolehan_koleksi": {"tb":"koleksi","t":"Perolehan","fmt":"angka","n":"perolehan"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Perolehan","tb":"perolehan","meta":["nama","koleksi_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Manajemen Hobi dan Koleksi."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Perolehan per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"perolehan","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Biaya","biaya"]],"chip":"status"},
  "rekap": {"judul":"Rekap Perolehan per Koleksi","sub":"Jumlah per koleksi","tb":"perolehan","per":"koleksi_id","pJudul":"Koleksi","kolom":[["Jumlah"],["Biaya","biaya"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Perolehan",
  "tunggu": "Dicatat",
  "tungguTeks": "belum dikerjakan",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = hobi-koleksi). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "hobi-koleksi/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"hobi-koleksi/1/scene",
      "art": "buku",
      "judul": "Manajemen Hobi dan Koleksi",
      "teks": "Katalog koleksi pribadi: jenis, kondisi, dan riwayat perolehan atau perawatan.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Perolehan",
          "m_perolehan-m_perolehan"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"hobi-koleksi/2/scene",
      "art": "struk",
      "pill": "Perolehan",
      "judul": "Dari dicatat sampai dipajang",
      "teks": "Catat perolehan sekali, pantau di dashboard. Saat ini {tunggu} perolehan berstatus dicatat.",
      "tombol": [
        [
          "Perolehan",
          "m_perolehan-m_perolehan"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"hobi-koleksi/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{jenis} data jenis dan {perolehan} perolehan tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Jenis",
          "m_jenis-m_jenis"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Jenis",
      "icon": "database",
      "tb": "jenis"
    },
    {
      "nama": "Jumlah Koleksi",
      "icon": "person",
      "tb": "koleksi"
    },
    {
      "nama": "Jumlah Perolehan",
      "icon": "struk",
      "tb": "perolehan"
    },
    {
      "nama": "Total Biaya",
      "icon": "koin",
      "tb": "perolehan",
      "jumlah": "biaya"
    }
  ],
  "kpi2": [
    {
      "nama": "Perolehan Dicatat",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Perolehan Dipajang",
      "icon": "process",
      "tb": "perolehan",
      "saring": {
        "status": "Dipajang"
      }
    }
  ],
  "bar": {
    "judul": "Perolehan per Koleksi",
    "tb": "koleksi",
    "per": "nama",
    "jumlah": "#n_perolehan_koleksi",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "perolehan",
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
        "Jenis",
        "Data acuan aplikasi."
      ],
      [
        "Perolehan",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_jenis-m_jenis":"m_jenis/m_jenis/1","m_koleksi-m_koleksi":"m_koleksi/m_koleksi/1","m_perolehan-m_perolehan":"m_perolehan/m_perolehan/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master jenis","ikon":"","nama":"Jenis","singkat":"Jenis","url":"m_jenis-m_jenis"},
    {"id":5,"parent_id":3,"deskripsi":"Data master koleksi","ikon":"","nama":"Koleksi","singkat":"Koleksi","url":"m_koleksi-m_koleksi"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"buku","slot":4,"nama":"Koleksi","singkat":"Koleksi","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan perolehan","ikon":"","nama":"Perolehan","singkat":"Perolehan","url":"m_perolehan-m_perolehan"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Perolehan per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per koleksi","ikon":"","nama":"Rekap Perolehan per Koleksi","singkat":"Perolehan per ","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
