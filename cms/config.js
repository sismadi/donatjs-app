/* Konfigurasi CMS (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: cms.data.js. */
var appInfo = {
  "nama": "CMS",
  "organisasi": "Redaksi Contoh",
  "deskripsi": "Artikel per seksi, revisi, dan halaman statis dengan alur draf sampai terbit.",
  "prefix": "cms",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 73, Bandung",
      "Telp 022-0000-1072 | cms@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Redaksi Contoh",
    "email": "cms@example.com",
    "telepon": "0812-0000-1072",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_seksi": {"tb":"seksi","judul":"Seksi","sub":"Data master seksi","cols":["kode","nama","status","#n_artikel_seksi"]},
  "m_artikel": {"tb":"artikel","judul":"Artikel","sub":"Catatan artikel","cols":["nomor","tgl","nama","penulis","seksi_id","status"],"alur":["Draf","Review","Terbit"],"anak":[{"tb":"revisi","cols":["tgl","oleh","isi"]}]},
  "m_halaman": {"tb":"halaman","judul":"Halaman","sub":"Catatan halaman","cols":["nomor","tgl","nama","status"],"alur":["Draf","Terbit"]}
};

var appHitung = {
  "n_artikel_seksi": {"tb":"seksi","t":"Artikel","fmt":"angka","n":"artikel"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Artikel","tb":"artikel","meta":["nama","penulis","seksi_id"],"catatan":["Dokumen ini dicetak dari aplikasi CMS."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"revisi","cols":["tgl","oleh","isi"]},"ttd":[["Petugas","",""],["Penerima","",""]]},
  "bukti_halaman": {"judul":"Bukti Halaman","tb":"halaman","meta":["nama"],"catatan":["Dokumen ini dicetak dari aplikasi CMS."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Artikel per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"artikel","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"]],"chip":"status"},
  "rekap": {"judul":"Rekap Artikel per Seksi","sub":"Jumlah per seksi","tb":"artikel","per":"seksi_id","pJudul":"Seksi","kolom":[["Jumlah"]],"chip":"status"},
  "bulanan_halaman": {"judul":"Halaman per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"halaman","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"]],"chip":"status"},
  "rekap_halaman": {"judul":"Rekap Halaman per Status","sub":"Jumlah per status","tb":"halaman","per":"status","pJudul":"Status","kolom":[["Jumlah"]]}
};

var appBeranda = {
  "istilah": "Artikel",
  "tunggu": "Draf",
  "tungguTeks": "belum terbit",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = cms). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "cms/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"cms/1/scene",
      "art": "file",
      "judul": "CMS",
      "teks": "Artikel per seksi, revisi, dan halaman statis dengan alur draf sampai terbit.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Artikel",
          "m_artikel-m_artikel"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"cms/2/scene",
      "art": "struk",
      "pill": "Artikel",
      "judul": "Dari draf sampai terbit",
      "teks": "Catat artikel sekali, pantau di dashboard. Saat ini {tunggu} artikel berstatus draf.",
      "tombol": [
        [
          "Artikel",
          "m_artikel-m_artikel"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"cms/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{seksi} data seksi dan {artikel} artikel tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Seksi",
          "m_seksi-m_seksi"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Seksi",
      "icon": "database",
      "tb": "seksi"
    },
    {
      "nama": "Jumlah Artikel",
      "icon": "struk",
      "tb": "artikel"
    }
  ],
  "kpi2": [
    {
      "nama": "Artikel Draf",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Artikel Review",
      "icon": "process",
      "tb": "artikel",
      "saring": {
        "status": "Review"
      }
    },
    {
      "nama": "Artikel Terbit",
      "icon": "check",
      "tb": "artikel",
      "saring": {
        "status": "Terbit"
      }
    }
  ],
  "bar": {
    "judul": "Artikel per Seksi",
    "tb": "seksi",
    "per": "nama",
    "jumlah": "#n_artikel_seksi",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "artikel",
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
        "Seksi",
        "Data acuan aplikasi."
      ],
      [
        "Artikel",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_seksi-m_seksi":"m_seksi/m_seksi/1","m_artikel-m_artikel":"m_artikel/m_artikel/1","m_halaman-m_halaman":"m_halaman/m_halaman/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua","lap-bulanan_halaman":"lap/bulanan_halaman/semua","lap-rekap_halaman":"lap/rekap_halaman/1"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master seksi","ikon":"","nama":"Seksi","singkat":"Seksi","url":"m_seksi-m_seksi"},
    {"id":5,"parent_id":0,"deskripsi":"","ikon":"file","slot":4,"nama":"Konten","singkat":"Konten","url":""},
    {"id":6,"parent_id":5,"deskripsi":"Catatan artikel","ikon":"","nama":"Artikel","singkat":"Artikel","url":"m_artikel-m_artikel"},
    {"id":7,"parent_id":5,"deskripsi":"Catatan halaman","ikon":"","nama":"Halaman","singkat":"Halaman","url":"m_halaman-m_halaman"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Artikel per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per seksi","ikon":"","nama":"Rekap Artikel per Seksi","singkat":"Artikel per Se","url":"lap-rekap"},
    {"id":11,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Halaman per Bulan","singkat":"Bulan","url":"lap-bulanan_halaman"},
    {"id":12,"parent_id":8,"deskripsi":"Jumlah per status","ikon":"","nama":"Rekap Halaman per Status","singkat":"Halaman per St","url":"lap-rekap_halaman"},
    {"id":13,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
