/* Konfigurasi Donasi dan Crowdfunding (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: donasi-crowdfunding.data.js. */
var appInfo = {
  "nama": "Donasi dan Crowdfunding",
  "organisasi": "Yayasan Contoh",
  "deskripsi": "Kampanye, donatur, dan donasi masuk. Pembayaran online belum ada; donasi dicatat manual.",
  "prefix": "donasicrowdfunding",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 22, Bandung",
      "Telp 022-0000-1021 | donasicrowdfunding@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Yayasan Contoh",
    "email": "donasicrowdfunding@example.com",
    "telepon": "0812-0000-1021",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_kampanye": {"tb":"kampanye","judul":"Kampanye","sub":"Data master kampanye","cols":["kode","nama","status"]},
  "m_donatur": {"tb":"donatur","judul":"Donatur","sub":"Data master donatur","cols":["kode","nama","kampanye_id","telepon","alamat","#n_donasi_donatur"]},
  "m_donasi": {"tb":"donasi","judul":"Donasi","sub":"Catatan donasi","cols":["nomor","tgl","nama","donatur_id","jenis","status"],"alur":["Menunggu","Diterima"]}
};

var appHitung = {
  "n_donasi_donatur": {"tb":"donatur","t":"Donasi","fmt":"angka","n":"donasi"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Donasi","tb":"donasi","meta":["nama","donatur_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Donasi dan Crowdfunding."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Donasi per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"donasi","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Nominal","nominal"]],"chip":"status"},
  "rekap": {"judul":"Rekap Donasi per Donatur","sub":"Jumlah per donatur","tb":"donasi","per":"donatur_id","pJudul":"Donatur","kolom":[["Jumlah"],["Nominal","nominal"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Donasi",
  "tunggu": "Menunggu",
  "tungguTeks": "belum dikonfirmasi",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = donasi-crowdfunding). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "donasi-crowdfunding/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"donasi-crowdfunding/1/scene",
      "art": "dompet",
      "judul": "Donasi dan Crowdfunding",
      "teks": "Kampanye, donatur, dan donasi masuk. Pembayaran online belum ada; donasi dicatat manual.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Donasi",
          "m_donasi-m_donasi"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"donasi-crowdfunding/2/scene",
      "art": "struk",
      "pill": "Donasi",
      "judul": "Dari menunggu sampai diterima",
      "teks": "Catat donasi sekali, pantau di dashboard. Saat ini {tunggu} donasi berstatus menunggu.",
      "tombol": [
        [
          "Donasi",
          "m_donasi-m_donasi"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"donasi-crowdfunding/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{kampanye} data kampanye dan {donasi} donasi tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Kampanye",
          "m_kampanye-m_kampanye"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Kampanye",
      "icon": "database",
      "tb": "kampanye"
    },
    {
      "nama": "Jumlah Donatur",
      "icon": "person",
      "tb": "donatur"
    },
    {
      "nama": "Jumlah Donasi",
      "icon": "struk",
      "tb": "donasi"
    },
    {
      "nama": "Total Nominal",
      "icon": "koin",
      "tb": "donasi",
      "jumlah": "nominal"
    }
  ],
  "kpi2": [
    {
      "nama": "Donasi Menunggu",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Donasi Diterima",
      "icon": "process",
      "tb": "donasi",
      "saring": {
        "status": "Diterima"
      }
    }
  ],
  "bar": {
    "judul": "Donasi per Donatur",
    "tb": "donatur",
    "per": "nama",
    "jumlah": "#n_donasi_donatur",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "donasi",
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
        "Kampanye",
        "Data acuan aplikasi."
      ],
      [
        "Donasi",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_kampanye-m_kampanye":"m_kampanye/m_kampanye/1","m_donatur-m_donatur":"m_donatur/m_donatur/1","m_donasi-m_donasi":"m_donasi/m_donasi/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master kampanye","ikon":"","nama":"Kampanye","singkat":"Kampanye","url":"m_kampanye-m_kampanye"},
    {"id":5,"parent_id":3,"deskripsi":"Data master donatur","ikon":"","nama":"Donatur","singkat":"Donatur","url":"m_donatur-m_donatur"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"dompet","slot":4,"nama":"Donasi","singkat":"Donasi","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan donasi","ikon":"","nama":"Donasi","singkat":"Donasi","url":"m_donasi-m_donasi"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Donasi per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per donatur","ikon":"","nama":"Rekap Donasi per Donatur","singkat":"Donasi per Don","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
