/* Konfigurasi Note-taking dan Mind Map (Catatan) (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: note-taking.data.js. */
var appInfo = {
  "nama": "Note-taking dan Mind Map (Catatan)",
  "organisasi": "Pribadi",
  "deskripsi": "Versi catatan: buku catatan, isi, dan status draf atau final. Kanvas whiteboard dan mind map belum ada.",
  "prefix": "notetaking",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 61, Bandung",
      "Telp 022-0000-1150 | notetaking@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Pribadi",
    "email": "notetaking@example.com",
    "telepon": "0812-0000-1150",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_buku": {"tb":"buku","judul":"Buku","sub":"Data master buku","cols":["kode","nama","status","#n_catatan_buku"]},
  "m_catatan": {"tb":"catatan","judul":"Catatan","sub":"Catatan catatan","cols":["nomor","tgl","nama","buku_id","status"],"alur":["Draf","Final"]}
};

var appHitung = {
  "n_catatan_buku": {"tb":"buku","t":"Catatan","fmt":"angka","n":"catatan"}
};

var appCetak = {

};

var appLaporan = {
  "bulanan": {"judul":"Catatan per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"catatan","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"]],"chip":"status"},
  "rekap": {"judul":"Rekap Catatan per Buku","sub":"Jumlah per buku","tb":"catatan","per":"buku_id","pJudul":"Buku","kolom":[["Jumlah"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Catatan",
  "tunggu": "Draf",
  "tungguTeks": "masih draf",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = note-taking). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "note-taking/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"note-taking/1/scene",
      "art": "pen",
      "judul": "Note-taking dan Mind Map (Catatan)",
      "teks": "Versi catatan: buku catatan, isi, dan status draf atau final. Kanvas whiteboard dan mind map belum ada.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Catatan",
          "m_catatan-m_catatan"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"note-taking/2/scene",
      "art": "struk",
      "pill": "Catatan",
      "judul": "Dari draf sampai final",
      "teks": "Catat catatan sekali, pantau di dashboard. Saat ini {tunggu} catatan berstatus draf.",
      "tombol": [
        [
          "Catatan",
          "m_catatan-m_catatan"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"note-taking/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{buku} data buku dan {catatan} catatan tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Buku",
          "m_buku-m_buku"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Buku",
      "icon": "database",
      "tb": "buku"
    },
    {
      "nama": "Jumlah Catatan",
      "icon": "struk",
      "tb": "catatan"
    }
  ],
  "kpi2": [
    {
      "nama": "Catatan Draf",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Catatan Final",
      "icon": "process",
      "tb": "catatan",
      "saring": {
        "status": "Final"
      }
    }
  ],
  "bar": {
    "judul": "Catatan per Buku",
    "tb": "buku",
    "per": "nama",
    "jumlah": "#n_catatan_buku",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "catatan",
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
        "Buku",
        "Data acuan aplikasi."
      ],
      [
        "Catatan",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_buku-m_buku":"m_buku/m_buku/1","m_catatan-m_catatan":"m_catatan/m_catatan/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master buku","ikon":"","nama":"Buku","singkat":"Buku","url":"m_buku-m_buku"},
    {"id":5,"parent_id":0,"deskripsi":"","ikon":"pen","slot":4,"nama":"Note-taking","singkat":"Note-takin","url":""},
    {"id":6,"parent_id":5,"deskripsi":"Catatan catatan","ikon":"","nama":"Catatan","singkat":"Catatan","url":"m_catatan-m_catatan"},
    {"id":7,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":8,"parent_id":7,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Catatan per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":9,"parent_id":7,"deskripsi":"Jumlah per buku","ikon":"","nama":"Rekap Catatan per Buku","singkat":"Catatan per Bu","url":"lap-rekap"},
    {"id":10,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
