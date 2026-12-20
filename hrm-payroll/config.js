/* Konfigurasi HRM dan Payroll (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: hrm-payroll.data.js. */
var appInfo = {
  "nama": "HRM dan Payroll",
  "organisasi": "Perusahaan Contoh",
  "deskripsi": "Pegawai per unit, penggajian, dan presensi. Aturan PPh21 dan BPJS belum dihitung.",
  "prefix": "hrmpayroll",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 7, Bandung",
      "Telp 022-0000-1006 | hrmpayroll@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Perusahaan Contoh",
    "email": "hrmpayroll@example.com",
    "telepon": "0812-0000-1006",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_unit": {"tb":"unit","judul":"Unit","sub":"Data master unit","cols":["kode","nama","status"]},
  "m_pegawai": {"tb":"pegawai","judul":"Pegawai","sub":"Data master pegawai","cols":["kode","nama","unit_id","telepon","alamat","#n_gaji_pegawai"]},
  "m_gaji": {"tb":"gaji","judul":"Gaji","sub":"Catatan gaji","cols":["nomor","tgl","nama","pegawai_id","jenis","status"],"alur":["Draft","Dibayar"]},
  "m_presensi": {"tb":"presensi","judul":"Presensi","sub":"Catatan presensi","cols":["nomor","tgl","nama","pegawai_id","jenis","status"],"alur":["Dicatat","Valid"]}
};

var appHitung = {
  "n_gaji_pegawai": {"tb":"pegawai","t":"Gaji","fmt":"angka","n":"gaji"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Gaji","tb":"gaji","meta":["nama","pegawai_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi HRM dan Payroll."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]},
  "bukti_presensi": {"judul":"Bukti Presensi","tb":"presensi","meta":["nama","pegawai_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi HRM dan Payroll."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Gaji per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"gaji","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Nominal","nominal"]],"chip":"status"},
  "rekap": {"judul":"Rekap Gaji per Pegawai","sub":"Jumlah per pegawai","tb":"gaji","per":"pegawai_id","pJudul":"Pegawai","kolom":[["Jumlah"],["Nominal","nominal"]],"chip":"status"},
  "bulanan_presensi": {"judul":"Presensi per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"presensi","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"]],"chip":"status"},
  "rekap_presensi": {"judul":"Rekap Presensi per Pegawai","sub":"Jumlah per pegawai","tb":"presensi","per":"pegawai_id","pJudul":"Pegawai","kolom":[["Jumlah"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Gaji",
  "tunggu": "Draft",
  "tungguTeks": "belum dibayar",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = hrm-payroll). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "hrm-payroll/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"hrm-payroll/1/scene",
      "art": "person",
      "judul": "HRM dan Payroll",
      "teks": "Pegawai per unit, penggajian, dan presensi. Aturan PPh21 dan BPJS belum dihitung.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Gaji",
          "m_gaji-m_gaji"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"hrm-payroll/2/scene",
      "art": "struk",
      "pill": "Gaji",
      "judul": "Dari draft sampai dibayar",
      "teks": "Catat gaji sekali, pantau di dashboard. Saat ini {tunggu} gaji berstatus draft.",
      "tombol": [
        [
          "Gaji",
          "m_gaji-m_gaji"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"hrm-payroll/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{unit} data unit dan {gaji} gaji tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Unit",
          "m_unit-m_unit"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Unit",
      "icon": "database",
      "tb": "unit"
    },
    {
      "nama": "Jumlah Pegawai",
      "icon": "person",
      "tb": "pegawai"
    },
    {
      "nama": "Jumlah Gaji",
      "icon": "struk",
      "tb": "gaji"
    },
    {
      "nama": "Total Nominal",
      "icon": "koin",
      "tb": "gaji",
      "jumlah": "nominal"
    }
  ],
  "kpi2": [
    {
      "nama": "Gaji Draft",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Gaji Dibayar",
      "icon": "process",
      "tb": "gaji",
      "saring": {
        "status": "Dibayar"
      }
    }
  ],
  "bar": {
    "judul": "Gaji per Pegawai",
    "tb": "pegawai",
    "per": "nama",
    "jumlah": "#n_gaji_pegawai",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "gaji",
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
        "Unit",
        "Data acuan aplikasi."
      ],
      [
        "Gaji",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_unit-m_unit":"m_unit/m_unit/1","m_pegawai-m_pegawai":"m_pegawai/m_pegawai/1","m_gaji-m_gaji":"m_gaji/m_gaji/1","m_presensi-m_presensi":"m_presensi/m_presensi/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua","lap-bulanan_presensi":"lap/bulanan_presensi/semua","lap-rekap_presensi":"lap/rekap_presensi/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master unit","ikon":"","nama":"Unit","singkat":"Unit","url":"m_unit-m_unit"},
    {"id":5,"parent_id":3,"deskripsi":"Data master pegawai","ikon":"","nama":"Pegawai","singkat":"Pegawai","url":"m_pegawai-m_pegawai"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"person","slot":4,"nama":"Penggajian","singkat":"Penggajian","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan gaji","ikon":"","nama":"Gaji","singkat":"Gaji","url":"m_gaji-m_gaji"},
    {"id":8,"parent_id":6,"deskripsi":"Catatan presensi","ikon":"","nama":"Presensi","singkat":"Presensi","url":"m_presensi-m_presensi"},
    {"id":9,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":10,"parent_id":9,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Gaji per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":11,"parent_id":9,"deskripsi":"Jumlah per pegawai","ikon":"","nama":"Rekap Gaji per Pegawai","singkat":"Gaji per Pegaw","url":"lap-rekap"},
    {"id":12,"parent_id":9,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Presensi per Bulan","singkat":"Bulan","url":"lap-bulanan_presensi"},
    {"id":13,"parent_id":9,"deskripsi":"Jumlah per pegawai","ikon":"","nama":"Rekap Presensi per Pegawai","singkat":"Presensi per P","url":"lap-rekap_presensi"},
    {"id":14,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
