/* Konfigurasi Penelitian dan PkM (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: penelitian-pkm.data.js. */
var appInfo = {
  "nama": "Penelitian dan PkM",
  "organisasi": "LPPM Contoh",
  "deskripsi": "Skema hibah, peneliti, proposal, dan dana yang diajukan.",
  "prefix": "penelitianpkm",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 16, Bandung",
      "Telp 022-0000-1105 | penelitianpkm@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "LPPM Contoh",
    "email": "penelitianpkm@example.com",
    "telepon": "0812-0000-1105",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_skema": {"tb":"skema","judul":"Skema","sub":"Data master skema","cols":["kode","nama","status"]},
  "m_peneliti": {"tb":"peneliti","judul":"Peneliti","sub":"Data master peneliti","cols":["kode","nama","skema_id","telepon","alamat","#n_proposal_peneliti"]},
  "m_proposal": {"tb":"proposal","judul":"Proposal","sub":"Catatan proposal","cols":["nomor","tgl","nama","peneliti_id","jenis","status"],"alur":["Diajukan","Direview","Disetujui"]}
};

var appHitung = {
  "n_proposal_peneliti": {"tb":"peneliti","t":"Proposal","fmt":"angka","n":"proposal"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Proposal","tb":"proposal","meta":["nama","peneliti_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Penelitian dan PkM."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Proposal per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"proposal","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Dana","dana"]],"chip":"status"},
  "rekap": {"judul":"Rekap Proposal per Peneliti","sub":"Jumlah per peneliti","tb":"proposal","per":"peneliti_id","pJudul":"Peneliti","kolom":[["Jumlah"],["Dana","dana"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Proposal",
  "tunggu": "Diajukan",
  "tungguTeks": "belum direview",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = penelitian-pkm). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "penelitian-pkm/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"penelitian-pkm/1/scene",
      "art": "edu",
      "judul": "Penelitian dan PkM",
      "teks": "Skema hibah, peneliti, proposal, dan dana yang diajukan.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Proposal",
          "m_proposal-m_proposal"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"penelitian-pkm/2/scene",
      "art": "struk",
      "pill": "Proposal",
      "judul": "Dari diajukan sampai disetujui",
      "teks": "Catat proposal sekali, pantau di dashboard. Saat ini {tunggu} proposal berstatus diajukan.",
      "tombol": [
        [
          "Proposal",
          "m_proposal-m_proposal"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"penelitian-pkm/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{skema} data skema dan {proposal} proposal tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Skema",
          "m_skema-m_skema"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Skema",
      "icon": "database",
      "tb": "skema"
    },
    {
      "nama": "Jumlah Peneliti",
      "icon": "person",
      "tb": "peneliti"
    },
    {
      "nama": "Jumlah Proposal",
      "icon": "struk",
      "tb": "proposal"
    },
    {
      "nama": "Total Dana",
      "icon": "koin",
      "tb": "proposal",
      "jumlah": "dana"
    }
  ],
  "kpi2": [
    {
      "nama": "Proposal Diajukan",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Proposal Direview",
      "icon": "process",
      "tb": "proposal",
      "saring": {
        "status": "Direview"
      }
    },
    {
      "nama": "Proposal Disetujui",
      "icon": "check",
      "tb": "proposal",
      "saring": {
        "status": "Disetujui"
      }
    }
  ],
  "bar": {
    "judul": "Proposal per Peneliti",
    "tb": "peneliti",
    "per": "nama",
    "jumlah": "#n_proposal_peneliti",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "proposal",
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
        "Skema",
        "Data acuan aplikasi."
      ],
      [
        "Proposal",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_skema-m_skema":"m_skema/m_skema/1","m_peneliti-m_peneliti":"m_peneliti/m_peneliti/1","m_proposal-m_proposal":"m_proposal/m_proposal/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master skema","ikon":"","nama":"Skema","singkat":"Skema","url":"m_skema-m_skema"},
    {"id":5,"parent_id":3,"deskripsi":"Data master peneliti","ikon":"","nama":"Peneliti","singkat":"Peneliti","url":"m_peneliti-m_peneliti"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"edu","slot":4,"nama":"Proposal","singkat":"Proposal","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan proposal","ikon":"","nama":"Proposal","singkat":"Proposal","url":"m_proposal-m_proposal"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Proposal per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per peneliti","ikon":"","nama":"Rekap Proposal per Peneliti","singkat":"Proposal per P","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
