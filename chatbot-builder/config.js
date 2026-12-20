/* Konfigurasi Chatbot dan Customer Service Builder (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: chatbot-builder.data.js. */
var appInfo = {
  "nama": "Chatbot dan Customer Service Builder",
  "organisasi": "Tim Layanan",
  "deskripsi": "Skenario percakapan berbasis alur dengan langkah dan jawaban. Model bahasa dan penayangan bot butuh layanan eksternal.",
  "prefix": "chatbotbuilder",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 35, Bandung",
      "Telp 022-0000-1124 | chatbotbuilder@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Tim Layanan",
    "email": "chatbotbuilder@example.com",
    "telepon": "0812-0000-1124",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_topik": {"tb":"topik","judul":"Topik","sub":"Data master topik","cols":["kode","nama","status","#n_skenario_topik"]},
  "m_skenario": {"tb":"skenario","judul":"Skenario","sub":"Catatan skenario","cols":["nomor","tgl","nama","penulis","topik_id","status"],"alur":["Draf","Aktif"],"anak":[{"tb":"langkah","cols":["tgl","oleh","isi"]}]}
};

var appHitung = {
  "n_skenario_topik": {"tb":"topik","t":"Skenario","fmt":"angka","n":"skenario"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Skenario","tb":"skenario","meta":["nama","penulis","topik_id"],"catatan":["Dokumen ini dicetak dari aplikasi Chatbot dan Customer Service Builder."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"langkah","cols":["tgl","oleh","isi"]},"ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Skenario per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"skenario","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"]],"chip":"status"},
  "rekap": {"judul":"Rekap Skenario per Topik","sub":"Jumlah per topik","tb":"skenario","per":"topik_id","pJudul":"Topik","kolom":[["Jumlah"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Skenario",
  "tunggu": "Draf",
  "tungguTeks": "masih draf",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = chatbot-builder). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "chatbot-builder/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"chatbot-builder/1/scene",
      "art": "envelope",
      "judul": "Chatbot dan Customer Service Builder",
      "teks": "Skenario percakapan berbasis alur dengan langkah dan jawaban. Model bahasa dan penayangan bot butuh layanan eksternal.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Skenario",
          "m_skenario-m_skenario"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"chatbot-builder/2/scene",
      "art": "struk",
      "pill": "Skenario",
      "judul": "Dari draf sampai aktif",
      "teks": "Catat skenario sekali, pantau di dashboard. Saat ini {tunggu} skenario berstatus draf.",
      "tombol": [
        [
          "Skenario",
          "m_skenario-m_skenario"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"chatbot-builder/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{topik} data topik dan {skenario} skenario tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Topik",
          "m_topik-m_topik"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Topik",
      "icon": "database",
      "tb": "topik"
    },
    {
      "nama": "Jumlah Skenario",
      "icon": "struk",
      "tb": "skenario"
    }
  ],
  "kpi2": [
    {
      "nama": "Skenario Draf",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Skenario Aktif",
      "icon": "process",
      "tb": "skenario",
      "saring": {
        "status": "Aktif"
      }
    }
  ],
  "bar": {
    "judul": "Skenario per Topik",
    "tb": "topik",
    "per": "nama",
    "jumlah": "#n_skenario_topik",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "skenario",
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
        "Topik",
        "Data acuan aplikasi."
      ],
      [
        "Skenario",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_topik-m_topik":"m_topik/m_topik/1","m_skenario-m_skenario":"m_skenario/m_skenario/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master topik","ikon":"","nama":"Topik","singkat":"Topik","url":"m_topik-m_topik"},
    {"id":5,"parent_id":0,"deskripsi":"","ikon":"envelope","slot":4,"nama":"Skenario","singkat":"Skenario","url":""},
    {"id":6,"parent_id":5,"deskripsi":"Catatan skenario","ikon":"","nama":"Skenario","singkat":"Skenario","url":"m_skenario-m_skenario"},
    {"id":7,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":8,"parent_id":7,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Skenario per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":9,"parent_id":7,"deskripsi":"Jumlah per topik","ikon":"","nama":"Rekap Skenario per Topik","singkat":"Skenario per T","url":"lap-rekap"},
    {"id":10,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
