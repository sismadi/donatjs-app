/* Konfigurasi Real Estate dan Listing Properti (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: real-estate.data.js. */
var appInfo = {
  "nama": "Real Estate dan Listing Properti",
  "organisasi": "Agen Contoh",
  "deskripsi": "Listing properti, agen, dan inkuiri calon pembeli sampai deal. SEO/SSR belum ada.",
  "prefix": "realestate",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 36, Bandung",
      "Telp 022-0000-1125 | realestate@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Agen Contoh",
    "email": "realestate@example.com",
    "telepon": "0812-0000-1125",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_agen": {"tb":"agen","judul":"Agen","sub":"Data master agen","cols":["kode","nama","telepon","status","#n_inkuiri_agen"]},
  "m_properti": {"tb":"properti","judul":"Properti","sub":"Data master properti","cols":["kode","nama","tipe","harga","status","#n_inkuiri_properti"]},
  "m_inkuiri": {"tb":"inkuiri","judul":"Inkuiri","sub":"Catatan inkuiri","cols":["nomor","tgl","nama","properti_id","agen_id","status"],"alur":["Baru","Survei","Deal"]}
};

var appHitung = {
  "n_inkuiri_agen": {"tb":"agen","t":"Inkuiri","fmt":"angka","n":"inkuiri"},
  "n_inkuiri_properti": {"tb":"properti","t":"Inkuiri","fmt":"angka","n":"inkuiri"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Inkuiri","tb":"inkuiri","meta":["nama","properti_id","agen_id"],"catatan":["Dokumen ini dicetak dari aplikasi Real Estate dan Listing Properti."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Inkuiri per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"inkuiri","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"]],"chip":"status"},
  "rekap": {"judul":"Rekap Inkuiri per Properti","sub":"Jumlah per properti","tb":"inkuiri","per":"properti_id","pJudul":"Properti","kolom":[["Jumlah"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Inkuiri",
  "tunggu": "Baru",
  "tungguTeks": "belum disurvei",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = real-estate). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "real-estate/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"real-estate/1/scene",
      "art": "house",
      "judul": "Real Estate dan Listing Properti",
      "teks": "Listing properti, agen, dan inkuiri calon pembeli sampai deal. SEO/SSR belum ada.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Inkuiri",
          "m_inkuiri-m_inkuiri"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"real-estate/2/scene",
      "art": "struk",
      "pill": "Inkuiri",
      "judul": "Dari baru sampai deal",
      "teks": "Catat inkuiri sekali, pantau di dashboard. Saat ini {tunggu} inkuiri berstatus baru.",
      "tombol": [
        [
          "Inkuiri",
          "m_inkuiri-m_inkuiri"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"real-estate/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{agen} data agen dan {inkuiri} inkuiri tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Agen",
          "m_agen-m_agen"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Agen",
      "icon": "database",
      "tb": "agen"
    },
    {
      "nama": "Jumlah Properti",
      "icon": "person",
      "tb": "properti"
    },
    {
      "nama": "Jumlah Inkuiri",
      "icon": "struk",
      "tb": "inkuiri"
    }
  ],
  "kpi2": [
    {
      "nama": "Inkuiri Baru",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Inkuiri Survei",
      "icon": "process",
      "tb": "inkuiri",
      "saring": {
        "status": "Survei"
      }
    },
    {
      "nama": "Inkuiri Deal",
      "icon": "check",
      "tb": "inkuiri",
      "saring": {
        "status": "Deal"
      }
    }
  ],
  "bar": {
    "judul": "Inkuiri per Agen",
    "tb": "agen",
    "per": "nama",
    "jumlah": "#n_inkuiri_agen",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "inkuiri",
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
        "Agen",
        "Data acuan aplikasi."
      ],
      [
        "Inkuiri",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_agen-m_agen":"m_agen/m_agen/1","m_properti-m_properti":"m_properti/m_properti/1","m_inkuiri-m_inkuiri":"m_inkuiri/m_inkuiri/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master agen","ikon":"","nama":"Agen","singkat":"Agen","url":"m_agen-m_agen"},
    {"id":5,"parent_id":3,"deskripsi":"Data master properti","ikon":"","nama":"Properti","singkat":"Properti","url":"m_properti-m_properti"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"house","slot":4,"nama":"Real","singkat":"Real","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan inkuiri","ikon":"","nama":"Inkuiri","singkat":"Inkuiri","url":"m_inkuiri-m_inkuiri"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Inkuiri per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per properti","ikon":"","nama":"Rekap Inkuiri per Properti","singkat":"Inkuiri per Pr","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
