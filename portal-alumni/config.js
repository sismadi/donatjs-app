/* Konfigurasi Portal Alumni (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: portal-alumni.data.js. */
var appInfo = {
  "nama": "Portal Alumni",
  "organisasi": "Kampus Contoh",
  "deskripsi": "Data alumni per angkatan, kegiatan, donasi, dan mentoring.",
  "prefix": "portalalumni",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 33, Bandung",
      "Telp 022-0000-1032 | portalalumni@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Kampus Contoh",
    "email": "portalalumni@example.com",
    "telepon": "0812-0000-1032",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_angkatan": {"tb":"angkatan","judul":"Angkatan","sub":"Data master angkatan","cols":["kode","nama","status"]},
  "m_alumni": {"tb":"alumni","judul":"Alumni","sub":"Data master alumni","cols":["kode","nama","angkatan_id","telepon","alamat","#n_kontribusi_alumni"]},
  "m_kontribusi": {"tb":"kontribusi","judul":"Kontribusi","sub":"Catatan kontribusi","cols":["nomor","tgl","nama","alumni_id","jenis","status"],"alur":["Dicatat","Diverifikasi"]}
};

var appHitung = {
  "n_kontribusi_alumni": {"tb":"alumni","t":"Kontribusi","fmt":"angka","n":"kontribusi"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Kontribusi","tb":"kontribusi","meta":["nama","alumni_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Portal Alumni."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Kontribusi per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"kontribusi","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Nominal","nominal"]],"chip":"status"},
  "rekap": {"judul":"Rekap Kontribusi per Alumni","sub":"Jumlah per alumni","tb":"kontribusi","per":"alumni_id","pJudul":"Alumni","kolom":[["Jumlah"],["Nominal","nominal"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Kontribusi",
  "tunggu": "Dicatat",
  "tungguTeks": "belum diverifikasi",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = portal-alumni). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "portal-alumni/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"portal-alumni/1/scene",
      "art": "person",
      "judul": "Portal Alumni",
      "teks": "Data alumni per angkatan, kegiatan, donasi, dan mentoring.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Kontribusi",
          "m_kontribusi-m_kontribusi"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"portal-alumni/2/scene",
      "art": "struk",
      "pill": "Kontribusi",
      "judul": "Dari dicatat sampai diverifikasi",
      "teks": "Catat kontribusi sekali, pantau di dashboard. Saat ini {tunggu} kontribusi berstatus dicatat.",
      "tombol": [
        [
          "Kontribusi",
          "m_kontribusi-m_kontribusi"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"portal-alumni/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{angkatan} data angkatan dan {kontribusi} kontribusi tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Angkatan",
          "m_angkatan-m_angkatan"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Angkatan",
      "icon": "database",
      "tb": "angkatan"
    },
    {
      "nama": "Jumlah Alumni",
      "icon": "person",
      "tb": "alumni"
    },
    {
      "nama": "Jumlah Kontribusi",
      "icon": "struk",
      "tb": "kontribusi"
    },
    {
      "nama": "Total Nominal",
      "icon": "koin",
      "tb": "kontribusi",
      "jumlah": "nominal"
    }
  ],
  "kpi2": [
    {
      "nama": "Kontribusi Dicatat",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Kontribusi Diverifikasi",
      "icon": "process",
      "tb": "kontribusi",
      "saring": {
        "status": "Diverifikasi"
      }
    }
  ],
  "bar": {
    "judul": "Kontribusi per Alumni",
    "tb": "alumni",
    "per": "nama",
    "jumlah": "#n_kontribusi_alumni",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "kontribusi",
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
        "Angkatan",
        "Data acuan aplikasi."
      ],
      [
        "Kontribusi",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_angkatan-m_angkatan":"m_angkatan/m_angkatan/1","m_alumni-m_alumni":"m_alumni/m_alumni/1","m_kontribusi-m_kontribusi":"m_kontribusi/m_kontribusi/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master angkatan","ikon":"","nama":"Angkatan","singkat":"Angkatan","url":"m_angkatan-m_angkatan"},
    {"id":5,"parent_id":3,"deskripsi":"Data master alumni","ikon":"","nama":"Alumni","singkat":"Alumni","url":"m_alumni-m_alumni"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"person","slot":4,"nama":"Kontribusi","singkat":"Kontribusi","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan kontribusi","ikon":"","nama":"Kontribusi","singkat":"Kontribusi","url":"m_kontribusi-m_kontribusi"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Kontribusi per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per alumni","ikon":"","nama":"Rekap Kontribusi per Alumni","singkat":"Kontribusi per","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
