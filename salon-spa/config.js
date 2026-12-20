/* Konfigurasi Salon dan Spa Booking (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: salon-spa.data.js. */
var appInfo = {
  "nama": "Salon dan Spa Booking",
  "organisasi": "Salon Contoh",
  "deskripsi": "Reservasi perawatan dengan terapis, durasi, dan biaya, lengkap dengan rekap.",
  "prefix": "salonspa",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 40, Bandung",
      "Telp 022-0000-1129 | salonspa@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Salon Contoh",
    "email": "salonspa@example.com",
    "telepon": "0812-0000-1129",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_terapis": {"tb":"terapis","judul":"Terapis","sub":"Data master terapis","cols":["kode","nama","kapasitas","tarif","status","#n_reservasi_terapis"]},
  "m_pelanggan": {"tb":"pelanggan","judul":"Pelanggan","sub":"Data master pelanggan","cols":["kode","nama","telepon","status","#n_reservasi_pelanggan"]},
  "m_reservasi": {"tb":"reservasi","judul":"Reservasi","sub":"Catatan reservasi","cols":["nomor","tgl","pelanggan_id","terapis_id","#biaya","status"],"alur":["Dipesan","Checkin","Selesai","Batal"]}
};

var appHitung = {
  "biaya": {"tb":"reservasi","t":"Biaya","kali":["jam","tarif"]},
  "n_reservasi_terapis": {"tb":"terapis","t":"Reservasi","fmt":"angka","n":"reservasi"},
  "n_reservasi_pelanggan": {"tb":"pelanggan","t":"Reservasi","fmt":"angka","n":"reservasi"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Reservasi","tb":"reservasi","meta":["nama","pelanggan_id","terapis_id"],"catatan":["Dokumen ini dicetak dari aplikasi Salon dan Spa Booking."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Reservasi per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"reservasi","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Total","#biaya"]],"chip":"status"},
  "rekap": {"judul":"Rekap Reservasi per Pelanggan","sub":"Jumlah per pelanggan","tb":"reservasi","per":"pelanggan_id","pJudul":"Pelanggan","kolom":[["Jumlah"],["Total","#biaya"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Reservasi",
  "tunggu": "Dipesan",
  "tungguTeks": "belum check-in",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = salon-spa). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "salon-spa/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"salon-spa/1/scene",
      "art": "calendar",
      "judul": "Salon dan Spa Booking",
      "teks": "Reservasi perawatan dengan terapis, durasi, dan biaya, lengkap dengan rekap.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Reservasi",
          "m_reservasi-m_reservasi"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"salon-spa/2/scene",
      "art": "struk",
      "pill": "Reservasi",
      "judul": "Dari dipesan sampai batal",
      "teks": "Catat reservasi sekali, pantau di dashboard. Saat ini {tunggu} reservasi berstatus dipesan.",
      "tombol": [
        [
          "Reservasi",
          "m_reservasi-m_reservasi"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"salon-spa/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{terapis} data terapis dan {reservasi} reservasi tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Terapis",
          "m_terapis-m_terapis"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Terapis",
      "icon": "database",
      "tb": "terapis"
    },
    {
      "nama": "Jumlah Pelanggan",
      "icon": "person",
      "tb": "pelanggan"
    },
    {
      "nama": "Jumlah Reservasi",
      "icon": "struk",
      "tb": "reservasi"
    },
    {
      "nama": "Total Reservasi",
      "icon": "koin",
      "tb": "reservasi",
      "jumlah": "#biaya"
    }
  ],
  "kpi2": [
    {
      "nama": "Reservasi Dipesan",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Reservasi Checkin",
      "icon": "process",
      "tb": "reservasi",
      "saring": {
        "status": "Checkin"
      }
    },
    {
      "nama": "Reservasi Selesai",
      "icon": "check",
      "tb": "reservasi",
      "saring": {
        "status": "Selesai"
      }
    },
    {
      "nama": "Reservasi Batal",
      "icon": "check",
      "tb": "reservasi",
      "saring": {
        "status": "Batal"
      }
    }
  ],
  "bar": {
    "judul": "Reservasi per Terapis",
    "tb": "terapis",
    "per": "nama",
    "jumlah": "#n_reservasi_terapis",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "reservasi",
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
        "Terapis",
        "Data acuan aplikasi."
      ],
      [
        "Reservasi",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_terapis-m_terapis":"m_terapis/m_terapis/1","m_pelanggan-m_pelanggan":"m_pelanggan/m_pelanggan/1","m_reservasi-m_reservasi":"m_reservasi/m_reservasi/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master terapis","ikon":"","nama":"Terapis","singkat":"Terapis","url":"m_terapis-m_terapis"},
    {"id":5,"parent_id":3,"deskripsi":"Data master pelanggan","ikon":"","nama":"Pelanggan","singkat":"Pelanggan","url":"m_pelanggan-m_pelanggan"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"calendar","slot":4,"nama":"Booking","singkat":"Booking","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan reservasi","ikon":"","nama":"Reservasi","singkat":"Reservasi","url":"m_reservasi-m_reservasi"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Reservasi per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per pelanggan","ikon":"","nama":"Rekap Reservasi per Pelanggan","singkat":"Reservasi per ","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
