/* Konfigurasi Manajemen Gedung dan Fasilitas (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: manajemen-gedung.data.js. */
var appInfo = {
  "nama": "Manajemen Gedung dan Fasilitas",
  "organisasi": "Gedung Contoh",
  "deskripsi": "Ruangan, penyewa, dan jadwal pemakaian fasilitas beserta biayanya.",
  "prefix": "manajemengedung",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 54, Bandung",
      "Telp 022-0000-1053 | manajemengedung@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Gedung Contoh",
    "email": "manajemengedung@example.com",
    "telepon": "0812-0000-1053",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_ruangan": {"tb":"ruangan","judul":"Ruangan","sub":"Data master ruangan","cols":["kode","nama","kapasitas","tarif","status","#n_pemakaian_ruangan"]},
  "m_penyewa": {"tb":"penyewa","judul":"Penyewa","sub":"Data master penyewa","cols":["kode","nama","telepon","status","#n_pemakaian_penyewa"]},
  "m_pemakaian": {"tb":"pemakaian","judul":"Pemakaian","sub":"Catatan pemakaian","cols":["nomor","tgl","penyewa_id","ruangan_id","#biaya","status"],"alur":["Dipesan","Checkin","Selesai","Batal"]}
};

var appHitung = {
  "biaya": {"tb":"pemakaian","t":"Biaya","kali":["jam","tarif"]},
  "n_pemakaian_ruangan": {"tb":"ruangan","t":"Pemakaian","fmt":"angka","n":"pemakaian"},
  "n_pemakaian_penyewa": {"tb":"penyewa","t":"Pemakaian","fmt":"angka","n":"pemakaian"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Pemakaian","tb":"pemakaian","meta":["nama","penyewa_id","ruangan_id"],"catatan":["Dokumen ini dicetak dari aplikasi Manajemen Gedung dan Fasilitas."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Pemakaian per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"pemakaian","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Total","#biaya"]],"chip":"status"},
  "rekap": {"judul":"Rekap Pemakaian per Penyewa","sub":"Jumlah per penyewa","tb":"pemakaian","per":"penyewa_id","pJudul":"Penyewa","kolom":[["Jumlah"],["Total","#biaya"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Pemakaian",
  "tunggu": "Dipesan",
  "tungguTeks": "belum check-in",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = manajemen-gedung). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "manajemen-gedung/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"manajemen-gedung/1/scene",
      "art": "house",
      "judul": "Manajemen Gedung dan Fasilitas",
      "teks": "Ruangan, penyewa, dan jadwal pemakaian fasilitas beserta biayanya.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Pemakaian",
          "m_pemakaian-m_pemakaian"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"manajemen-gedung/2/scene",
      "art": "struk",
      "pill": "Pemakaian",
      "judul": "Dari dipesan sampai batal",
      "teks": "Catat pemakaian sekali, pantau di dashboard. Saat ini {tunggu} pemakaian berstatus dipesan.",
      "tombol": [
        [
          "Pemakaian",
          "m_pemakaian-m_pemakaian"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"manajemen-gedung/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{ruangan} data ruangan dan {pemakaian} pemakaian tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Ruangan",
          "m_ruangan-m_ruangan"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Ruangan",
      "icon": "database",
      "tb": "ruangan"
    },
    {
      "nama": "Jumlah Penyewa",
      "icon": "person",
      "tb": "penyewa"
    },
    {
      "nama": "Jumlah Pemakaian",
      "icon": "struk",
      "tb": "pemakaian"
    },
    {
      "nama": "Total Pemakaian",
      "icon": "koin",
      "tb": "pemakaian",
      "jumlah": "#biaya"
    }
  ],
  "kpi2": [
    {
      "nama": "Pemakaian Dipesan",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Pemakaian Checkin",
      "icon": "process",
      "tb": "pemakaian",
      "saring": {
        "status": "Checkin"
      }
    },
    {
      "nama": "Pemakaian Selesai",
      "icon": "check",
      "tb": "pemakaian",
      "saring": {
        "status": "Selesai"
      }
    },
    {
      "nama": "Pemakaian Batal",
      "icon": "check",
      "tb": "pemakaian",
      "saring": {
        "status": "Batal"
      }
    }
  ],
  "bar": {
    "judul": "Pemakaian per Ruangan",
    "tb": "ruangan",
    "per": "nama",
    "jumlah": "#n_pemakaian_ruangan",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "pemakaian",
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
        "Ruangan",
        "Data acuan aplikasi."
      ],
      [
        "Pemakaian",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_ruangan-m_ruangan":"m_ruangan/m_ruangan/1","m_penyewa-m_penyewa":"m_penyewa/m_penyewa/1","m_pemakaian-m_pemakaian":"m_pemakaian/m_pemakaian/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master ruangan","ikon":"","nama":"Ruangan","singkat":"Ruangan","url":"m_ruangan-m_ruangan"},
    {"id":5,"parent_id":3,"deskripsi":"Data master penyewa","ikon":"","nama":"Penyewa","singkat":"Penyewa","url":"m_penyewa-m_penyewa"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"house","slot":4,"nama":"Pemakaian","singkat":"Pemakaian","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan pemakaian","ikon":"","nama":"Pemakaian","singkat":"Pemakaian","url":"m_pemakaian-m_pemakaian"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Pemakaian per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per penyewa","ikon":"","nama":"Rekap Pemakaian per Penyewa","singkat":"Pemakaian per ","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
