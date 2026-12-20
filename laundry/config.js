/* Konfigurasi Laundry (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: laundry.data.js. */
var appInfo = {
  "nama": "Laundry",
  "organisasi": "Laundry Contoh",
  "deskripsi": "Order cucian dengan status bertahap, rincian layanan, nota, dan rekap.",
  "prefix": "laundry",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 38, Bandung",
      "Telp 022-0000-1127 | laundry@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Laundry Contoh",
    "email": "laundry@example.com",
    "telepon": "0812-0000-1127",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_pelanggan": {"tb":"pelanggan","judul":"Pelanggan","sub":"Data master pelanggan","cols":["kode","nama","telepon","status","#n_order_pelanggan"]},
  "m_layanan": {"tb":"layanan","judul":"Layanan","sub":"Data master layanan","cols":["kode","nama","satuan","harga","status","#n_order_item_layanan"]},
  "m_order": {"tb":"order","judul":"Order","sub":"Catatan order","cols":["nomor","tgl","nama","pelanggan_id","status","#total_order"],"alur":["Diterima","Dicuci","Selesai","Diambil"],"anak":[{"tb":"order_item","cols":["layanan_id","jumlah","harga","#jml_order_item"]}]}
};

var appHitung = {
  "jml_order_item": {"tb":"order_item","t":"Subtotal","kali":["jumlah","harga"]},
  "total_order": {"tb":"order","t":"Total","jumlah":{"tb":"order_item","kol":"#jml_order_item"}},
  "n_order_pelanggan": {"tb":"pelanggan","t":"Order","fmt":"angka","n":"order"},
  "n_order_item_layanan": {"tb":"layanan","t":"Rincian order","fmt":"angka","n":"order_item"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Order","tb":"order","meta":["nama","pelanggan_id"],"catatan":["Dokumen ini dicetak dari aplikasi Laundry."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"order_item","cols":["layanan_id","jumlah","harga","#jml_order_item"]},"ringkas":["#total_order"],"terbilang":"#total_order","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Order per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"order","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Total","#total_order"]],"chip":"status"},
  "rekap": {"judul":"Rekap Order per Pelanggan","sub":"Jumlah per pelanggan","tb":"order","per":"pelanggan_id","pJudul":"Pelanggan","kolom":[["Jumlah"],["Total","#total_order"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Order",
  "tunggu": "Diterima",
  "tungguTeks": "belum selesai",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = laundry). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "laundry/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"laundry/1/scene",
      "art": "cart",
      "judul": "Laundry",
      "teks": "Order cucian dengan status bertahap, rincian layanan, nota, dan rekap.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Order",
          "m_order-m_order"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"laundry/2/scene",
      "art": "struk",
      "pill": "Order",
      "judul": "Dari diterima sampai diambil",
      "teks": "Catat order sekali, pantau di dashboard. Saat ini {tunggu} order berstatus diterima.",
      "tombol": [
        [
          "Order",
          "m_order-m_order"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"laundry/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{pelanggan} data pelanggan dan {order} order tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Pelanggan",
          "m_pelanggan-m_pelanggan"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Pelanggan",
      "icon": "database",
      "tb": "pelanggan"
    },
    {
      "nama": "Jumlah Layanan",
      "icon": "person",
      "tb": "layanan"
    },
    {
      "nama": "Jumlah Order",
      "icon": "struk",
      "tb": "order"
    },
    {
      "nama": "Total Order",
      "icon": "koin",
      "tb": "order",
      "jumlah": "#total_order"
    }
  ],
  "kpi2": [
    {
      "nama": "Order Diterima",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Order Dicuci",
      "icon": "process",
      "tb": "order",
      "saring": {
        "status": "Dicuci"
      }
    },
    {
      "nama": "Order Selesai",
      "icon": "check",
      "tb": "order",
      "saring": {
        "status": "Selesai"
      }
    },
    {
      "nama": "Order Diambil",
      "icon": "check",
      "tb": "order",
      "saring": {
        "status": "Diambil"
      }
    }
  ],
  "bar": {
    "judul": "Order per Pelanggan",
    "tb": "pelanggan",
    "per": "nama",
    "jumlah": "#n_order_pelanggan",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "order",
    "tgl": "tgl",
    "kolom": [
      "nomor",
      "tgl",
      "nama",
      "#total_order"
    ]
  },
  "alur": {
    "judul": "Satu alur dari data ke laporan",
    "teks": "Setiap catatan dibuat sekali, lalu dipakai oleh cetak, laporan, dan dashboard.",
    "langkah": [
      [
        "Pelanggan",
        "Data acuan aplikasi."
      ],
      [
        "Order",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_pelanggan-m_pelanggan":"m_pelanggan/m_pelanggan/1","m_layanan-m_layanan":"m_layanan/m_layanan/1","m_order-m_order":"m_order/m_order/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master pelanggan","ikon":"","nama":"Pelanggan","singkat":"Pelanggan","url":"m_pelanggan-m_pelanggan"},
    {"id":5,"parent_id":3,"deskripsi":"Data master layanan","ikon":"","nama":"Layanan","singkat":"Layanan","url":"m_layanan-m_layanan"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"cart","slot":4,"nama":"Order","singkat":"Order","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan order","ikon":"","nama":"Order","singkat":"Order","url":"m_order-m_order"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Order per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per pelanggan","ikon":"","nama":"Rekap Order per Pelanggan","singkat":"Order per Pela","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
