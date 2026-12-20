/* Konfigurasi Lelang Online (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: lelang-online.data.js. */
var appInfo = {
  "nama": "Lelang Online",
  "organisasi": "Balai Lelang Contoh",
  "deskripsi": "Lot lelang, peserta, dan penawaran berurutan. Penawaran real-time belum ada; layar perlu dimuat ulang.",
  "prefix": "lelangonline",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 16, Bandung",
      "Telp 022-0000-1015 | lelangonline@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Balai Lelang Contoh",
    "email": "lelangonline@example.com",
    "telepon": "0812-0000-1015",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_lot": {"tb":"lot","judul":"Lot","sub":"Data master lot","cols":["kode","nama","harga_awal","status","#n_penawaran_lot"]},
  "m_peserta": {"tb":"peserta","judul":"Peserta","sub":"Data master peserta","cols":["kode","nama","telepon","status","#n_penawaran_peserta"]},
  "m_penawaran": {"tb":"penawaran","judul":"Penawaran","sub":"Catatan penawaran","cols":["nomor","tgl","nama","lot_id","peserta_id","status"],"alur":["Masuk","Menang","Kalah"]}
};

var appHitung = {
  "n_penawaran_lot": {"tb":"lot","t":"Penawaran","fmt":"angka","n":"penawaran"},
  "n_penawaran_peserta": {"tb":"peserta","t":"Penawaran","fmt":"angka","n":"penawaran"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Penawaran","tb":"penawaran","meta":["nama","lot_id","peserta_id"],"catatan":["Dokumen ini dicetak dari aplikasi Lelang Online."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Penawaran per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"penawaran","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Nilai","nilai"]],"chip":"status"},
  "rekap": {"judul":"Rekap Penawaran per Lot","sub":"Jumlah per lot","tb":"penawaran","per":"lot_id","pJudul":"Lot","kolom":[["Jumlah"],["Nilai","nilai"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Penawaran",
  "tunggu": "Masuk",
  "tungguTeks": "belum ditetapkan",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = lelang-online). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "lelang-online/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"lelang-online/1/scene",
      "art": "koin",
      "judul": "Lelang Online",
      "teks": "Lot lelang, peserta, dan penawaran berurutan. Penawaran real-time belum ada; layar perlu dimuat ulang.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Penawaran",
          "m_penawaran-m_penawaran"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"lelang-online/2/scene",
      "art": "struk",
      "pill": "Penawaran",
      "judul": "Dari masuk sampai kalah",
      "teks": "Catat penawaran sekali, pantau di dashboard. Saat ini {tunggu} penawaran berstatus masuk.",
      "tombol": [
        [
          "Penawaran",
          "m_penawaran-m_penawaran"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"lelang-online/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{lot} data lot dan {penawaran} penawaran tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Lot",
          "m_lot-m_lot"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Lot",
      "icon": "database",
      "tb": "lot"
    },
    {
      "nama": "Jumlah Peserta",
      "icon": "person",
      "tb": "peserta"
    },
    {
      "nama": "Jumlah Penawaran",
      "icon": "struk",
      "tb": "penawaran"
    },
    {
      "nama": "Total Nilai",
      "icon": "koin",
      "tb": "penawaran",
      "jumlah": "nilai"
    }
  ],
  "kpi2": [
    {
      "nama": "Penawaran Masuk",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Penawaran Menang",
      "icon": "process",
      "tb": "penawaran",
      "saring": {
        "status": "Menang"
      }
    },
    {
      "nama": "Penawaran Kalah",
      "icon": "check",
      "tb": "penawaran",
      "saring": {
        "status": "Kalah"
      }
    }
  ],
  "bar": {
    "judul": "Penawaran per Lot",
    "tb": "lot",
    "per": "nama",
    "jumlah": "#n_penawaran_lot",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "penawaran",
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
        "Lot",
        "Data acuan aplikasi."
      ],
      [
        "Penawaran",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_lot-m_lot":"m_lot/m_lot/1","m_peserta-m_peserta":"m_peserta/m_peserta/1","m_penawaran-m_penawaran":"m_penawaran/m_penawaran/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master lot","ikon":"","nama":"Lot","singkat":"Lot","url":"m_lot-m_lot"},
    {"id":5,"parent_id":3,"deskripsi":"Data master peserta","ikon":"","nama":"Peserta","singkat":"Peserta","url":"m_peserta-m_peserta"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"koin","slot":4,"nama":"Penawaran","singkat":"Penawaran","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan penawaran","ikon":"","nama":"Penawaran","singkat":"Penawaran","url":"m_penawaran-m_penawaran"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Penawaran per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per lot","ikon":"","nama":"Rekap Penawaran per Lot","singkat":"Penawaran per ","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
