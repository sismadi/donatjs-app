/* Konfigurasi Marketplace (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: marketplace.data.js. */
var appInfo = {
  "nama": "Marketplace",
  "organisasi": "Platform Contoh",
  "deskripsi": "Penjual, produk, dan pesanan. Pemisahan multi-vendor, komisi, dan pembayaran belum otomatis.",
  "prefix": "marketplace",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 15, Bandung",
      "Telp 022-0000-1014 | marketplace@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Platform Contoh",
    "email": "marketplace@example.com",
    "telepon": "0812-0000-1014",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_pembeli": {"tb":"pembeli","judul":"Pembeli","sub":"Data master pembeli","cols":["kode","nama","telepon","status","#n_pesanan_pembeli"]},
  "m_produk": {"tb":"produk","judul":"Produk","sub":"Data master produk","cols":["kode","nama","satuan","stok","harga","#n_pesanan_item_produk"]},
  "m_penjual": {"tb":"penjual","judul":"Penjual","sub":"Data master penjual","cols":["kode","nama","telepon","status"]},
  "m_pesanan": {"tb":"pesanan","judul":"Pesanan","sub":"Catatan pesanan","cols":["nomor","tgl","nama","pembeli_id","status","#total_pesanan"],"alur":["Baru","Dibayar","Dikirim","Selesai"],"anak":[{"tb":"pesanan_item","cols":["produk_id","jumlah","harga","#jml_pesanan_item"]}]}
};

var appHitung = {
  "jml_pesanan_item": {"tb":"pesanan_item","t":"Subtotal","kali":["jumlah","harga"]},
  "total_pesanan": {"tb":"pesanan","t":"Total","jumlah":{"tb":"pesanan_item","kol":"#jml_pesanan_item"}},
  "n_pesanan_pembeli": {"tb":"pembeli","t":"Pesanan","fmt":"angka","n":"pesanan"},
  "n_pesanan_item_produk": {"tb":"produk","t":"Rincian pesanan","fmt":"angka","n":"pesanan_item"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Pesanan","tb":"pesanan","meta":["nama","pembeli_id"],"catatan":["Dokumen ini dicetak dari aplikasi Marketplace."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"pesanan_item","cols":["produk_id","jumlah","harga","#jml_pesanan_item"]},"ringkas":["#total_pesanan"],"terbilang":"#total_pesanan","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Pesanan per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"pesanan","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Total","#total_pesanan"]],"chip":"status"},
  "rekap": {"judul":"Rekap Pesanan per Pembeli","sub":"Jumlah per pembeli","tb":"pesanan","per":"pembeli_id","pJudul":"Pembeli","kolom":[["Jumlah"],["Total","#total_pesanan"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Pesanan",
  "tunggu": "Baru",
  "tungguTeks": "belum dibayar",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = marketplace). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "marketplace/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"marketplace/1/scene",
      "art": "cart",
      "judul": "Marketplace",
      "teks": "Penjual, produk, dan pesanan. Pemisahan multi-vendor, komisi, dan pembayaran belum otomatis.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Pesanan",
          "m_pesanan-m_pesanan"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"marketplace/2/scene",
      "art": "struk",
      "pill": "Pesanan",
      "judul": "Dari baru sampai selesai",
      "teks": "Catat pesanan sekali, pantau di dashboard. Saat ini {tunggu} pesanan berstatus baru.",
      "tombol": [
        [
          "Pesanan",
          "m_pesanan-m_pesanan"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"marketplace/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{pembeli} data pembeli dan {pesanan} pesanan tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Pembeli",
          "m_pembeli-m_pembeli"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Pembeli",
      "icon": "database",
      "tb": "pembeli"
    },
    {
      "nama": "Jumlah Produk",
      "icon": "person",
      "tb": "produk"
    },
    {
      "nama": "Jumlah Pesanan",
      "icon": "struk",
      "tb": "pesanan"
    },
    {
      "nama": "Total Pesanan",
      "icon": "koin",
      "tb": "pesanan",
      "jumlah": "#total_pesanan"
    }
  ],
  "kpi2": [
    {
      "nama": "Pesanan Baru",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Pesanan Dibayar",
      "icon": "process",
      "tb": "pesanan",
      "saring": {
        "status": "Dibayar"
      }
    },
    {
      "nama": "Pesanan Dikirim",
      "icon": "check",
      "tb": "pesanan",
      "saring": {
        "status": "Dikirim"
      }
    },
    {
      "nama": "Pesanan Selesai",
      "icon": "check",
      "tb": "pesanan",
      "saring": {
        "status": "Selesai"
      }
    }
  ],
  "bar": {
    "judul": "Pesanan per Pembeli",
    "tb": "pembeli",
    "per": "nama",
    "jumlah": "#n_pesanan_pembeli",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "pesanan",
    "tgl": "tgl",
    "kolom": [
      "nomor",
      "tgl",
      "nama",
      "#total_pesanan"
    ]
  },
  "alur": {
    "judul": "Satu alur dari data ke laporan",
    "teks": "Setiap catatan dibuat sekali, lalu dipakai oleh cetak, laporan, dan dashboard.",
    "langkah": [
      [
        "Pembeli",
        "Data acuan aplikasi."
      ],
      [
        "Pesanan",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_pembeli-m_pembeli":"m_pembeli/m_pembeli/1","m_produk-m_produk":"m_produk/m_produk/1","m_penjual-m_penjual":"m_penjual/m_penjual/1","m_pesanan-m_pesanan":"m_pesanan/m_pesanan/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master pembeli","ikon":"","nama":"Pembeli","singkat":"Pembeli","url":"m_pembeli-m_pembeli"},
    {"id":5,"parent_id":3,"deskripsi":"Data master produk","ikon":"","nama":"Produk","singkat":"Produk","url":"m_produk-m_produk"},
    {"id":6,"parent_id":3,"deskripsi":"Data master penjual","ikon":"","nama":"Penjual","singkat":"Penjual","url":"m_penjual-m_penjual"},
    {"id":7,"parent_id":0,"deskripsi":"","ikon":"cart","slot":4,"nama":"Pesanan","singkat":"Pesanan","url":""},
    {"id":8,"parent_id":7,"deskripsi":"Catatan pesanan","ikon":"","nama":"Pesanan","singkat":"Pesanan","url":"m_pesanan-m_pesanan"},
    {"id":9,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":10,"parent_id":9,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Pesanan per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":11,"parent_id":9,"deskripsi":"Jumlah per pembeli","ikon":"","nama":"Rekap Pesanan per Pembeli","singkat":"Pesanan per Pe","url":"lap-rekap"},
    {"id":12,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
