/* Konfigurasi Zakat, Infaq dan Wakaf (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: zakat-infaq-wakaf.data.js. */
var appInfo = {
  "nama": "Zakat, Infaq dan Wakaf",
  "organisasi": "Lembaga Amil Contoh",
  "deskripsi": "Muzaki per program, penerimaan zakat, infaq, wakaf, dan penyalurannya.",
  "prefix": "zakatinfaqwakaf",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 11, Bandung",
      "Telp 022-0000-1100 | zakatinfaqwakaf@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Lembaga Amil Contoh",
    "email": "zakatinfaqwakaf@example.com",
    "telepon": "0812-0000-1100",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_program": {"tb":"program","judul":"Program","sub":"Data master program","cols":["kode","nama","status"]},
  "m_muzaki": {"tb":"muzaki","judul":"Muzaki","sub":"Data master muzaki","cols":["kode","nama","program_id","telepon","alamat","#n_penerimaan_muzaki"]},
  "m_penerimaan": {"tb":"penerimaan","judul":"Penerimaan","sub":"Catatan penerimaan","cols":["nomor","tgl","nama","muzaki_id","jenis","status"],"alur":["Diterima","Disalurkan"]}
};

var appHitung = {
  "n_penerimaan_muzaki": {"tb":"muzaki","t":"Penerimaan","fmt":"angka","n":"penerimaan"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Penerimaan","tb":"penerimaan","meta":["nama","muzaki_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Zakat, Infaq dan Wakaf."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Penerimaan per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"penerimaan","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Nominal","nominal"]],"chip":"status"},
  "rekap": {"judul":"Rekap Penerimaan per Muzaki","sub":"Jumlah per muzaki","tb":"penerimaan","per":"muzaki_id","pJudul":"Muzaki","kolom":[["Jumlah"],["Nominal","nominal"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Penerimaan",
  "tunggu": "Diterima",
  "tungguTeks": "belum disalurkan",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = zakat-infaq-wakaf). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "zakat-infaq-wakaf/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"zakat-infaq-wakaf/1/scene",
      "art": "dompet",
      "judul": "Zakat, Infaq dan Wakaf",
      "teks": "Muzaki per program, penerimaan zakat, infaq, wakaf, dan penyalurannya.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Penerimaan",
          "m_penerimaan-m_penerimaan"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"zakat-infaq-wakaf/2/scene",
      "art": "struk",
      "pill": "Penerimaan",
      "judul": "Dari diterima sampai disalurkan",
      "teks": "Catat penerimaan sekali, pantau di dashboard. Saat ini {tunggu} penerimaan berstatus diterima.",
      "tombol": [
        [
          "Penerimaan",
          "m_penerimaan-m_penerimaan"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"zakat-infaq-wakaf/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{program} data program dan {penerimaan} penerimaan tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Program",
          "m_program-m_program"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Program",
      "icon": "database",
      "tb": "program"
    },
    {
      "nama": "Jumlah Muzaki",
      "icon": "person",
      "tb": "muzaki"
    },
    {
      "nama": "Jumlah Penerimaan",
      "icon": "struk",
      "tb": "penerimaan"
    },
    {
      "nama": "Total Nominal",
      "icon": "koin",
      "tb": "penerimaan",
      "jumlah": "nominal"
    }
  ],
  "kpi2": [
    {
      "nama": "Penerimaan Diterima",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Penerimaan Disalurkan",
      "icon": "process",
      "tb": "penerimaan",
      "saring": {
        "status": "Disalurkan"
      }
    }
  ],
  "bar": {
    "judul": "Penerimaan per Muzaki",
    "tb": "muzaki",
    "per": "nama",
    "jumlah": "#n_penerimaan_muzaki",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "penerimaan",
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
        "Program",
        "Data acuan aplikasi."
      ],
      [
        "Penerimaan",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_program-m_program":"m_program/m_program/1","m_muzaki-m_muzaki":"m_muzaki/m_muzaki/1","m_penerimaan-m_penerimaan":"m_penerimaan/m_penerimaan/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master program","ikon":"","nama":"Program","singkat":"Program","url":"m_program-m_program"},
    {"id":5,"parent_id":3,"deskripsi":"Data master muzaki","ikon":"","nama":"Muzaki","singkat":"Muzaki","url":"m_muzaki-m_muzaki"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"dompet","slot":4,"nama":"Penerimaan","singkat":"Penerimaan","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan penerimaan","ikon":"","nama":"Penerimaan","singkat":"Penerimaan","url":"m_penerimaan-m_penerimaan"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Penerimaan per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per muzaki","ikon":"","nama":"Rekap Penerimaan per Muzaki","singkat":"Penerimaan per","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
