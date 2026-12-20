/* Konfigurasi Affiliate dan Referral (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: affiliate-referral.data.js. */
var appInfo = {
  "nama": "Affiliate dan Referral",
  "organisasi": "Toko Contoh",
  "deskripsi": "Program afiliasi, afiliator, dan komisi klik atau penjualan.",
  "prefix": "affiliatereferral",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 30, Bandung",
      "Telp 022-0000-1119 | affiliatereferral@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Toko Contoh",
    "email": "affiliatereferral@example.com",
    "telepon": "0812-0000-1119",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_program": {"tb":"program","judul":"Program","sub":"Data master program","cols":["kode","nama","status"]},
  "m_afiliator": {"tb":"afiliator","judul":"Afiliator","sub":"Data master afiliator","cols":["kode","nama","program_id","telepon","alamat","#n_komisi_afiliator"]},
  "m_komisi": {"tb":"komisi","judul":"Komisi","sub":"Catatan komisi","cols":["nomor","tgl","nama","afiliator_id","jenis","status"],"alur":["Menunggu","Dibayar"]}
};

var appHitung = {
  "n_komisi_afiliator": {"tb":"afiliator","t":"Komisi","fmt":"angka","n":"komisi"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Komisi","tb":"komisi","meta":["nama","afiliator_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Affiliate dan Referral."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Komisi per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"komisi","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Komisi","komisi"]],"chip":"status"},
  "rekap": {"judul":"Rekap Komisi per Afiliator","sub":"Jumlah per afiliator","tb":"komisi","per":"afiliator_id","pJudul":"Afiliator","kolom":[["Jumlah"],["Komisi","komisi"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Komisi",
  "tunggu": "Menunggu",
  "tungguTeks": "belum dibayar",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = affiliate-referral). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "affiliate-referral/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"affiliate-referral/1/scene",
      "art": "koin",
      "judul": "Affiliate dan Referral",
      "teks": "Program afiliasi, afiliator, dan komisi klik atau penjualan.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Komisi",
          "m_komisi-m_komisi"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"affiliate-referral/2/scene",
      "art": "struk",
      "pill": "Komisi",
      "judul": "Dari menunggu sampai dibayar",
      "teks": "Catat komisi sekali, pantau di dashboard. Saat ini {tunggu} komisi berstatus menunggu.",
      "tombol": [
        [
          "Komisi",
          "m_komisi-m_komisi"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"affiliate-referral/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{program} data program dan {komisi} komisi tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Program",
          "m_program-m_program"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Program",
      "icon": "database",
      "tb": "program"
    },
    {
      "nama": "Jumlah Afiliator",
      "icon": "person",
      "tb": "afiliator"
    },
    {
      "nama": "Jumlah Komisi",
      "icon": "struk",
      "tb": "komisi"
    },
    {
      "nama": "Total Komisi",
      "icon": "koin",
      "tb": "komisi",
      "jumlah": "komisi"
    }
  ],
  "kpi2": [
    {
      "nama": "Komisi Menunggu",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Komisi Dibayar",
      "icon": "process",
      "tb": "komisi",
      "saring": {
        "status": "Dibayar"
      }
    }
  ],
  "bar": {
    "judul": "Komisi per Afiliator",
    "tb": "afiliator",
    "per": "nama",
    "jumlah": "#n_komisi_afiliator",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "komisi",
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
        "Program",
        "Data acuan aplikasi."
      ],
      [
        "Komisi",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_program-m_program":"m_program/m_program/1","m_afiliator-m_afiliator":"m_afiliator/m_afiliator/1","m_komisi-m_komisi":"m_komisi/m_komisi/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master program","ikon":"","nama":"Program","singkat":"Program","url":"m_program-m_program"},
    {"id":5,"parent_id":3,"deskripsi":"Data master afiliator","ikon":"","nama":"Afiliator","singkat":"Afiliator","url":"m_afiliator-m_afiliator"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"koin","slot":4,"nama":"Komisi","singkat":"Komisi","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan komisi","ikon":"","nama":"Komisi","singkat":"Komisi","url":"m_komisi-m_komisi"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Komisi per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per afiliator","ikon":"","nama":"Rekap Komisi per Afiliator","singkat":"Komisi per Afi","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
