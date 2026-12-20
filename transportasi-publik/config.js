/* Konfigurasi Transportasi Publik (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: transportasi-publik.data.js. */
var appInfo = {
  "nama": "Transportasi Publik",
  "organisasi": "Operator Contoh",
  "deskripsi": "Rute, penumpang, dan tiket per kursi. Pelacakan real-time belum ada.",
  "prefix": "transportasipublik",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 58, Bandung",
      "Telp 022-0000-1057 | transportasipublik@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Operator Contoh",
    "email": "transportasipublik@example.com",
    "telepon": "0812-0000-1057",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_rute": {"tb":"rute","judul":"Rute","sub":"Data master rute","cols":["kode","nama","kapasitas","tarif","status","#n_tiket_rute"]},
  "m_penumpang": {"tb":"penumpang","judul":"Penumpang","sub":"Data master penumpang","cols":["kode","nama","telepon","status","#n_tiket_penumpang"]},
  "m_tiket": {"tb":"tiket","judul":"Tiket","sub":"Catatan tiket","cols":["nomor","tgl","penumpang_id","rute_id","#biaya","status"],"alur":["Dipesan","Dibayar","Naik","Batal"]}
};

var appHitung = {
  "biaya": {"tb":"tiket","t":"Biaya","kali":["kursi","tarif"]},
  "n_tiket_rute": {"tb":"rute","t":"Tiket","fmt":"angka","n":"tiket"},
  "n_tiket_penumpang": {"tb":"penumpang","t":"Tiket","fmt":"angka","n":"tiket"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Tiket","tb":"tiket","meta":["nama","penumpang_id","rute_id"],"catatan":["Dokumen ini dicetak dari aplikasi Transportasi Publik."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Tiket per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"tiket","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Total","#biaya"]],"chip":"status"},
  "rekap": {"judul":"Rekap Tiket per Penumpang","sub":"Jumlah per penumpang","tb":"tiket","per":"penumpang_id","pJudul":"Penumpang","kolom":[["Jumlah"],["Total","#biaya"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Tiket",
  "tunggu": "Dipesan",
  "tungguTeks": "belum check-in",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = transportasi-publik). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "transportasi-publik/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"transportasi-publik/1/scene",
      "art": "geo",
      "judul": "Transportasi Publik",
      "teks": "Rute, penumpang, dan tiket per kursi. Pelacakan real-time belum ada.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Tiket",
          "m_tiket-m_tiket"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"transportasi-publik/2/scene",
      "art": "struk",
      "pill": "Tiket",
      "judul": "Dari dipesan sampai batal",
      "teks": "Catat tiket sekali, pantau di dashboard. Saat ini {tunggu} tiket berstatus dipesan.",
      "tombol": [
        [
          "Tiket",
          "m_tiket-m_tiket"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"transportasi-publik/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{rute} data rute dan {tiket} tiket tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Rute",
          "m_rute-m_rute"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Rute",
      "icon": "database",
      "tb": "rute"
    },
    {
      "nama": "Jumlah Penumpang",
      "icon": "person",
      "tb": "penumpang"
    },
    {
      "nama": "Jumlah Tiket",
      "icon": "struk",
      "tb": "tiket"
    },
    {
      "nama": "Total Tiket",
      "icon": "koin",
      "tb": "tiket",
      "jumlah": "#biaya"
    }
  ],
  "kpi2": [
    {
      "nama": "Tiket Dipesan",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Tiket Dibayar",
      "icon": "process",
      "tb": "tiket",
      "saring": {
        "status": "Dibayar"
      }
    },
    {
      "nama": "Tiket Naik",
      "icon": "check",
      "tb": "tiket",
      "saring": {
        "status": "Naik"
      }
    },
    {
      "nama": "Tiket Batal",
      "icon": "check",
      "tb": "tiket",
      "saring": {
        "status": "Batal"
      }
    }
  ],
  "bar": {
    "judul": "Tiket per Rute",
    "tb": "rute",
    "per": "nama",
    "jumlah": "#n_tiket_rute",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "tiket",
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
        "Rute",
        "Data acuan aplikasi."
      ],
      [
        "Tiket",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_rute-m_rute":"m_rute/m_rute/1","m_penumpang-m_penumpang":"m_penumpang/m_penumpang/1","m_tiket-m_tiket":"m_tiket/m_tiket/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master rute","ikon":"","nama":"Rute","singkat":"Rute","url":"m_rute-m_rute"},
    {"id":5,"parent_id":3,"deskripsi":"Data master penumpang","ikon":"","nama":"Penumpang","singkat":"Penumpang","url":"m_penumpang-m_penumpang"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"geo","slot":4,"nama":"Tiket","singkat":"Tiket","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan tiket","ikon":"","nama":"Tiket","singkat":"Tiket","url":"m_tiket-m_tiket"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Tiket per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per penumpang","ikon":"","nama":"Rekap Tiket per Penumpang","singkat":"Tiket per Penu","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
