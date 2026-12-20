/* Konfigurasi Wedding dan Event Planner (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: wedding-planner.data.js. */
var appInfo = {
  "nama": "Wedding dan Event Planner",
  "organisasi": "Planner Contoh",
  "deskripsi": "Rencanakan acara, pilih vendor, dan hitung total biaya rencana.",
  "prefix": "weddingplanner",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 70, Bandung",
      "Telp 022-0000-1069 | weddingplanner@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Planner Contoh",
    "email": "weddingplanner@example.com",
    "telepon": "0812-0000-1069",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_vendor": {"tb":"vendor","judul":"Vendor","sub":"Data master vendor","cols":["kode","nama","jenis","telepon","status","#n_rencana_vendor"]},
  "m_acara": {"tb":"acara","judul":"Acara","sub":"Catatan acara","cols":["nomor","tgl","nama","klien","lokasi","#total_acara","status"],"alur":["Perencanaan","Persiapan","Selesai"],"anak":[{"tb":"rencana","cols":["vendor_id","jumlah","harga","#jml_rencana"]}]}
};

var appHitung = {
  "jml_rencana": {"tb":"rencana","t":"Subtotal","kali":["jumlah","harga"]},
  "total_acara": {"tb":"acara","t":"Total","jumlah":{"tb":"rencana","kol":"#jml_rencana"}},
  "n_rencana_vendor": {"tb":"vendor","t":"Rencana vendor","fmt":"angka","n":"rencana"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Acara","tb":"acara","meta":["nama","klien","lokasi"],"catatan":["Dokumen ini dicetak dari aplikasi Wedding dan Event Planner."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"rencana","cols":["vendor_id","jumlah","harga","#jml_rencana"]},"ringkas":["#total_acara"],"terbilang":"#total_acara","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Acara per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"acara","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Total","#total_acara"]],"chip":"status"},
  "rekap": {"judul":"Rekap Acara per Status","sub":"Jumlah per status","tb":"acara","per":"status","pJudul":"Status","kolom":[["Jumlah"],["Total","#total_acara"]]}
};

var appBeranda = {
  "istilah": "Acara",
  "tunggu": "Perencanaan",
  "tungguTeks": "masih perencanaan",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = wedding-planner). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "wedding-planner/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"wedding-planner/1/scene",
      "art": "calendar",
      "judul": "Wedding dan Event Planner",
      "teks": "Rencanakan acara, pilih vendor, dan hitung total biaya rencana.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Acara",
          "m_acara-m_acara"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"wedding-planner/2/scene",
      "art": "struk",
      "pill": "Acara",
      "judul": "Dari perencanaan sampai selesai",
      "teks": "Catat acara sekali, pantau di dashboard. Saat ini {tunggu} acara berstatus perencanaan.",
      "tombol": [
        [
          "Acara",
          "m_acara-m_acara"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"wedding-planner/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{vendor} data vendor dan {acara} acara tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Vendor",
          "m_vendor-m_vendor"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Vendor",
      "icon": "database",
      "tb": "vendor"
    },
    {
      "nama": "Jumlah Acara",
      "icon": "struk",
      "tb": "acara"
    },
    {
      "nama": "Total Acara",
      "icon": "koin",
      "tb": "acara",
      "jumlah": "#total_acara"
    }
  ],
  "kpi2": [
    {
      "nama": "Acara Perencanaan",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Acara Persiapan",
      "icon": "process",
      "tb": "acara",
      "saring": {
        "status": "Persiapan"
      }
    },
    {
      "nama": "Acara Selesai",
      "icon": "check",
      "tb": "acara",
      "saring": {
        "status": "Selesai"
      }
    }
  ],
  "bar": {
    "judul": "Rencana vendor per Vendor",
    "tb": "vendor",
    "per": "nama",
    "jumlah": "#n_rencana_vendor",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "acara",
    "tgl": "tgl",
    "kolom": [
      "nomor",
      "tgl",
      "nama",
      "#total_acara"
    ]
  },
  "alur": {
    "judul": "Satu alur dari data ke laporan",
    "teks": "Setiap catatan dibuat sekali, lalu dipakai oleh cetak, laporan, dan dashboard.",
    "langkah": [
      [
        "Vendor",
        "Data acuan aplikasi."
      ],
      [
        "Acara",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_vendor-m_vendor":"m_vendor/m_vendor/1","m_acara-m_acara":"m_acara/m_acara/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/1"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master vendor","ikon":"","nama":"Vendor","singkat":"Vendor","url":"m_vendor-m_vendor"},
    {"id":5,"parent_id":0,"deskripsi":"","ikon":"calendar","slot":4,"nama":"Acara","singkat":"Acara","url":""},
    {"id":6,"parent_id":5,"deskripsi":"Catatan acara","ikon":"","nama":"Acara","singkat":"Acara","url":"m_acara-m_acara"},
    {"id":7,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":8,"parent_id":7,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Acara per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":9,"parent_id":7,"deskripsi":"Jumlah per status","ikon":"","nama":"Rekap Acara per Status","singkat":"Acara per Stat","url":"lap-rekap"},
    {"id":10,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
