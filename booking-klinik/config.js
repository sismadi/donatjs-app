/* Konfigurasi Booking Klinik dan Janji Medis (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: booking-klinik.data.js. */
var appInfo = {
  "nama": "Booking Klinik dan Janji Medis",
  "organisasi": "Klinik Contoh",
  "deskripsi": "Janji temu pasien dengan dokter, kehadiran, dan biaya konsultasi. Data contoh fiktif.",
  "prefix": "bookingklinik",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 19, Bandung",
      "Telp 022-0000-1018 | bookingklinik@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Klinik Contoh",
    "email": "bookingklinik@example.com",
    "telepon": "0812-0000-1018",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_dokter": {"tb":"dokter","judul":"Dokter","sub":"Data master dokter","cols":["kode","nama","kapasitas","tarif","status","#n_janji_dokter"]},
  "m_pasien": {"tb":"pasien","judul":"Pasien","sub":"Data master pasien","cols":["kode","nama","telepon","status","#n_janji_pasien"]},
  "m_janji": {"tb":"janji","judul":"Janji","sub":"Catatan janji","cols":["nomor","tgl","pasien_id","dokter_id","#biaya","status"],"alur":["Terjadwal","Hadir","Selesai","Batal"]}
};

var appHitung = {
  "biaya": {"tb":"janji","t":"Biaya","kali":["sesi","tarif"]},
  "n_janji_dokter": {"tb":"dokter","t":"Janji","fmt":"angka","n":"janji"},
  "n_janji_pasien": {"tb":"pasien","t":"Janji","fmt":"angka","n":"janji"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Janji","tb":"janji","meta":["nama","pasien_id","dokter_id"],"catatan":["Dokumen ini dicetak dari aplikasi Booking Klinik dan Janji Medis."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Janji per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"janji","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Total","#biaya"]],"chip":"status"},
  "rekap": {"judul":"Rekap Janji per Pasien","sub":"Jumlah per pasien","tb":"janji","per":"pasien_id","pJudul":"Pasien","kolom":[["Jumlah"],["Total","#biaya"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Janji",
  "tunggu": "Terjadwal",
  "tungguTeks": "belum check-in",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = booking-klinik). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "booking-klinik/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"booking-klinik/1/scene",
      "art": "calendar",
      "judul": "Booking Klinik dan Janji Medis",
      "teks": "Janji temu pasien dengan dokter, kehadiran, dan biaya konsultasi. Data contoh fiktif.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Janji",
          "m_janji-m_janji"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"booking-klinik/2/scene",
      "art": "struk",
      "pill": "Janji",
      "judul": "Dari terjadwal sampai batal",
      "teks": "Catat janji sekali, pantau di dashboard. Saat ini {tunggu} janji berstatus terjadwal.",
      "tombol": [
        [
          "Janji",
          "m_janji-m_janji"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"booking-klinik/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{dokter} data dokter dan {janji} janji tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Dokter",
          "m_dokter-m_dokter"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Dokter",
      "icon": "database",
      "tb": "dokter"
    },
    {
      "nama": "Jumlah Pasien",
      "icon": "person",
      "tb": "pasien"
    },
    {
      "nama": "Jumlah Janji",
      "icon": "struk",
      "tb": "janji"
    },
    {
      "nama": "Total Janji",
      "icon": "koin",
      "tb": "janji",
      "jumlah": "#biaya"
    }
  ],
  "kpi2": [
    {
      "nama": "Janji Terjadwal",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Janji Hadir",
      "icon": "process",
      "tb": "janji",
      "saring": {
        "status": "Hadir"
      }
    },
    {
      "nama": "Janji Selesai",
      "icon": "check",
      "tb": "janji",
      "saring": {
        "status": "Selesai"
      }
    },
    {
      "nama": "Janji Batal",
      "icon": "check",
      "tb": "janji",
      "saring": {
        "status": "Batal"
      }
    }
  ],
  "bar": {
    "judul": "Janji per Dokter",
    "tb": "dokter",
    "per": "nama",
    "jumlah": "#n_janji_dokter",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "janji",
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
        "Dokter",
        "Data acuan aplikasi."
      ],
      [
        "Janji",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_dokter-m_dokter":"m_dokter/m_dokter/1","m_pasien-m_pasien":"m_pasien/m_pasien/1","m_janji-m_janji":"m_janji/m_janji/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master dokter","ikon":"","nama":"Dokter","singkat":"Dokter","url":"m_dokter-m_dokter"},
    {"id":5,"parent_id":3,"deskripsi":"Data master pasien","ikon":"","nama":"Pasien","singkat":"Pasien","url":"m_pasien-m_pasien"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"calendar","slot":4,"nama":"Janji","singkat":"Janji","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan janji","ikon":"","nama":"Janji","singkat":"Janji","url":"m_janji-m_janji"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Janji per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per pasien","ikon":"","nama":"Rekap Janji per Pasien","singkat":"Janji per Pasi","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
