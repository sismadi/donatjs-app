/* Konfigurasi Penitipan Anak (Daycare) (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: daycare.data.js. */
var appInfo = {
  "nama": "Penitipan Anak (Daycare)",
  "organisasi": "Daycare Contoh",
  "deskripsi": "Anak per kelas, catatan penitipan dan penjemputan, serta biaya. Data contoh fiktif.",
  "prefix": "daycare",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 26, Bandung",
      "Telp 022-0000-1115 | daycare@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Daycare Contoh",
    "email": "daycare@example.com",
    "telepon": "0812-0000-1115",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_kelas": {"tb":"kelas","judul":"Kelas","sub":"Data master kelas","cols":["kode","nama","status"]},
  "m_anak": {"tb":"anak","judul":"Anak","sub":"Data master anak","cols":["kode","nama","kelas_id","telepon","alamat","#n_kehadiran_anak"]},
  "m_kehadiran": {"tb":"kehadiran","judul":"Kehadiran","sub":"Catatan kehadiran","cols":["nomor","tgl","nama","anak_id","jenis","status"],"alur":["Dicatat","Dibayar"]}
};

var appHitung = {
  "n_kehadiran_anak": {"tb":"anak","t":"Kehadiran","fmt":"angka","n":"kehadiran"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Kehadiran","tb":"kehadiran","meta":["nama","anak_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Penitipan Anak (Daycare)."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Kehadiran per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"kehadiran","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Biaya","biaya"]],"chip":"status"},
  "rekap": {"judul":"Rekap Kehadiran per Anak","sub":"Jumlah per anak","tb":"kehadiran","per":"anak_id","pJudul":"Anak","kolom":[["Jumlah"],["Biaya","biaya"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Kehadiran",
  "tunggu": "Dicatat",
  "tungguTeks": "belum dibayar",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = daycare). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "daycare/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"daycare/1/scene",
      "art": "person",
      "judul": "Penitipan Anak (Daycare)",
      "teks": "Anak per kelas, catatan penitipan dan penjemputan, serta biaya. Data contoh fiktif.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Kehadiran",
          "m_kehadiran-m_kehadiran"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"daycare/2/scene",
      "art": "struk",
      "pill": "Kehadiran",
      "judul": "Dari dicatat sampai dibayar",
      "teks": "Catat kehadiran sekali, pantau di dashboard. Saat ini {tunggu} kehadiran berstatus dicatat.",
      "tombol": [
        [
          "Kehadiran",
          "m_kehadiran-m_kehadiran"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"daycare/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{kelas} data kelas dan {kehadiran} kehadiran tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Kelas",
          "m_kelas-m_kelas"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Kelas",
      "icon": "database",
      "tb": "kelas"
    },
    {
      "nama": "Jumlah Anak",
      "icon": "person",
      "tb": "anak"
    },
    {
      "nama": "Jumlah Kehadiran",
      "icon": "struk",
      "tb": "kehadiran"
    },
    {
      "nama": "Total Biaya",
      "icon": "koin",
      "tb": "kehadiran",
      "jumlah": "biaya"
    }
  ],
  "kpi2": [
    {
      "nama": "Kehadiran Dicatat",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Kehadiran Dibayar",
      "icon": "process",
      "tb": "kehadiran",
      "saring": {
        "status": "Dibayar"
      }
    }
  ],
  "bar": {
    "judul": "Kehadiran per Anak",
    "tb": "anak",
    "per": "nama",
    "jumlah": "#n_kehadiran_anak",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "kehadiran",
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
        "Kelas",
        "Data acuan aplikasi."
      ],
      [
        "Kehadiran",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_kelas-m_kelas":"m_kelas/m_kelas/1","m_anak-m_anak":"m_anak/m_anak/1","m_kehadiran-m_kehadiran":"m_kehadiran/m_kehadiran/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master kelas","ikon":"","nama":"Kelas","singkat":"Kelas","url":"m_kelas-m_kelas"},
    {"id":5,"parent_id":3,"deskripsi":"Data master anak","ikon":"","nama":"Anak","singkat":"Anak","url":"m_anak-m_anak"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"person","slot":4,"nama":"Kehadiran","singkat":"Kehadiran","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan kehadiran","ikon":"","nama":"Kehadiran","singkat":"Kehadiran","url":"m_kehadiran-m_kehadiran"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Kehadiran per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per anak","ikon":"","nama":"Rekap Kehadiran per Anak","singkat":"Kehadiran per ","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
