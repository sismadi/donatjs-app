/* Konfigurasi Pengaduan Masyarakat (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: pengaduan.data.js. */
var appInfo = {
  "nama": "Pengaduan Masyarakat",
  "organisasi": "Pemerintah Desa Contoh",
  "deskripsi": "Terima pengaduan warga, tindak lanjut petugas, dan rekap per kategori.",
  "prefix": "pengaduan",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 43, Bandung",
      "Telp 022-0000-1042 | pengaduan@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Pemerintah Desa Contoh",
    "email": "pengaduan@example.com",
    "telepon": "0812-0000-1042",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_kategori": {"tb":"kategori","judul":"Kategori","sub":"Data master kategori","cols":["kode","nama","status","#n_pengaduan_kategori"]},
  "m_pengaduan": {"tb":"pengaduan","judul":"Pengaduan","sub":"Catatan pengaduan","cols":["nomor","tgl","nama","pengaju","kategori_id","status"],"alur":["Masuk","Diproses","Selesai"],"anak":[{"tb":"tindak_pengaduan","cols":["tgl","nama","petugas"]}]}
};

var appHitung = {
  "n_pengaduan_kategori": {"tb":"kategori","t":"Pengaduan","fmt":"angka","n":"pengaduan"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Pengaduan","tb":"pengaduan","meta":["nama","pengaju","kategori_id"],"catatan":["Dokumen ini dicetak dari aplikasi Pengaduan Masyarakat."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"tindak_pengaduan","cols":["tgl","nama","petugas"]},"ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Pengaduan per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"pengaduan","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"]],"chip":"status"},
  "rekap": {"judul":"Rekap Pengaduan per Kategori","sub":"Jumlah per kategori","tb":"pengaduan","per":"kategori_id","pJudul":"Kategori","kolom":[["Jumlah"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Pengaduan",
  "tunggu": "Masuk",
  "tungguTeks": "belum ditangani",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = pengaduan). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "pengaduan/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"pengaduan/1/scene",
      "art": "bel",
      "judul": "Pengaduan Masyarakat",
      "teks": "Terima pengaduan warga, tindak lanjut petugas, dan rekap per kategori.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Pengaduan",
          "m_pengaduan-m_pengaduan"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"pengaduan/2/scene",
      "art": "struk",
      "pill": "Pengaduan",
      "judul": "Dari masuk sampai selesai",
      "teks": "Catat pengaduan sekali, pantau di dashboard. Saat ini {tunggu} pengaduan berstatus masuk.",
      "tombol": [
        [
          "Pengaduan",
          "m_pengaduan-m_pengaduan"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"pengaduan/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{kategori} data kategori dan {pengaduan} pengaduan tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Kategori",
          "m_kategori-m_kategori"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Kategori",
      "icon": "database",
      "tb": "kategori"
    },
    {
      "nama": "Jumlah Pengaduan",
      "icon": "struk",
      "tb": "pengaduan"
    }
  ],
  "kpi2": [
    {
      "nama": "Pengaduan Masuk",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Pengaduan Diproses",
      "icon": "process",
      "tb": "pengaduan",
      "saring": {
        "status": "Diproses"
      }
    },
    {
      "nama": "Pengaduan Selesai",
      "icon": "check",
      "tb": "pengaduan",
      "saring": {
        "status": "Selesai"
      }
    }
  ],
  "bar": {
    "judul": "Pengaduan per Kategori",
    "tb": "kategori",
    "per": "nama",
    "jumlah": "#n_pengaduan_kategori",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "pengaduan",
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
        "Kategori",
        "Data acuan aplikasi."
      ],
      [
        "Pengaduan",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_kategori-m_kategori":"m_kategori/m_kategori/1","m_pengaduan-m_pengaduan":"m_pengaduan/m_pengaduan/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master kategori","ikon":"","nama":"Kategori","singkat":"Kategori","url":"m_kategori-m_kategori"},
    {"id":5,"parent_id":0,"deskripsi":"","ikon":"bel","slot":4,"nama":"Pengaduan","singkat":"Pengaduan","url":""},
    {"id":6,"parent_id":5,"deskripsi":"Catatan pengaduan","ikon":"","nama":"Pengaduan","singkat":"Pengaduan","url":"m_pengaduan-m_pengaduan"},
    {"id":7,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":8,"parent_id":7,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Pengaduan per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":9,"parent_id":7,"deskripsi":"Jumlah per kategori","ikon":"","nama":"Rekap Pengaduan per Kategori","singkat":"Pengaduan per ","url":"lap-rekap"},
    {"id":10,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
