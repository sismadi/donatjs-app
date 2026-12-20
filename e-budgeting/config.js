/* Konfigurasi e-Budgeting (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: e-budgeting.data.js. */
var appInfo = {
  "nama": "e-Budgeting",
  "organisasi": "Pemda Contoh",
  "deskripsi": "Unit, program, anggaran berjenjang, dan realisasi belanja per anggaran.",
  "prefix": "ebudgeting",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 15, Bandung",
      "Telp 022-0000-1104 | ebudgeting@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Pemda Contoh",
    "email": "ebudgeting@example.com",
    "telepon": "0812-0000-1104",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_unit": {"tb":"unit","judul":"Unit","sub":"Data master unit","cols":["kode","nama","status","#n_anggaran_unit"]},
  "m_program": {"tb":"program","judul":"Program","sub":"Data master program","cols":["kode","nama","status","#n_anggaran_program"]},
  "m_anggaran": {"tb":"anggaran","judul":"Anggaran","sub":"Catatan anggaran","cols":["nomor","tgl","nama","unit_id","program_id","#total_anggaran","status"],"alur":["Draf","Diajukan","Disahkan"],"anak":[{"tb":"realisasi","cols":["nama","jumlah","harga","#jml_realisasi"]}]}
};

var appHitung = {
  "jml_realisasi": {"tb":"realisasi","t":"Subtotal","kali":["jumlah","harga"]},
  "total_anggaran": {"tb":"anggaran","t":"Total","jumlah":{"tb":"realisasi","kol":"#jml_realisasi"}},
  "n_anggaran_unit": {"tb":"unit","t":"Anggaran","fmt":"angka","n":"anggaran"},
  "n_anggaran_program": {"tb":"program","t":"Anggaran","fmt":"angka","n":"anggaran"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Anggaran","tb":"anggaran","meta":["nama","unit_id","program_id"],"catatan":["Dokumen ini dicetak dari aplikasi e-Budgeting."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"realisasi","cols":["nama","jumlah","harga","#jml_realisasi"]},"ringkas":["#total_anggaran"],"terbilang":"#total_anggaran","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Anggaran per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"anggaran","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Pagu","pagu"]],"chip":"status"},
  "rekap": {"judul":"Rekap Anggaran per Unit","sub":"Jumlah per unit","tb":"anggaran","per":"unit_id","pJudul":"Unit","kolom":[["Jumlah"],["Pagu","pagu"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Anggaran",
  "tunggu": "Draf",
  "tungguTeks": "belum diajukan",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = e-budgeting). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "e-budgeting/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"e-budgeting/1/scene",
      "art": "koin",
      "judul": "e-Budgeting",
      "teks": "Unit, program, anggaran berjenjang, dan realisasi belanja per anggaran.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Anggaran",
          "m_anggaran-m_anggaran"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"e-budgeting/2/scene",
      "art": "struk",
      "pill": "Anggaran",
      "judul": "Dari draf sampai disahkan",
      "teks": "Catat anggaran sekali, pantau di dashboard. Saat ini {tunggu} anggaran berstatus draf.",
      "tombol": [
        [
          "Anggaran",
          "m_anggaran-m_anggaran"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"e-budgeting/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{unit} data unit dan {anggaran} anggaran tercatat. Rekap dibaca dari data yang sama.",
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
      "nama": "Jumlah Program",
      "icon": "person",
      "tb": "program"
    },
    {
      "nama": "Jumlah Anggaran",
      "icon": "struk",
      "tb": "anggaran"
    },
    {
      "nama": "Total Pagu",
      "icon": "koin",
      "tb": "anggaran",
      "jumlah": "pagu"
    }
  ],
  "kpi2": [
    {
      "nama": "Anggaran Draf",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Anggaran Diajukan",
      "icon": "process",
      "tb": "anggaran",
      "saring": {
        "status": "Diajukan"
      }
    },
    {
      "nama": "Anggaran Disahkan",
      "icon": "check",
      "tb": "anggaran",
      "saring": {
        "status": "Disahkan"
      }
    }
  ],
  "bar": {
    "judul": "Anggaran per Unit",
    "tb": "unit",
    "per": "nama",
    "jumlah": "#n_anggaran_unit",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "anggaran",
    "tgl": "tgl",
    "kolom": [
      "nomor",
      "tgl",
      "nama",
      "#total_anggaran"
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
        "Anggaran",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_unit-m_unit":"m_unit/m_unit/1","m_program-m_program":"m_program/m_program/1","m_anggaran-m_anggaran":"m_anggaran/m_anggaran/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master unit","ikon":"","nama":"Unit","singkat":"Unit","url":"m_unit-m_unit"},
    {"id":5,"parent_id":3,"deskripsi":"Data master program","ikon":"","nama":"Program","singkat":"Program","url":"m_program-m_program"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"koin","slot":4,"nama":"Anggaran","singkat":"Anggaran","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan anggaran","ikon":"","nama":"Anggaran","singkat":"Anggaran","url":"m_anggaran-m_anggaran"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Anggaran per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per unit","ikon":"","nama":"Rekap Anggaran per Unit","singkat":"Anggaran per U","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
