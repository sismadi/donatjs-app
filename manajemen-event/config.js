/* Konfigurasi Manajemen Event (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: manajemen-event.data.js. */
var appInfo = {
  "nama": "Manajemen Event",
  "organisasi": "Panitia Contoh",
  "deskripsi": "Acara, peserta, registrasi tiket, dan check-in kehadiran.",
  "prefix": "manajemenevent",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 69, Bandung",
      "Telp 022-0000-1068 | manajemenevent@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Panitia Contoh",
    "email": "manajemenevent@example.com",
    "telepon": "0812-0000-1068",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_acara": {"tb":"acara","judul":"Acara","sub":"Data master acara","cols":["kode","nama","status"]},
  "m_peserta": {"tb":"peserta","judul":"Peserta","sub":"Data master peserta","cols":["kode","nama","acara_id","telepon","alamat","#n_registrasi_peserta"]},
  "m_registrasi": {"tb":"registrasi","judul":"Registrasi","sub":"Catatan registrasi","cols":["nomor","tgl","nama","peserta_id","jenis","status"],"alur":["Terdaftar","Hadir"]}
};

var appHitung = {
  "n_registrasi_peserta": {"tb":"peserta","t":"Registrasi","fmt":"angka","n":"registrasi"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Registrasi","tb":"registrasi","meta":["nama","peserta_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Manajemen Event."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Registrasi per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"registrasi","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Tiket","tiket"]],"chip":"status"},
  "rekap": {"judul":"Rekap Registrasi per Peserta","sub":"Jumlah per peserta","tb":"registrasi","per":"peserta_id","pJudul":"Peserta","kolom":[["Jumlah"],["Tiket","tiket"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Registrasi",
  "tunggu": "Terdaftar",
  "tungguTeks": "belum hadir",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = manajemen-event). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "manajemen-event/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"manajemen-event/1/scene",
      "art": "calendar",
      "judul": "Manajemen Event",
      "teks": "Acara, peserta, registrasi tiket, dan check-in kehadiran.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Registrasi",
          "m_registrasi-m_registrasi"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"manajemen-event/2/scene",
      "art": "struk",
      "pill": "Registrasi",
      "judul": "Dari terdaftar sampai hadir",
      "teks": "Catat registrasi sekali, pantau di dashboard. Saat ini {tunggu} registrasi berstatus terdaftar.",
      "tombol": [
        [
          "Registrasi",
          "m_registrasi-m_registrasi"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"manajemen-event/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{acara} data acara dan {registrasi} registrasi tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Acara",
          "m_acara-m_acara"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Acara",
      "icon": "database",
      "tb": "acara"
    },
    {
      "nama": "Jumlah Peserta",
      "icon": "person",
      "tb": "peserta"
    },
    {
      "nama": "Jumlah Registrasi",
      "icon": "struk",
      "tb": "registrasi"
    },
    {
      "nama": "Total Tiket",
      "icon": "koin",
      "tb": "registrasi",
      "jumlah": "tiket"
    }
  ],
  "kpi2": [
    {
      "nama": "Registrasi Terdaftar",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Registrasi Hadir",
      "icon": "process",
      "tb": "registrasi",
      "saring": {
        "status": "Hadir"
      }
    }
  ],
  "bar": {
    "judul": "Registrasi per Peserta",
    "tb": "peserta",
    "per": "nama",
    "jumlah": "#n_registrasi_peserta",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "registrasi",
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
        "Acara",
        "Data acuan aplikasi."
      ],
      [
        "Registrasi",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_acara-m_acara":"m_acara/m_acara/1","m_peserta-m_peserta":"m_peserta/m_peserta/1","m_registrasi-m_registrasi":"m_registrasi/m_registrasi/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master acara","ikon":"","nama":"Acara","singkat":"Acara","url":"m_acara-m_acara"},
    {"id":5,"parent_id":3,"deskripsi":"Data master peserta","ikon":"","nama":"Peserta","singkat":"Peserta","url":"m_peserta-m_peserta"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"calendar","slot":4,"nama":"Registrasi","singkat":"Registrasi","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan registrasi","ikon":"","nama":"Registrasi","singkat":"Registrasi","url":"m_registrasi-m_registrasi"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Registrasi per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per peserta","ikon":"","nama":"Rekap Registrasi per Peserta","singkat":"Registrasi per","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
