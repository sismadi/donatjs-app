/* Konfigurasi e-Faktur dan Pelaporan Pajak (Pencatat) (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: e-faktur.data.js. */
var appInfo = {
  "nama": "e-Faktur dan Pelaporan Pajak (Pencatat)",
  "organisasi": "Perusahaan Contoh",
  "deskripsi": "Faktur dengan rincian dan status terbit sampai dilaporkan. PPN, pelaporan ke DJP, dan ketentuan faktur pajak tidak dihitung; wajib divalidasi pihak berwenang.",
  "prefix": "efaktur",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 55, Bandung",
      "Telp 022-0000-1144 | efaktur@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Perusahaan Contoh",
    "email": "efaktur@example.com",
    "telepon": "0812-0000-1144",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_pelanggan": {"tb":"pelanggan","judul":"Pelanggan","sub":"Data master pelanggan","cols":["kode","nama","telepon","status","#n_faktur_pelanggan"]},
  "m_barang": {"tb":"barang","judul":"Barang","sub":"Data master barang","cols":["kode","nama","satuan","harga","status","#n_faktur_item_barang"]},
  "m_faktur": {"tb":"faktur","judul":"Faktur","sub":"Catatan faktur","cols":["nomor","tgl","nama","pelanggan_id","status","#total_faktur"],"alur":["Draft","Terbit","Dilaporkan"],"anak":[{"tb":"faktur_item","cols":["barang_id","jumlah","harga","#jml_faktur_item"]}]}
};

var appHitung = {
  "jml_faktur_item": {"tb":"faktur_item","t":"Subtotal","kali":["jumlah","harga"]},
  "total_faktur": {"tb":"faktur","t":"Total","jumlah":{"tb":"faktur_item","kol":"#jml_faktur_item"}},
  "n_faktur_pelanggan": {"tb":"pelanggan","t":"Faktur","fmt":"angka","n":"faktur"},
  "n_faktur_item_barang": {"tb":"barang","t":"Rincian faktur","fmt":"angka","n":"faktur_item"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Faktur","tb":"faktur","meta":["nama","pelanggan_id"],"catatan":["Dokumen ini dicetak dari aplikasi e-Faktur dan Pelaporan Pajak (Pencatat)."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"faktur_item","cols":["barang_id","jumlah","harga","#jml_faktur_item"]},"ringkas":["#total_faktur"],"terbilang":"#total_faktur","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Faktur per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"faktur","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Total","#total_faktur"]],"chip":"status"},
  "rekap": {"judul":"Rekap Faktur per Pelanggan","sub":"Jumlah per pelanggan","tb":"faktur","per":"pelanggan_id","pJudul":"Pelanggan","kolom":[["Jumlah"],["Total","#total_faktur"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Faktur",
  "tunggu": "Draft",
  "tungguTeks": "belum terbit",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = e-faktur). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "e-faktur/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"e-faktur/1/scene",
      "art": "struk",
      "judul": "e-Faktur dan Pelaporan Pajak (Pencatat)",
      "teks": "Faktur dengan rincian dan status terbit sampai dilaporkan. PPN, pelaporan ke DJP, dan ketentuan faktur pajak tidak dihitung; wajib divalidasi pihak berwenang.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Faktur",
          "m_faktur-m_faktur"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"e-faktur/2/scene",
      "art": "struk",
      "pill": "Faktur",
      "judul": "Dari draft sampai dilaporkan",
      "teks": "Catat faktur sekali, pantau di dashboard. Saat ini {tunggu} faktur berstatus draft.",
      "tombol": [
        [
          "Faktur",
          "m_faktur-m_faktur"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"e-faktur/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{pelanggan} data pelanggan dan {faktur} faktur tercatat. Rekap dibaca dari data yang sama.",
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
      "nama": "Jumlah Barang",
      "icon": "person",
      "tb": "barang"
    },
    {
      "nama": "Jumlah Faktur",
      "icon": "struk",
      "tb": "faktur"
    },
    {
      "nama": "Total Faktur",
      "icon": "koin",
      "tb": "faktur",
      "jumlah": "#total_faktur"
    }
  ],
  "kpi2": [
    {
      "nama": "Faktur Draft",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Faktur Terbit",
      "icon": "process",
      "tb": "faktur",
      "saring": {
        "status": "Terbit"
      }
    },
    {
      "nama": "Faktur Dilaporkan",
      "icon": "check",
      "tb": "faktur",
      "saring": {
        "status": "Dilaporkan"
      }
    }
  ],
  "bar": {
    "judul": "Faktur per Pelanggan",
    "tb": "pelanggan",
    "per": "nama",
    "jumlah": "#n_faktur_pelanggan",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "faktur",
    "tgl": "tgl",
    "kolom": [
      "nomor",
      "tgl",
      "nama",
      "#total_faktur"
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
        "Faktur",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_pelanggan-m_pelanggan":"m_pelanggan/m_pelanggan/1","m_barang-m_barang":"m_barang/m_barang/1","m_faktur-m_faktur":"m_faktur/m_faktur/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master pelanggan","ikon":"","nama":"Pelanggan","singkat":"Pelanggan","url":"m_pelanggan-m_pelanggan"},
    {"id":5,"parent_id":3,"deskripsi":"Data master barang","ikon":"","nama":"Barang","singkat":"Barang","url":"m_barang-m_barang"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"struk","slot":4,"nama":"Faktur","singkat":"Faktur","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan faktur","ikon":"","nama":"Faktur","singkat":"Faktur","url":"m_faktur-m_faktur"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Faktur per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per pelanggan","ikon":"","nama":"Rekap Faktur per Pelanggan","singkat":"Faktur per Pel","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
