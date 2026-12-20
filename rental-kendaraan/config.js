/* Konfigurasi Rental Kendaraan (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: rental-kendaraan.data.js. */
var appInfo = {
  "nama": "Rental Kendaraan",
  "organisasi": "Rental Contoh",
  "deskripsi": "Armada, penyewa, sewa per hari, dan biaya total.",
  "prefix": "rentalkendaraan",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 20, Bandung",
      "Telp 022-0000-1019 | rentalkendaraan@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Rental Contoh",
    "email": "rentalkendaraan@example.com",
    "telepon": "0812-0000-1019",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_kendaraan": {"tb":"kendaraan","judul":"Kendaraan","sub":"Data master kendaraan","cols":["kode","nama","kapasitas","tarif","status","#n_sewa_kendaraan"]},
  "m_penyewa": {"tb":"penyewa","judul":"Penyewa","sub":"Data master penyewa","cols":["kode","nama","telepon","status","#n_sewa_penyewa"]},
  "m_sewa": {"tb":"sewa","judul":"Sewa","sub":"Catatan sewa","cols":["nomor","tgl","penyewa_id","kendaraan_id","#biaya","status"],"alur":["Dipesan","Berjalan","Kembali","Batal"]}
};

var appHitung = {
  "biaya": {"tb":"sewa","t":"Biaya","kali":["hari","tarif"]},
  "n_sewa_kendaraan": {"tb":"kendaraan","t":"Sewa","fmt":"angka","n":"sewa"},
  "n_sewa_penyewa": {"tb":"penyewa","t":"Sewa","fmt":"angka","n":"sewa"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Sewa","tb":"sewa","meta":["nama","penyewa_id","kendaraan_id"],"catatan":["Dokumen ini dicetak dari aplikasi Rental Kendaraan."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Sewa per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"sewa","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Total","#biaya"]],"chip":"status"},
  "rekap": {"judul":"Rekap Sewa per Penyewa","sub":"Jumlah per penyewa","tb":"sewa","per":"penyewa_id","pJudul":"Penyewa","kolom":[["Jumlah"],["Total","#biaya"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Sewa",
  "tunggu": "Dipesan",
  "tungguTeks": "belum check-in",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = rental-kendaraan). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "rental-kendaraan/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"rental-kendaraan/1/scene",
      "art": "calendar",
      "judul": "Rental Kendaraan",
      "teks": "Armada, penyewa, sewa per hari, dan biaya total.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Sewa",
          "m_sewa-m_sewa"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"rental-kendaraan/2/scene",
      "art": "struk",
      "pill": "Sewa",
      "judul": "Dari dipesan sampai batal",
      "teks": "Catat sewa sekali, pantau di dashboard. Saat ini {tunggu} sewa berstatus dipesan.",
      "tombol": [
        [
          "Sewa",
          "m_sewa-m_sewa"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"rental-kendaraan/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{kendaraan} data kendaraan dan {sewa} sewa tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Kendaraan",
          "m_kendaraan-m_kendaraan"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Kendaraan",
      "icon": "database",
      "tb": "kendaraan"
    },
    {
      "nama": "Jumlah Penyewa",
      "icon": "person",
      "tb": "penyewa"
    },
    {
      "nama": "Jumlah Sewa",
      "icon": "struk",
      "tb": "sewa"
    },
    {
      "nama": "Total Sewa",
      "icon": "koin",
      "tb": "sewa",
      "jumlah": "#biaya"
    }
  ],
  "kpi2": [
    {
      "nama": "Sewa Dipesan",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Sewa Berjalan",
      "icon": "process",
      "tb": "sewa",
      "saring": {
        "status": "Berjalan"
      }
    },
    {
      "nama": "Sewa Kembali",
      "icon": "check",
      "tb": "sewa",
      "saring": {
        "status": "Kembali"
      }
    },
    {
      "nama": "Sewa Batal",
      "icon": "check",
      "tb": "sewa",
      "saring": {
        "status": "Batal"
      }
    }
  ],
  "bar": {
    "judul": "Sewa per Kendaraan",
    "tb": "kendaraan",
    "per": "nama",
    "jumlah": "#n_sewa_kendaraan",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "sewa",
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
        "Kendaraan",
        "Data acuan aplikasi."
      ],
      [
        "Sewa",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_kendaraan-m_kendaraan":"m_kendaraan/m_kendaraan/1","m_penyewa-m_penyewa":"m_penyewa/m_penyewa/1","m_sewa-m_sewa":"m_sewa/m_sewa/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master kendaraan","ikon":"","nama":"Kendaraan","singkat":"Kendaraan","url":"m_kendaraan-m_kendaraan"},
    {"id":5,"parent_id":3,"deskripsi":"Data master penyewa","ikon":"","nama":"Penyewa","singkat":"Penyewa","url":"m_penyewa-m_penyewa"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"calendar","slot":4,"nama":"Sewa","singkat":"Sewa","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan sewa","ikon":"","nama":"Sewa","singkat":"Sewa","url":"m_sewa-m_sewa"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Sewa per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per penyewa","ikon":"","nama":"Rekap Sewa per Penyewa","singkat":"Sewa per Penye","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
