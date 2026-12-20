/* Konfigurasi Pajak Online (Pencatat) (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: pajak-online.data.js. */
var appInfo = {
  "nama": "Pajak Online (Pencatat)",
  "organisasi": "Wajib Pajak Contoh",
  "deskripsi": "Jenis pajak, wajib pajak, dan setoran tercatat. Perhitungan, e-filing, dan regulasi pajak tidak dimodelkan.",
  "prefix": "pajakonline",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 46, Bandung",
      "Telp 022-0000-1045 | pajakonline@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Wajib Pajak Contoh",
    "email": "pajakonline@example.com",
    "telepon": "0812-0000-1045",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_jenis": {"tb":"jenis","judul":"Jenis","sub":"Data master jenis","cols":["kode","nama","status"]},
  "m_wajib": {"tb":"wajib","judul":"Wajib","sub":"Data master wajib","cols":["kode","nama","jenis_id","telepon","alamat","#n_setoran_wajib"]},
  "m_setoran": {"tb":"setoran","judul":"Setoran","sub":"Catatan setoran","cols":["nomor","tgl","nama","wajib_id","jenis","status"],"alur":["Dicatat","Disetor"]}
};

var appHitung = {
  "n_setoran_wajib": {"tb":"wajib","t":"Setoran","fmt":"angka","n":"setoran"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Setoran","tb":"setoran","meta":["nama","wajib_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Pajak Online (Pencatat)."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Setoran per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"setoran","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Nominal","nominal"]],"chip":"status"},
  "rekap": {"judul":"Rekap Setoran per Wajib","sub":"Jumlah per wajib","tb":"setoran","per":"wajib_id","pJudul":"Wajib","kolom":[["Jumlah"],["Nominal","nominal"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Setoran",
  "tunggu": "Dicatat",
  "tungguTeks": "belum disetor",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = pajak-online). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "pajak-online/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"pajak-online/1/scene",
      "art": "persen",
      "judul": "Pajak Online (Pencatat)",
      "teks": "Jenis pajak, wajib pajak, dan setoran tercatat. Perhitungan, e-filing, dan regulasi pajak tidak dimodelkan.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Setoran",
          "m_setoran-m_setoran"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"pajak-online/2/scene",
      "art": "struk",
      "pill": "Setoran",
      "judul": "Dari dicatat sampai disetor",
      "teks": "Catat setoran sekali, pantau di dashboard. Saat ini {tunggu} setoran berstatus dicatat.",
      "tombol": [
        [
          "Setoran",
          "m_setoran-m_setoran"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"pajak-online/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{jenis} data jenis dan {setoran} setoran tercatat. Rekap dibaca dari data yang sama.",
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
      "nama": "Jumlah Wajib",
      "icon": "person",
      "tb": "wajib"
    },
    {
      "nama": "Jumlah Setoran",
      "icon": "struk",
      "tb": "setoran"
    },
    {
      "nama": "Total Nominal",
      "icon": "koin",
      "tb": "setoran",
      "jumlah": "nominal"
    }
  ],
  "kpi2": [
    {
      "nama": "Setoran Dicatat",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Setoran Disetor",
      "icon": "process",
      "tb": "setoran",
      "saring": {
        "status": "Disetor"
      }
    }
  ],
  "bar": {
    "judul": "Setoran per Wajib",
    "tb": "wajib",
    "per": "nama",
    "jumlah": "#n_setoran_wajib",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "setoran",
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
        "Setoran",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_jenis-m_jenis":"m_jenis/m_jenis/1","m_wajib-m_wajib":"m_wajib/m_wajib/1","m_setoran-m_setoran":"m_setoran/m_setoran/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master jenis","ikon":"","nama":"Jenis","singkat":"Jenis","url":"m_jenis-m_jenis"},
    {"id":5,"parent_id":3,"deskripsi":"Data master wajib","ikon":"","nama":"Wajib","singkat":"Wajib","url":"m_wajib-m_wajib"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"persen","slot":4,"nama":"Setoran","singkat":"Setoran","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan setoran","ikon":"","nama":"Setoran","singkat":"Setoran","url":"m_setoran-m_setoran"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Setoran per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per wajib","ikon":"","nama":"Rekap Setoran per Wajib","singkat":"Setoran per Wa","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
