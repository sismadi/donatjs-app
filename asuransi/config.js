/* Konfigurasi Asuransi Online (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: asuransi.data.js. */
var appInfo = {
  "nama": "Asuransi Online",
  "organisasi": "Asuransi Contoh",
  "deskripsi": "Produk, nasabah, polis, dan klaim berjenjang. Data contoh fiktif.",
  "prefix": "asuransi",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 7, Bandung",
      "Telp 022-0000-1096 | asuransi@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Asuransi Contoh",
    "email": "asuransi@example.com",
    "telepon": "0812-0000-1096",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_produk": {"tb":"produk","judul":"Produk","sub":"Data master produk","cols":["kode","nama","status"]},
  "m_nasabah": {"tb":"nasabah","judul":"Nasabah","sub":"Data master nasabah","cols":["kode","nama","produk_id","telepon","alamat","#n_klaim_nasabah"]},
  "m_klaim": {"tb":"klaim","judul":"Klaim","sub":"Catatan klaim","cols":["nomor","tgl","nama","nasabah_id","jenis","status"],"alur":["Diajukan","Verifikasi","Dibayar"]},
  "m_polis": {"tb":"polis","judul":"Polis","sub":"Catatan polis","cols":["nomor","tgl","nama","nasabah_id","premi","status"],"alur":["Aktif","Berakhir"]}
};

var appHitung = {
  "n_klaim_nasabah": {"tb":"nasabah","t":"Klaim","fmt":"angka","n":"klaim"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Klaim","tb":"klaim","meta":["nama","nasabah_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Asuransi Online."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]},
  "bukti_polis": {"judul":"Bukti Polis","tb":"polis","meta":["nama","nasabah_id"],"catatan":["Dokumen ini dicetak dari aplikasi Asuransi Online."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Klaim per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"klaim","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Nominal","nominal"]],"chip":"status"},
  "rekap": {"judul":"Rekap Klaim per Nasabah","sub":"Jumlah per nasabah","tb":"klaim","per":"nasabah_id","pJudul":"Nasabah","kolom":[["Jumlah"],["Nominal","nominal"]],"chip":"status"},
  "bulanan_polis": {"judul":"Polis per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"polis","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Premi","premi"]],"chip":"status"},
  "rekap_polis": {"judul":"Rekap Polis per Nasabah","sub":"Jumlah per nasabah","tb":"polis","per":"nasabah_id","pJudul":"Nasabah","kolom":[["Jumlah"],["Premi","premi"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Klaim",
  "tunggu": "Diajukan",
  "tungguTeks": "belum diverifikasi",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = asuransi). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "asuransi/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"asuransi/1/scene",
      "art": "bank",
      "judul": "Asuransi Online",
      "teks": "Produk, nasabah, polis, dan klaim berjenjang. Data contoh fiktif.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Klaim",
          "m_klaim-m_klaim"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"asuransi/2/scene",
      "art": "struk",
      "pill": "Klaim",
      "judul": "Dari diajukan sampai dibayar",
      "teks": "Catat klaim sekali, pantau di dashboard. Saat ini {tunggu} klaim berstatus diajukan.",
      "tombol": [
        [
          "Klaim",
          "m_klaim-m_klaim"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"asuransi/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{produk} data produk dan {klaim} klaim tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Produk",
          "m_produk-m_produk"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Produk",
      "icon": "database",
      "tb": "produk"
    },
    {
      "nama": "Jumlah Nasabah",
      "icon": "person",
      "tb": "nasabah"
    },
    {
      "nama": "Jumlah Klaim",
      "icon": "struk",
      "tb": "klaim"
    },
    {
      "nama": "Total Nominal",
      "icon": "koin",
      "tb": "klaim",
      "jumlah": "nominal"
    }
  ],
  "kpi2": [
    {
      "nama": "Klaim Diajukan",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Klaim Verifikasi",
      "icon": "process",
      "tb": "klaim",
      "saring": {
        "status": "Verifikasi"
      }
    },
    {
      "nama": "Klaim Dibayar",
      "icon": "check",
      "tb": "klaim",
      "saring": {
        "status": "Dibayar"
      }
    }
  ],
  "bar": {
    "judul": "Klaim per Nasabah",
    "tb": "nasabah",
    "per": "nama",
    "jumlah": "#n_klaim_nasabah",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "klaim",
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
        "Produk",
        "Data acuan aplikasi."
      ],
      [
        "Klaim",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_produk-m_produk":"m_produk/m_produk/1","m_nasabah-m_nasabah":"m_nasabah/m_nasabah/1","m_klaim-m_klaim":"m_klaim/m_klaim/1","m_polis-m_polis":"m_polis/m_polis/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua","lap-bulanan_polis":"lap/bulanan_polis/semua","lap-rekap_polis":"lap/rekap_polis/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master produk","ikon":"","nama":"Produk","singkat":"Produk","url":"m_produk-m_produk"},
    {"id":5,"parent_id":3,"deskripsi":"Data master nasabah","ikon":"","nama":"Nasabah","singkat":"Nasabah","url":"m_nasabah-m_nasabah"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"bank","slot":4,"nama":"Klaim","singkat":"Klaim","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan klaim","ikon":"","nama":"Klaim","singkat":"Klaim","url":"m_klaim-m_klaim"},
    {"id":8,"parent_id":6,"deskripsi":"Catatan polis","ikon":"","nama":"Polis","singkat":"Polis","url":"m_polis-m_polis"},
    {"id":9,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":10,"parent_id":9,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Klaim per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":11,"parent_id":9,"deskripsi":"Jumlah per nasabah","ikon":"","nama":"Rekap Klaim per Nasabah","singkat":"Klaim per Nasa","url":"lap-rekap"},
    {"id":12,"parent_id":9,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Polis per Bulan","singkat":"Bulan","url":"lap-bulanan_polis"},
    {"id":13,"parent_id":9,"deskripsi":"Jumlah per nasabah","ikon":"","nama":"Rekap Polis per Nasabah","singkat":"Polis per Nasa","url":"lap-rekap_polis"},
    {"id":14,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
