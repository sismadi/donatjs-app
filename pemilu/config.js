/* Konfigurasi Manajemen Pemilu (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: pemilu.data.js. */
var appInfo = {
  "nama": "Manajemen Pemilu",
  "organisasi": "Panitia Contoh",
  "deskripsi": "Daerah pemilihan, calon, dan rekap suara per tingkat. Aturan regulasi pemilu belum dimodelkan.",
  "prefix": "pemilu",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 49, Bandung",
      "Telp 022-0000-1048 | pemilu@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Panitia Contoh",
    "email": "pemilu@example.com",
    "telepon": "0812-0000-1048",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_dapil": {"tb":"dapil","judul":"Dapil","sub":"Data master dapil","cols":["kode","nama","status"]},
  "m_calon": {"tb":"calon","judul":"Calon","sub":"Data master calon","cols":["kode","nama","dapil_id","telepon","alamat","#n_rekap_calon"]},
  "m_rekap": {"tb":"rekap","judul":"Rekap","sub":"Catatan rekap","cols":["nomor","tgl","nama","calon_id","jenis","status"],"alur":["Dicatat","Disahkan"]}
};

var appHitung = {
  "n_rekap_calon": {"tb":"calon","t":"Rekap","fmt":"angka","n":"rekap"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Rekap","tb":"rekap","meta":["nama","calon_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Manajemen Pemilu."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Rekap per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"rekap","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Suara","suara"]],"chip":"status"},
  "rekap": {"judul":"Rekap Rekap per Calon","sub":"Jumlah per calon","tb":"rekap","per":"calon_id","pJudul":"Calon","kolom":[["Jumlah"],["Suara","suara"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Rekap",
  "tunggu": "Dicatat",
  "tungguTeks": "belum disahkan",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = pemilu). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "pemilu/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"pemilu/1/scene",
      "art": "check",
      "judul": "Manajemen Pemilu",
      "teks": "Daerah pemilihan, calon, dan rekap suara per tingkat. Aturan regulasi pemilu belum dimodelkan.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Rekap",
          "m_rekap-m_rekap"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"pemilu/2/scene",
      "art": "struk",
      "pill": "Rekap",
      "judul": "Dari dicatat sampai disahkan",
      "teks": "Catat rekap sekali, pantau di dashboard. Saat ini {tunggu} rekap berstatus dicatat.",
      "tombol": [
        [
          "Rekap",
          "m_rekap-m_rekap"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"pemilu/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{dapil} data dapil dan {rekap} rekap tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Dapil",
          "m_dapil-m_dapil"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Dapil",
      "icon": "database",
      "tb": "dapil"
    },
    {
      "nama": "Jumlah Calon",
      "icon": "person",
      "tb": "calon"
    },
    {
      "nama": "Jumlah Rekap",
      "icon": "struk",
      "tb": "rekap"
    },
    {
      "nama": "Total Suara",
      "icon": "koin",
      "tb": "rekap",
      "jumlah": "suara"
    }
  ],
  "kpi2": [
    {
      "nama": "Rekap Dicatat",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Rekap Disahkan",
      "icon": "process",
      "tb": "rekap",
      "saring": {
        "status": "Disahkan"
      }
    }
  ],
  "bar": {
    "judul": "Rekap per Calon",
    "tb": "calon",
    "per": "nama",
    "jumlah": "#n_rekap_calon",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "rekap",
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
        "Dapil",
        "Data acuan aplikasi."
      ],
      [
        "Rekap",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_dapil-m_dapil":"m_dapil/m_dapil/1","m_calon-m_calon":"m_calon/m_calon/1","m_rekap-m_rekap":"m_rekap/m_rekap/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master dapil","ikon":"","nama":"Dapil","singkat":"Dapil","url":"m_dapil-m_dapil"},
    {"id":5,"parent_id":3,"deskripsi":"Data master calon","ikon":"","nama":"Calon","singkat":"Calon","url":"m_calon-m_calon"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"check","slot":4,"nama":"Rekap","singkat":"Rekap","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan rekap","ikon":"","nama":"Rekap","singkat":"Rekap","url":"m_rekap-m_rekap"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Rekap per Bulan","singkat":"per Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per calon","ikon":"","nama":"Rekap Rekap per Calon","singkat":"Rekap per Calo","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
