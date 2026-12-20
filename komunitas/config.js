/* Konfigurasi Manajemen Komunitas (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: komunitas.data.js. */
var appInfo = {
  "nama": "Manajemen Komunitas",
  "organisasi": "Komunitas Contoh",
  "deskripsi": "Anggota per kelompok, kegiatan komunitas, dan biaya kegiatan.",
  "prefix": "komunitas",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 66, Bandung",
      "Telp 022-0000-1065 | komunitas@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Komunitas Contoh",
    "email": "komunitas@example.com",
    "telepon": "0812-0000-1065",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_kelompok": {"tb":"kelompok","judul":"Kelompok","sub":"Data master kelompok","cols":["kode","nama","status"]},
  "m_anggota": {"tb":"anggota","judul":"Anggota","sub":"Data master anggota","cols":["kode","nama","kelompok_id","telepon","alamat","#n_kegiatan_anggota"]},
  "m_kegiatan": {"tb":"kegiatan","judul":"Kegiatan","sub":"Catatan kegiatan","cols":["nomor","tgl","nama","anggota_id","jenis","status"],"alur":["Dicatat","Diverifikasi"]}
};

var appHitung = {
  "n_kegiatan_anggota": {"tb":"anggota","t":"Kegiatan","fmt":"angka","n":"kegiatan"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Kegiatan","tb":"kegiatan","meta":["nama","anggota_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Manajemen Komunitas."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Kegiatan per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"kegiatan","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Biaya","biaya"]],"chip":"status"},
  "rekap": {"judul":"Rekap Kegiatan per Anggota","sub":"Jumlah per anggota","tb":"kegiatan","per":"anggota_id","pJudul":"Anggota","kolom":[["Jumlah"],["Biaya","biaya"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Kegiatan",
  "tunggu": "Dicatat",
  "tungguTeks": "belum diverifikasi",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = komunitas). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "komunitas/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"komunitas/1/scene",
      "art": "person",
      "judul": "Manajemen Komunitas",
      "teks": "Anggota per kelompok, kegiatan komunitas, dan biaya kegiatan.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Kegiatan",
          "m_kegiatan-m_kegiatan"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"komunitas/2/scene",
      "art": "struk",
      "pill": "Kegiatan",
      "judul": "Dari dicatat sampai diverifikasi",
      "teks": "Catat kegiatan sekali, pantau di dashboard. Saat ini {tunggu} kegiatan berstatus dicatat.",
      "tombol": [
        [
          "Kegiatan",
          "m_kegiatan-m_kegiatan"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"komunitas/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{kelompok} data kelompok dan {kegiatan} kegiatan tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Kelompok",
          "m_kelompok-m_kelompok"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Kelompok",
      "icon": "database",
      "tb": "kelompok"
    },
    {
      "nama": "Jumlah Anggota",
      "icon": "person",
      "tb": "anggota"
    },
    {
      "nama": "Jumlah Kegiatan",
      "icon": "struk",
      "tb": "kegiatan"
    },
    {
      "nama": "Total Biaya",
      "icon": "koin",
      "tb": "kegiatan",
      "jumlah": "biaya"
    }
  ],
  "kpi2": [
    {
      "nama": "Kegiatan Dicatat",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Kegiatan Diverifikasi",
      "icon": "process",
      "tb": "kegiatan",
      "saring": {
        "status": "Diverifikasi"
      }
    }
  ],
  "bar": {
    "judul": "Kegiatan per Anggota",
    "tb": "anggota",
    "per": "nama",
    "jumlah": "#n_kegiatan_anggota",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "kegiatan",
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
        "Kelompok",
        "Data acuan aplikasi."
      ],
      [
        "Kegiatan",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_kelompok-m_kelompok":"m_kelompok/m_kelompok/1","m_anggota-m_anggota":"m_anggota/m_anggota/1","m_kegiatan-m_kegiatan":"m_kegiatan/m_kegiatan/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master kelompok","ikon":"","nama":"Kelompok","singkat":"Kelompok","url":"m_kelompok-m_kelompok"},
    {"id":5,"parent_id":3,"deskripsi":"Data master anggota","ikon":"","nama":"Anggota","singkat":"Anggota","url":"m_anggota-m_anggota"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"person","slot":4,"nama":"Kegiatan","singkat":"Kegiatan","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan kegiatan","ikon":"","nama":"Kegiatan","singkat":"Kegiatan","url":"m_kegiatan-m_kegiatan"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Kegiatan per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per anggota","ikon":"","nama":"Rekap Kegiatan per Anggota","singkat":"Kegiatan per A","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
