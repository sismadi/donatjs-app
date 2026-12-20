/* Konfigurasi Booking Lapangan Olahraga (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: booking-lapangan.data.js. */
var appInfo = {
  "nama": "Booking Lapangan Olahraga",
  "organisasi": "Gelanggang Contoh",
  "deskripsi": "Pesan lapangan per jam, check-in, hitung biaya, dan rekap pemakaian.",
  "prefix": "bookinglapangan",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 57, Bandung",
      "Telp 022-0000-1056 | bookinglapangan@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Gelanggang Contoh",
    "email": "bookinglapangan@example.com",
    "telepon": "0812-0000-1056",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_lapangan": {"tb":"lapangan","judul":"Lapangan","sub":"Data master lapangan","cols":["kode","nama","kapasitas","tarif","status","#n_booking_lapangan"]},
  "m_pemesan": {"tb":"pemesan","judul":"Pemesan","sub":"Data master pemesan","cols":["kode","nama","telepon","status","#n_booking_pemesan"]},
  "m_booking": {"tb":"booking","judul":"Booking","sub":"Catatan booking","cols":["nomor","tgl","pemesan_id","lapangan_id","#biaya","status"],"alur":["Dipesan","Checkin","Selesai","Batal"]}
};

var appHitung = {
  "biaya": {"tb":"booking","t":"Biaya","kali":["jam","tarif"]},
  "n_booking_lapangan": {"tb":"lapangan","t":"Booking","fmt":"angka","n":"booking"},
  "n_booking_pemesan": {"tb":"pemesan","t":"Booking","fmt":"angka","n":"booking"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Booking","tb":"booking","meta":["nama","pemesan_id","lapangan_id"],"catatan":["Dokumen ini dicetak dari aplikasi Booking Lapangan Olahraga."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Booking per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"booking","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Total","#biaya"]],"chip":"status"},
  "rekap": {"judul":"Rekap Booking per Pemesan","sub":"Jumlah per pemesan","tb":"booking","per":"pemesan_id","pJudul":"Pemesan","kolom":[["Jumlah"],["Total","#biaya"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Booking",
  "tunggu": "Dipesan",
  "tungguTeks": "belum check-in",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = booking-lapangan). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "booking-lapangan/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"booking-lapangan/1/scene",
      "art": "calendar",
      "judul": "Booking Lapangan Olahraga",
      "teks": "Pesan lapangan per jam, check-in, hitung biaya, dan rekap pemakaian.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Booking",
          "m_booking-m_booking"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"booking-lapangan/2/scene",
      "art": "struk",
      "pill": "Booking",
      "judul": "Dari dipesan sampai batal",
      "teks": "Catat booking sekali, pantau di dashboard. Saat ini {tunggu} booking berstatus dipesan.",
      "tombol": [
        [
          "Booking",
          "m_booking-m_booking"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"booking-lapangan/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{lapangan} data lapangan dan {booking} booking tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Lapangan",
          "m_lapangan-m_lapangan"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Lapangan",
      "icon": "database",
      "tb": "lapangan"
    },
    {
      "nama": "Jumlah Pemesan",
      "icon": "person",
      "tb": "pemesan"
    },
    {
      "nama": "Jumlah Booking",
      "icon": "struk",
      "tb": "booking"
    },
    {
      "nama": "Total Booking",
      "icon": "koin",
      "tb": "booking",
      "jumlah": "#biaya"
    }
  ],
  "kpi2": [
    {
      "nama": "Booking Dipesan",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Booking Checkin",
      "icon": "process",
      "tb": "booking",
      "saring": {
        "status": "Checkin"
      }
    },
    {
      "nama": "Booking Selesai",
      "icon": "check",
      "tb": "booking",
      "saring": {
        "status": "Selesai"
      }
    },
    {
      "nama": "Booking Batal",
      "icon": "check",
      "tb": "booking",
      "saring": {
        "status": "Batal"
      }
    }
  ],
  "bar": {
    "judul": "Booking per Lapangan",
    "tb": "lapangan",
    "per": "nama",
    "jumlah": "#n_booking_lapangan",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "booking",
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
        "Lapangan",
        "Data acuan aplikasi."
      ],
      [
        "Booking",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_lapangan-m_lapangan":"m_lapangan/m_lapangan/1","m_pemesan-m_pemesan":"m_pemesan/m_pemesan/1","m_booking-m_booking":"m_booking/m_booking/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master lapangan","ikon":"","nama":"Lapangan","singkat":"Lapangan","url":"m_lapangan-m_lapangan"},
    {"id":5,"parent_id":3,"deskripsi":"Data master pemesan","ikon":"","nama":"Pemesan","singkat":"Pemesan","url":"m_pemesan-m_pemesan"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"calendar","slot":4,"nama":"Booking","singkat":"Booking","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan booking","ikon":"","nama":"Booking","singkat":"Booking","url":"m_booking-m_booking"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Booking per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per pemesan","ikon":"","nama":"Rekap Booking per Pemesan","singkat":"Booking per Pe","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
