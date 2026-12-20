/* Konfigurasi Logistik dan Pengiriman (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: logistik-pengiriman.data.js. */
var appInfo = {
  "nama": "Logistik dan Pengiriman",
  "organisasi": "Ekspedisi Contoh",
  "deskripsi": "Pengiriman paket dengan status manual, rincian barang, dan biaya. Pelacakan GPS tidak termasuk.",
  "prefix": "logistikpengiriman",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 51, Bandung",
      "Telp 022-0000-1050 | logistikpengiriman@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Ekspedisi Contoh",
    "email": "logistikpengiriman@example.com",
    "telepon": "0812-0000-1050",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_pengirim": {"tb":"pengirim","judul":"Pengirim","sub":"Data master pengirim","cols":["kode","nama","telepon","status","#n_pengiriman_pengirim"]},
  "m_layanan": {"tb":"layanan","judul":"Layanan","sub":"Data master layanan","cols":["kode","nama","satuan","harga","status","#n_pengiriman_item_layanan"]},
  "m_pengiriman": {"tb":"pengiriman","judul":"Pengiriman","sub":"Catatan pengiriman","cols":["nomor","tgl","nama","pengirim_id","status","#total_pengiriman"],"alur":["Diterima","Dikirim","Tiba"],"anak":[{"tb":"pengiriman_item","cols":["layanan_id","jumlah","harga","#jml_pengiriman_item"]}]}
};

var appHitung = {
  "jml_pengiriman_item": {"tb":"pengiriman_item","t":"Subtotal","kali":["jumlah","harga"]},
  "total_pengiriman": {"tb":"pengiriman","t":"Total","jumlah":{"tb":"pengiriman_item","kol":"#jml_pengiriman_item"}},
  "n_pengiriman_pengirim": {"tb":"pengirim","t":"Pengiriman","fmt":"angka","n":"pengiriman"},
  "n_pengiriman_item_layanan": {"tb":"layanan","t":"Rincian pengiriman","fmt":"angka","n":"pengiriman_item"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Pengiriman","tb":"pengiriman","meta":["nama","pengirim_id"],"catatan":["Dokumen ini dicetak dari aplikasi Logistik dan Pengiriman."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"pengiriman_item","cols":["layanan_id","jumlah","harga","#jml_pengiriman_item"]},"ringkas":["#total_pengiriman"],"terbilang":"#total_pengiriman","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Pengiriman per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"pengiriman","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Total","#total_pengiriman"]],"chip":"status"},
  "rekap": {"judul":"Rekap Pengiriman per Pengirim","sub":"Jumlah per pengirim","tb":"pengiriman","per":"pengirim_id","pJudul":"Pengirim","kolom":[["Jumlah"],["Total","#total_pengiriman"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Pengiriman",
  "tunggu": "Diterima",
  "tungguTeks": "belum dikirim",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = logistik-pengiriman). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "logistik-pengiriman/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"logistik-pengiriman/1/scene",
      "art": "cart",
      "judul": "Logistik dan Pengiriman",
      "teks": "Pengiriman paket dengan status manual, rincian barang, dan biaya. Pelacakan GPS tidak termasuk.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Pengiriman",
          "m_pengiriman-m_pengiriman"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"logistik-pengiriman/2/scene",
      "art": "struk",
      "pill": "Pengiriman",
      "judul": "Dari diterima sampai tiba",
      "teks": "Catat pengiriman sekali, pantau di dashboard. Saat ini {tunggu} pengiriman berstatus diterima.",
      "tombol": [
        [
          "Pengiriman",
          "m_pengiriman-m_pengiriman"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"logistik-pengiriman/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{pengirim} data pengirim dan {pengiriman} pengiriman tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Pengirim",
          "m_pengirim-m_pengirim"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Pengirim",
      "icon": "database",
      "tb": "pengirim"
    },
    {
      "nama": "Jumlah Layanan",
      "icon": "person",
      "tb": "layanan"
    },
    {
      "nama": "Jumlah Pengiriman",
      "icon": "struk",
      "tb": "pengiriman"
    },
    {
      "nama": "Total Pengiriman",
      "icon": "koin",
      "tb": "pengiriman",
      "jumlah": "#total_pengiriman"
    }
  ],
  "kpi2": [
    {
      "nama": "Pengiriman Diterima",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Pengiriman Dikirim",
      "icon": "process",
      "tb": "pengiriman",
      "saring": {
        "status": "Dikirim"
      }
    },
    {
      "nama": "Pengiriman Tiba",
      "icon": "check",
      "tb": "pengiriman",
      "saring": {
        "status": "Tiba"
      }
    }
  ],
  "bar": {
    "judul": "Pengiriman per Pengirim",
    "tb": "pengirim",
    "per": "nama",
    "jumlah": "#n_pengiriman_pengirim",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "pengiriman",
    "tgl": "tgl",
    "kolom": [
      "nomor",
      "tgl",
      "nama",
      "#total_pengiriman"
    ]
  },
  "alur": {
    "judul": "Satu alur dari data ke laporan",
    "teks": "Setiap catatan dibuat sekali, lalu dipakai oleh cetak, laporan, dan dashboard.",
    "langkah": [
      [
        "Pengirim",
        "Data acuan aplikasi."
      ],
      [
        "Pengiriman",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_pengirim-m_pengirim":"m_pengirim/m_pengirim/1","m_layanan-m_layanan":"m_layanan/m_layanan/1","m_pengiriman-m_pengiriman":"m_pengiriman/m_pengiriman/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master pengirim","ikon":"","nama":"Pengirim","singkat":"Pengirim","url":"m_pengirim-m_pengirim"},
    {"id":5,"parent_id":3,"deskripsi":"Data master layanan","ikon":"","nama":"Layanan","singkat":"Layanan","url":"m_layanan-m_layanan"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"cart","slot":4,"nama":"Pengiriman","singkat":"Pengiriman","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan pengiriman","ikon":"","nama":"Pengiriman","singkat":"Pengiriman","url":"m_pengiriman-m_pengiriman"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Pengiriman per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per pengirim","ikon":"","nama":"Rekap Pengiriman per Pengirim","singkat":"Pengiriman per","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
