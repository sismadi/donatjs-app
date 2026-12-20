/* Konfigurasi Fleet Management (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: fleet-management.data.js. */
var appInfo = {
  "nama": "Fleet Management",
  "organisasi": "Armada Contoh",
  "deskripsi": "Kendaraan per jenis, perjalanan, servis, dan biaya. Pelacakan GPS belum ada.",
  "prefix": "fleetmanagement",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 52, Bandung",
      "Telp 022-0000-1051 | fleetmanagement@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Armada Contoh",
    "email": "fleetmanagement@example.com",
    "telepon": "0812-0000-1051",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_jenis": {"tb":"jenis","judul":"Jenis","sub":"Data master jenis","cols":["kode","nama","status"]},
  "m_kendaraan": {"tb":"kendaraan","judul":"Kendaraan","sub":"Data master kendaraan","cols":["kode","nama","jenis_id","lokasi","status","#n_perjalanan_kendaraan"]},
  "m_perjalanan": {"tb":"perjalanan","judul":"Perjalanan","sub":"Catatan perjalanan","cols":["nomor","tgl","nama","kendaraan_id","jenis","status"],"alur":["Direncanakan","Berjalan","Selesai"]}
};

var appHitung = {
  "n_perjalanan_kendaraan": {"tb":"kendaraan","t":"Perjalanan","fmt":"angka","n":"perjalanan"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Perjalanan","tb":"perjalanan","meta":["nama","kendaraan_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Fleet Management."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Perjalanan per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"perjalanan","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Biaya","biaya"]],"chip":"status"},
  "rekap": {"judul":"Rekap Perjalanan per Kendaraan","sub":"Jumlah per kendaraan","tb":"perjalanan","per":"kendaraan_id","pJudul":"Kendaraan","kolom":[["Jumlah"],["Biaya","biaya"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Perjalanan",
  "tunggu": "Direncanakan",
  "tungguTeks": "belum dikerjakan",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = fleet-management). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "fleet-management/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"fleet-management/1/scene",
      "art": "geo",
      "judul": "Fleet Management",
      "teks": "Kendaraan per jenis, perjalanan, servis, dan biaya. Pelacakan GPS belum ada.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Perjalanan",
          "m_perjalanan-m_perjalanan"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"fleet-management/2/scene",
      "art": "struk",
      "pill": "Perjalanan",
      "judul": "Dari direncanakan sampai selesai",
      "teks": "Catat perjalanan sekali, pantau di dashboard. Saat ini {tunggu} perjalanan berstatus direncanakan.",
      "tombol": [
        [
          "Perjalanan",
          "m_perjalanan-m_perjalanan"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"fleet-management/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{jenis} data jenis dan {perjalanan} perjalanan tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Jenis",
          "m_jenis-m_jenis"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Jenis",
      "icon": "database",
      "tb": "jenis"
    },
    {
      "nama": "Jumlah Kendaraan",
      "icon": "person",
      "tb": "kendaraan"
    },
    {
      "nama": "Jumlah Perjalanan",
      "icon": "struk",
      "tb": "perjalanan"
    },
    {
      "nama": "Total Biaya",
      "icon": "koin",
      "tb": "perjalanan",
      "jumlah": "biaya"
    }
  ],
  "kpi2": [
    {
      "nama": "Perjalanan Direncanakan",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Perjalanan Berjalan",
      "icon": "process",
      "tb": "perjalanan",
      "saring": {
        "status": "Berjalan"
      }
    },
    {
      "nama": "Perjalanan Selesai",
      "icon": "check",
      "tb": "perjalanan",
      "saring": {
        "status": "Selesai"
      }
    }
  ],
  "bar": {
    "judul": "Perjalanan per Kendaraan",
    "tb": "kendaraan",
    "per": "nama",
    "jumlah": "#n_perjalanan_kendaraan",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "perjalanan",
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
        "Jenis",
        "Data acuan aplikasi."
      ],
      [
        "Perjalanan",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_jenis-m_jenis":"m_jenis/m_jenis/1","m_kendaraan-m_kendaraan":"m_kendaraan/m_kendaraan/1","m_perjalanan-m_perjalanan":"m_perjalanan/m_perjalanan/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master jenis","ikon":"","nama":"Jenis","singkat":"Jenis","url":"m_jenis-m_jenis"},
    {"id":5,"parent_id":3,"deskripsi":"Data master kendaraan","ikon":"","nama":"Kendaraan","singkat":"Kendaraan","url":"m_kendaraan-m_kendaraan"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"geo","slot":4,"nama":"Perjalanan","singkat":"Perjalanan","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan perjalanan","ikon":"","nama":"Perjalanan","singkat":"Perjalanan","url":"m_perjalanan-m_perjalanan"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Perjalanan per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per kendaraan","ikon":"","nama":"Rekap Perjalanan per Kendaraan","singkat":"Perjalanan per","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
