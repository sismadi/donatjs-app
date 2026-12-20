/* Konfigurasi Research Data Management (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: research-data.data.js. */
var appInfo = {
  "nama": "Research Data Management",
  "organisasi": "Lab Contoh",
  "deskripsi": "Proyek riset, peneliti, dan dataset beralur draf, review, terbit.",
  "prefix": "researchdata",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 24, Bandung",
      "Telp 022-0000-1113 | researchdata@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Lab Contoh",
    "email": "researchdata@example.com",
    "telepon": "0812-0000-1113",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_proyek": {"tb":"proyek","judul":"Proyek","sub":"Data master proyek","cols":["kode","nama","status"]},
  "m_peneliti": {"tb":"peneliti","judul":"Peneliti","sub":"Data master peneliti","cols":["kode","nama","proyek_id","telepon","alamat","#n_dataset_peneliti"]},
  "m_dataset": {"tb":"dataset","judul":"Dataset","sub":"Catatan dataset","cols":["nomor","tgl","nama","peneliti_id","jenis","status"],"alur":["Draf","Review","Terbit"]}
};

var appHitung = {
  "n_dataset_peneliti": {"tb":"peneliti","t":"Dataset","fmt":"angka","n":"dataset"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Dataset","tb":"dataset","meta":["nama","peneliti_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Research Data Management."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Dataset per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"dataset","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Ukuran","ukuran"]],"chip":"status"},
  "rekap": {"judul":"Rekap Dataset per Peneliti","sub":"Jumlah per peneliti","tb":"dataset","per":"peneliti_id","pJudul":"Peneliti","kolom":[["Jumlah"],["Ukuran","ukuran"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Dataset",
  "tunggu": "Draf",
  "tungguTeks": "belum terbit",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = research-data). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "research-data/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"research-data/1/scene",
      "art": "database",
      "judul": "Research Data Management",
      "teks": "Proyek riset, peneliti, dan dataset beralur draf, review, terbit.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Dataset",
          "m_dataset-m_dataset"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"research-data/2/scene",
      "art": "struk",
      "pill": "Dataset",
      "judul": "Dari draf sampai terbit",
      "teks": "Catat dataset sekali, pantau di dashboard. Saat ini {tunggu} dataset berstatus draf.",
      "tombol": [
        [
          "Dataset",
          "m_dataset-m_dataset"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"research-data/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{proyek} data proyek dan {dataset} dataset tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Proyek",
          "m_proyek-m_proyek"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Proyek",
      "icon": "database",
      "tb": "proyek"
    },
    {
      "nama": "Jumlah Peneliti",
      "icon": "person",
      "tb": "peneliti"
    },
    {
      "nama": "Jumlah Dataset",
      "icon": "struk",
      "tb": "dataset"
    },
    {
      "nama": "Total Ukuran",
      "icon": "koin",
      "tb": "dataset",
      "jumlah": "ukuran"
    }
  ],
  "kpi2": [
    {
      "nama": "Dataset Draf",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Dataset Review",
      "icon": "process",
      "tb": "dataset",
      "saring": {
        "status": "Review"
      }
    },
    {
      "nama": "Dataset Terbit",
      "icon": "check",
      "tb": "dataset",
      "saring": {
        "status": "Terbit"
      }
    }
  ],
  "bar": {
    "judul": "Dataset per Peneliti",
    "tb": "peneliti",
    "per": "nama",
    "jumlah": "#n_dataset_peneliti",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "dataset",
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
        "Proyek",
        "Data acuan aplikasi."
      ],
      [
        "Dataset",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_proyek-m_proyek":"m_proyek/m_proyek/1","m_peneliti-m_peneliti":"m_peneliti/m_peneliti/1","m_dataset-m_dataset":"m_dataset/m_dataset/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master proyek","ikon":"","nama":"Proyek","singkat":"Proyek","url":"m_proyek-m_proyek"},
    {"id":5,"parent_id":3,"deskripsi":"Data master peneliti","ikon":"","nama":"Peneliti","singkat":"Peneliti","url":"m_peneliti-m_peneliti"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"database","slot":4,"nama":"Dataset","singkat":"Dataset","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan dataset","ikon":"","nama":"Dataset","singkat":"Dataset","url":"m_dataset-m_dataset"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Dataset per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per peneliti","ikon":"","nama":"Rekap Dataset per Peneliti","singkat":"Dataset per Pe","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
