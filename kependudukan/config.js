/* Konfigurasi Kependudukan (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: kependudukan.data.js. */
var appInfo = {
  "nama": "Kependudukan",
  "organisasi": "Pemerintah Desa Contoh",
  "deskripsi": "Penduduk per wilayah dan peristiwa kependudukan. Data pribadi sensitif: kebijakan enkripsi dan akses perlu diputuskan sebelum data nyata. Data contoh fiktif.",
  "prefix": "kependudukan",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 45, Bandung",
      "Telp 022-0000-1044 | kependudukan@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Pemerintah Desa Contoh",
    "email": "kependudukan@example.com",
    "telepon": "0812-0000-1044",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_wilayah": {"tb":"wilayah","judul":"Wilayah","sub":"Data master wilayah","cols":["kode","nama","status"]},
  "m_penduduk": {"tb":"penduduk","judul":"Penduduk","sub":"Data master penduduk","cols":["kode","nama","wilayah_id","telepon","alamat","#n_peristiwa_penduduk"]},
  "m_peristiwa": {"tb":"peristiwa","judul":"Peristiwa","sub":"Catatan peristiwa","cols":["nomor","tgl","nama","penduduk_id","jenis","status"],"alur":["Diajukan","Diverifikasi"]}
};

var appHitung = {
  "n_peristiwa_penduduk": {"tb":"penduduk","t":"Peristiwa","fmt":"angka","n":"peristiwa"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Peristiwa","tb":"peristiwa","meta":["nama","penduduk_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Kependudukan."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Peristiwa per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"peristiwa","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Jumlah","jumlah"]],"chip":"status"},
  "rekap": {"judul":"Rekap Peristiwa per Penduduk","sub":"Jumlah per penduduk","tb":"peristiwa","per":"penduduk_id","pJudul":"Penduduk","kolom":[["Jumlah"],["Jumlah","jumlah"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Peristiwa",
  "tunggu": "Diajukan",
  "tungguTeks": "belum diverifikasi",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = kependudukan). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "kependudukan/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"kependudukan/1/scene",
      "art": "person",
      "judul": "Kependudukan",
      "teks": "Penduduk per wilayah dan peristiwa kependudukan. Data pribadi sensitif: kebijakan enkripsi dan akses perlu diputuskan sebelum data nyata. Data contoh fiktif.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Peristiwa",
          "m_peristiwa-m_peristiwa"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"kependudukan/2/scene",
      "art": "struk",
      "pill": "Peristiwa",
      "judul": "Dari diajukan sampai diverifikasi",
      "teks": "Catat peristiwa sekali, pantau di dashboard. Saat ini {tunggu} peristiwa berstatus diajukan.",
      "tombol": [
        [
          "Peristiwa",
          "m_peristiwa-m_peristiwa"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"kependudukan/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{wilayah} data wilayah dan {peristiwa} peristiwa tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Wilayah",
          "m_wilayah-m_wilayah"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Wilayah",
      "icon": "database",
      "tb": "wilayah"
    },
    {
      "nama": "Jumlah Penduduk",
      "icon": "person",
      "tb": "penduduk"
    },
    {
      "nama": "Jumlah Peristiwa",
      "icon": "struk",
      "tb": "peristiwa"
    },
    {
      "nama": "Total Jumlah",
      "icon": "koin",
      "tb": "peristiwa",
      "jumlah": "jumlah"
    }
  ],
  "kpi2": [
    {
      "nama": "Peristiwa Diajukan",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Peristiwa Diverifikasi",
      "icon": "process",
      "tb": "peristiwa",
      "saring": {
        "status": "Diverifikasi"
      }
    }
  ],
  "bar": {
    "judul": "Peristiwa per Penduduk",
    "tb": "penduduk",
    "per": "nama",
    "jumlah": "#n_peristiwa_penduduk",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "peristiwa",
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
        "Wilayah",
        "Data acuan aplikasi."
      ],
      [
        "Peristiwa",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_wilayah-m_wilayah":"m_wilayah/m_wilayah/1","m_penduduk-m_penduduk":"m_penduduk/m_penduduk/1","m_peristiwa-m_peristiwa":"m_peristiwa/m_peristiwa/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master wilayah","ikon":"","nama":"Wilayah","singkat":"Wilayah","url":"m_wilayah-m_wilayah"},
    {"id":5,"parent_id":3,"deskripsi":"Data master penduduk","ikon":"","nama":"Penduduk","singkat":"Penduduk","url":"m_penduduk-m_penduduk"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"person","slot":4,"nama":"Peristiwa","singkat":"Peristiwa","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan peristiwa","ikon":"","nama":"Peristiwa","singkat":"Peristiwa","url":"m_peristiwa-m_peristiwa"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Peristiwa per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per penduduk","ikon":"","nama":"Rekap Peristiwa per Penduduk","singkat":"Peristiwa per ","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
