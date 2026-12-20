/* Konfigurasi Langganan Digital (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: langganan-digital.data.js. */
var appInfo = {
  "nama": "Langganan Digital",
  "organisasi": "Layanan Contoh",
  "deskripsi": "Paket, pelanggan, dan tagihan berulang. Penagihan otomatis belum ada; tagihan dibuat manual.",
  "prefix": "langganandigital",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 21, Bandung",
      "Telp 022-0000-1020 | langganandigital@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Layanan Contoh",
    "email": "langganandigital@example.com",
    "telepon": "0812-0000-1020",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_paket": {"tb":"paket","judul":"Paket","sub":"Data master paket","cols":["kode","nama","status"]},
  "m_pelanggan": {"tb":"pelanggan","judul":"Pelanggan","sub":"Data master pelanggan","cols":["kode","nama","paket_id","telepon","alamat","#n_tagihan_pelanggan"]},
  "m_tagihan": {"tb":"tagihan","judul":"Tagihan","sub":"Catatan tagihan","cols":["nomor","tgl","nama","pelanggan_id","jenis","status"],"alur":["Menunggu","Lunas"]}
};

var appHitung = {
  "n_tagihan_pelanggan": {"tb":"pelanggan","t":"Tagihan","fmt":"angka","n":"tagihan"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Tagihan","tb":"tagihan","meta":["nama","pelanggan_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Langganan Digital."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Tagihan per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"tagihan","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Nominal","nominal"]],"chip":"status"},
  "rekap": {"judul":"Rekap Tagihan per Pelanggan","sub":"Jumlah per pelanggan","tb":"tagihan","per":"pelanggan_id","pJudul":"Pelanggan","kolom":[["Jumlah"],["Nominal","nominal"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Tagihan",
  "tunggu": "Menunggu",
  "tungguTeks": "belum dibayar",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = langganan-digital). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "langganan-digital/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"langganan-digital/1/scene",
      "art": "card",
      "judul": "Langganan Digital",
      "teks": "Paket, pelanggan, dan tagihan berulang. Penagihan otomatis belum ada; tagihan dibuat manual.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Tagihan",
          "m_tagihan-m_tagihan"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"langganan-digital/2/scene",
      "art": "struk",
      "pill": "Tagihan",
      "judul": "Dari menunggu sampai lunas",
      "teks": "Catat tagihan sekali, pantau di dashboard. Saat ini {tunggu} tagihan berstatus menunggu.",
      "tombol": [
        [
          "Tagihan",
          "m_tagihan-m_tagihan"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"langganan-digital/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{paket} data paket dan {tagihan} tagihan tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Paket",
          "m_paket-m_paket"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Paket",
      "icon": "database",
      "tb": "paket"
    },
    {
      "nama": "Jumlah Pelanggan",
      "icon": "person",
      "tb": "pelanggan"
    },
    {
      "nama": "Jumlah Tagihan",
      "icon": "struk",
      "tb": "tagihan"
    },
    {
      "nama": "Total Nominal",
      "icon": "koin",
      "tb": "tagihan",
      "jumlah": "nominal"
    }
  ],
  "kpi2": [
    {
      "nama": "Tagihan Menunggu",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Tagihan Lunas",
      "icon": "process",
      "tb": "tagihan",
      "saring": {
        "status": "Lunas"
      }
    }
  ],
  "bar": {
    "judul": "Tagihan per Pelanggan",
    "tb": "pelanggan",
    "per": "nama",
    "jumlah": "#n_tagihan_pelanggan",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "tagihan",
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
        "Paket",
        "Data acuan aplikasi."
      ],
      [
        "Tagihan",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_paket-m_paket":"m_paket/m_paket/1","m_pelanggan-m_pelanggan":"m_pelanggan/m_pelanggan/1","m_tagihan-m_tagihan":"m_tagihan/m_tagihan/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master paket","ikon":"","nama":"Paket","singkat":"Paket","url":"m_paket-m_paket"},
    {"id":5,"parent_id":3,"deskripsi":"Data master pelanggan","ikon":"","nama":"Pelanggan","singkat":"Pelanggan","url":"m_pelanggan-m_pelanggan"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"card","slot":4,"nama":"Tagihan","singkat":"Tagihan","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan tagihan","ikon":"","nama":"Tagihan","singkat":"Tagihan","url":"m_tagihan-m_tagihan"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Tagihan per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per pelanggan","ikon":"","nama":"Rekap Tagihan per Pelanggan","singkat":"Tagihan per Pe","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
