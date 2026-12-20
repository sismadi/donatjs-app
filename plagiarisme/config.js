/* Konfigurasi Pengecekan Plagiarisme (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: plagiarisme.data.js. */
var appInfo = {
  "nama": "Pengecekan Plagiarisme",
  "organisasi": "Perpustakaan Contoh",
  "deskripsi": "Koleksi sendiri, penulis, dan hasil pengecekan kemiripan yang diinput manual. Pembanding web dan mesin pembanding tidak termasuk.",
  "prefix": "plagiarisme",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 22, Bandung",
      "Telp 022-0000-1111 | plagiarisme@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Perpustakaan Contoh",
    "email": "plagiarisme@example.com",
    "telepon": "0812-0000-1111",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_koleksi": {"tb":"koleksi","judul":"Koleksi","sub":"Data master koleksi","cols":["kode","nama","status"]},
  "m_penulis": {"tb":"penulis","judul":"Penulis","sub":"Data master penulis","cols":["kode","nama","koleksi_id","telepon","alamat","#n_pengecekan_penulis"]},
  "m_pengecekan": {"tb":"pengecekan","judul":"Pengecekan","sub":"Catatan pengecekan","cols":["nomor","tgl","nama","penulis_id","jenis","status"],"alur":["Antre","Selesai"]}
};

var appHitung = {
  "n_pengecekan_penulis": {"tb":"penulis","t":"Pengecekan","fmt":"angka","n":"pengecekan"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Pengecekan","tb":"pengecekan","meta":["nama","penulis_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Pengecekan Plagiarisme."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Pengecekan per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"pengecekan","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Kemiripan","kemiripan"]],"chip":"status"},
  "rekap": {"judul":"Rekap Pengecekan per Penulis","sub":"Jumlah per penulis","tb":"pengecekan","per":"penulis_id","pJudul":"Penulis","kolom":[["Jumlah"],["Kemiripan","kemiripan"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Pengecekan",
  "tunggu": "Antre",
  "tungguTeks": "masih antre",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = plagiarisme). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "plagiarisme/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"plagiarisme/1/scene",
      "art": "search",
      "judul": "Pengecekan Plagiarisme",
      "teks": "Koleksi sendiri, penulis, dan hasil pengecekan kemiripan yang diinput manual. Pembanding web dan mesin pembanding tidak termasuk.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Pengecekan",
          "m_pengecekan-m_pengecekan"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"plagiarisme/2/scene",
      "art": "struk",
      "pill": "Pengecekan",
      "judul": "Dari antre sampai selesai",
      "teks": "Catat pengecekan sekali, pantau di dashboard. Saat ini {tunggu} pengecekan berstatus antre.",
      "tombol": [
        [
          "Pengecekan",
          "m_pengecekan-m_pengecekan"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"plagiarisme/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{koleksi} data koleksi dan {pengecekan} pengecekan tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Koleksi",
          "m_koleksi-m_koleksi"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Koleksi",
      "icon": "database",
      "tb": "koleksi"
    },
    {
      "nama": "Jumlah Penulis",
      "icon": "person",
      "tb": "penulis"
    },
    {
      "nama": "Jumlah Pengecekan",
      "icon": "struk",
      "tb": "pengecekan"
    },
    {
      "nama": "Total Kemiripan",
      "icon": "koin",
      "tb": "pengecekan",
      "jumlah": "kemiripan"
    }
  ],
  "kpi2": [
    {
      "nama": "Pengecekan Antre",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Pengecekan Selesai",
      "icon": "process",
      "tb": "pengecekan",
      "saring": {
        "status": "Selesai"
      }
    }
  ],
  "bar": {
    "judul": "Pengecekan per Penulis",
    "tb": "penulis",
    "per": "nama",
    "jumlah": "#n_pengecekan_penulis",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "pengecekan",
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
        "Koleksi",
        "Data acuan aplikasi."
      ],
      [
        "Pengecekan",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_koleksi-m_koleksi":"m_koleksi/m_koleksi/1","m_penulis-m_penulis":"m_penulis/m_penulis/1","m_pengecekan-m_pengecekan":"m_pengecekan/m_pengecekan/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master koleksi","ikon":"","nama":"Koleksi","singkat":"Koleksi","url":"m_koleksi-m_koleksi"},
    {"id":5,"parent_id":3,"deskripsi":"Data master penulis","ikon":"","nama":"Penulis","singkat":"Penulis","url":"m_penulis-m_penulis"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"search","slot":4,"nama":"Pengecekan","singkat":"Pengecekan","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan pengecekan","ikon":"","nama":"Pengecekan","singkat":"Pengecekan","url":"m_pengecekan-m_pengecekan"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Pengecekan per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per penulis","ikon":"","nama":"Rekap Pengecekan per Penulis","singkat":"Pengecekan per","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
