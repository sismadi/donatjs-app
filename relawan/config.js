/* Konfigurasi Manajemen Relawan (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: relawan.data.js. */
var appInfo = {
  "nama": "Manajemen Relawan",
  "organisasi": "Yayasan Contoh",
  "deskripsi": "Data relawan per divisi, penugasan kegiatan, dan jam kontribusi.",
  "prefix": "relawan",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 18, Bandung",
      "Telp 022-0000-1107 | relawan@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Yayasan Contoh",
    "email": "relawan@example.com",
    "telepon": "0812-0000-1107",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_divisi": {"tb":"divisi","judul":"Divisi","sub":"Data master divisi","cols":["kode","nama","status"]},
  "m_relawan": {"tb":"relawan","judul":"Relawan","sub":"Data master relawan","cols":["kode","nama","divisi_id","telepon","alamat","#n_penugasan_relawan"]},
  "m_penugasan": {"tb":"penugasan","judul":"Penugasan","sub":"Catatan penugasan","cols":["nomor","tgl","nama","relawan_id","jenis","status"],"alur":["Ditugaskan","Selesai"]}
};

var appHitung = {
  "n_penugasan_relawan": {"tb":"relawan","t":"Penugasan","fmt":"angka","n":"penugasan"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Penugasan","tb":"penugasan","meta":["nama","relawan_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Manajemen Relawan."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Penugasan per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"penugasan","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Jam","jam"]],"chip":"status"},
  "rekap": {"judul":"Rekap Penugasan per Relawan","sub":"Jumlah per relawan","tb":"penugasan","per":"relawan_id","pJudul":"Relawan","kolom":[["Jumlah"],["Jam","jam"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Penugasan",
  "tunggu": "Ditugaskan",
  "tungguTeks": "belum selesai",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = relawan). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "relawan/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"relawan/1/scene",
      "art": "person",
      "judul": "Manajemen Relawan",
      "teks": "Data relawan per divisi, penugasan kegiatan, dan jam kontribusi.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Penugasan",
          "m_penugasan-m_penugasan"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"relawan/2/scene",
      "art": "struk",
      "pill": "Penugasan",
      "judul": "Dari ditugaskan sampai selesai",
      "teks": "Catat penugasan sekali, pantau di dashboard. Saat ini {tunggu} penugasan berstatus ditugaskan.",
      "tombol": [
        [
          "Penugasan",
          "m_penugasan-m_penugasan"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"relawan/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{divisi} data divisi dan {penugasan} penugasan tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Divisi",
          "m_divisi-m_divisi"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Divisi",
      "icon": "database",
      "tb": "divisi"
    },
    {
      "nama": "Jumlah Relawan",
      "icon": "person",
      "tb": "relawan"
    },
    {
      "nama": "Jumlah Penugasan",
      "icon": "struk",
      "tb": "penugasan"
    },
    {
      "nama": "Total Jam",
      "icon": "koin",
      "tb": "penugasan",
      "jumlah": "jam"
    }
  ],
  "kpi2": [
    {
      "nama": "Penugasan Ditugaskan",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Penugasan Selesai",
      "icon": "process",
      "tb": "penugasan",
      "saring": {
        "status": "Selesai"
      }
    }
  ],
  "bar": {
    "judul": "Penugasan per Relawan",
    "tb": "relawan",
    "per": "nama",
    "jumlah": "#n_penugasan_relawan",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "penugasan",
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
        "Divisi",
        "Data acuan aplikasi."
      ],
      [
        "Penugasan",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_divisi-m_divisi":"m_divisi/m_divisi/1","m_relawan-m_relawan":"m_relawan/m_relawan/1","m_penugasan-m_penugasan":"m_penugasan/m_penugasan/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master divisi","ikon":"","nama":"Divisi","singkat":"Divisi","url":"m_divisi-m_divisi"},
    {"id":5,"parent_id":3,"deskripsi":"Data master relawan","ikon":"","nama":"Relawan","singkat":"Relawan","url":"m_relawan-m_relawan"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"person","slot":4,"nama":"Penugasan","singkat":"Penugasan","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan penugasan","ikon":"","nama":"Penugasan","singkat":"Penugasan","url":"m_penugasan-m_penugasan"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Penugasan per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per relawan","ikon":"","nama":"Rekap Penugasan per Relawan","singkat":"Penugasan per ","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
