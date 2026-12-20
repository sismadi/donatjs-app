/* Konfigurasi DevOps Dashboard (Pencatat) (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: devops-dashboard.data.js. */
var appInfo = {
  "nama": "DevOps Dashboard (Pencatat)",
  "organisasi": "Tim Platform",
  "deskripsi": "Layanan dan riwayat deploy yang dicatat manual. Integrasi API CI/CD eksternal belum ada.",
  "prefix": "devopsdashboard",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 78, Bandung",
      "Telp 022-0000-1077 | devopsdashboard@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Tim Platform",
    "email": "devopsdashboard@example.com",
    "telepon": "0812-0000-1077",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_layanan": {"tb":"layanan","judul":"Layanan","sub":"Data master layanan","cols":["kode","nama","lingkungan","status","#n_deploy_layanan"]},
  "m_deploy": {"tb":"deploy","judul":"Deploy","sub":"Catatan deploy","cols":["nomor","tgl","nama","layanan_id","versi","status"],"alur":["Antre","Berjalan","Sukses","Gagal"]}
};

var appHitung = {
  "n_deploy_layanan": {"tb":"layanan","t":"Deploy","fmt":"angka","n":"deploy"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Deploy","tb":"deploy","meta":["nama","layanan_id","versi"],"catatan":["Dokumen ini dicetak dari aplikasi DevOps Dashboard (Pencatat)."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Deploy per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"deploy","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"]],"chip":"status"},
  "rekap": {"judul":"Rekap Deploy per Layanan","sub":"Jumlah per layanan","tb":"deploy","per":"layanan_id","pJudul":"Layanan","kolom":[["Jumlah"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Deploy",
  "tunggu": "Antre",
  "tungguTeks": "belum berjalan",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = devops-dashboard). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "devops-dashboard/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"devops-dashboard/1/scene",
      "art": "terminal",
      "judul": "DevOps Dashboard (Pencatat)",
      "teks": "Layanan dan riwayat deploy yang dicatat manual. Integrasi API CI/CD eksternal belum ada.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Deploy",
          "m_deploy-m_deploy"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"devops-dashboard/2/scene",
      "art": "struk",
      "pill": "Deploy",
      "judul": "Dari antre sampai gagal",
      "teks": "Catat deploy sekali, pantau di dashboard. Saat ini {tunggu} deploy berstatus antre.",
      "tombol": [
        [
          "Deploy",
          "m_deploy-m_deploy"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"devops-dashboard/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{layanan} data layanan dan {deploy} deploy tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Layanan",
          "m_layanan-m_layanan"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Layanan",
      "icon": "database",
      "tb": "layanan"
    },
    {
      "nama": "Jumlah Deploy",
      "icon": "struk",
      "tb": "deploy"
    }
  ],
  "kpi2": [
    {
      "nama": "Deploy Antre",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Deploy Berjalan",
      "icon": "process",
      "tb": "deploy",
      "saring": {
        "status": "Berjalan"
      }
    },
    {
      "nama": "Deploy Sukses",
      "icon": "check",
      "tb": "deploy",
      "saring": {
        "status": "Sukses"
      }
    },
    {
      "nama": "Deploy Gagal",
      "icon": "check",
      "tb": "deploy",
      "saring": {
        "status": "Gagal"
      }
    }
  ],
  "bar": {
    "judul": "Deploy per Layanan",
    "tb": "layanan",
    "per": "nama",
    "jumlah": "#n_deploy_layanan",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "deploy",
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
        "Layanan",
        "Data acuan aplikasi."
      ],
      [
        "Deploy",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_layanan-m_layanan":"m_layanan/m_layanan/1","m_deploy-m_deploy":"m_deploy/m_deploy/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master layanan","ikon":"","nama":"Layanan","singkat":"Layanan","url":"m_layanan-m_layanan"},
    {"id":5,"parent_id":0,"deskripsi":"","ikon":"terminal","slot":4,"nama":"Deploy","singkat":"Deploy","url":""},
    {"id":6,"parent_id":5,"deskripsi":"Catatan deploy","ikon":"","nama":"Deploy","singkat":"Deploy","url":"m_deploy-m_deploy"},
    {"id":7,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":8,"parent_id":7,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Deploy per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":9,"parent_id":7,"deskripsi":"Jumlah per layanan","ikon":"","nama":"Rekap Deploy per Layanan","singkat":"Deploy per Lay","url":"lap-rekap"},
    {"id":10,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
