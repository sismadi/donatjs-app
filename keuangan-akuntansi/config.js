/* Konfigurasi Keuangan dan Akuntansi (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: keuangan-akuntansi.data.js. */
var appInfo = {
  "nama": "Keuangan dan Akuntansi",
  "organisasi": "Usaha Contoh",
  "deskripsi": "Bagan akun, jurnal berpasangan debit dan kredit, dan selisih per jurnal. Laporan keuangan formal belum ada.",
  "prefix": "keuanganakuntansi",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 6, Bandung",
      "Telp 022-0000-1005 | keuanganakuntansi@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Usaha Contoh",
    "email": "keuanganakuntansi@example.com",
    "telepon": "0812-0000-1005",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_akun": {"tb":"akun","judul":"Akun","sub":"Data master akun","cols":["kode","nama","jenis","status","#n_jurnal_item_akun"]},
  "m_jurnal": {"tb":"jurnal","judul":"Jurnal","sub":"Catatan jurnal","cols":["nomor","tgl","nama","#debit","#kredit","#selisih","status"],"alur":["Draft","Posting"],"anak":[{"tb":"jurnal_item","cols":["akun_id","debit","kredit"]}]}
};

var appHitung = {
  "debit": {"tb":"jurnal","t":"Debit","jumlah":{"tb":"jurnal_item","kol":"debit"}},
  "kredit": {"tb":"jurnal","t":"Kredit","jumlah":{"tb":"jurnal_item","kol":"kredit"}},
  "selisih": {"tb":"jurnal","t":"Selisih","kurang":["#debit","#kredit"]},
  "n_jurnal_item_akun": {"tb":"akun","t":"Baris jurnal","fmt":"angka","n":"jurnal_item"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Jurnal","tb":"jurnal","meta":["nama"],"catatan":["Dokumen ini dicetak dari aplikasi Keuangan dan Akuntansi."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"jurnal_item","cols":["akun_id","debit","kredit"]},"ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Jurnal per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"jurnal","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Total","#debit"]],"chip":"status"},
  "rekap": {"judul":"Rekap Jurnal per Status","sub":"Jumlah per status","tb":"jurnal","per":"status","pJudul":"Status","kolom":[["Jumlah"],["Total","#debit"]]}
};

var appBeranda = {
  "istilah": "Jurnal",
  "tunggu": "Draft",
  "tungguTeks": "belum diposting",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = keuangan-akuntansi). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "keuangan-akuntansi/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"keuangan-akuntansi/1/scene",
      "art": "neraca",
      "judul": "Keuangan dan Akuntansi",
      "teks": "Bagan akun, jurnal berpasangan debit dan kredit, dan selisih per jurnal. Laporan keuangan formal belum ada.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Jurnal",
          "m_jurnal-m_jurnal"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"keuangan-akuntansi/2/scene",
      "art": "struk",
      "pill": "Jurnal",
      "judul": "Dari draft sampai posting",
      "teks": "Catat jurnal sekali, pantau di dashboard. Saat ini {tunggu} jurnal berstatus draft.",
      "tombol": [
        [
          "Jurnal",
          "m_jurnal-m_jurnal"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"keuangan-akuntansi/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{akun} data akun dan {jurnal} jurnal tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Akun",
          "m_akun-m_akun"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Akun",
      "icon": "database",
      "tb": "akun"
    },
    {
      "nama": "Jumlah Jurnal",
      "icon": "struk",
      "tb": "jurnal"
    },
    {
      "nama": "Total Jurnal",
      "icon": "koin",
      "tb": "jurnal",
      "jumlah": "#debit"
    }
  ],
  "kpi2": [
    {
      "nama": "Jurnal Draft",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Jurnal Posting",
      "icon": "process",
      "tb": "jurnal",
      "saring": {
        "status": "Posting"
      }
    }
  ],
  "bar": {
    "judul": "Baris jurnal per Akun",
    "tb": "akun",
    "per": "nama",
    "jumlah": "#n_jurnal_item_akun",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "jurnal",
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
        "Akun",
        "Data acuan aplikasi."
      ],
      [
        "Jurnal",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_akun-m_akun":"m_akun/m_akun/1","m_jurnal-m_jurnal":"m_jurnal/m_jurnal/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/1"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master akun","ikon":"","nama":"Akun","singkat":"Akun","url":"m_akun-m_akun"},
    {"id":5,"parent_id":0,"deskripsi":"","ikon":"neraca","slot":4,"nama":"Jurnal","singkat":"Jurnal","url":""},
    {"id":6,"parent_id":5,"deskripsi":"Catatan jurnal","ikon":"","nama":"Jurnal","singkat":"Jurnal","url":"m_jurnal-m_jurnal"},
    {"id":7,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":8,"parent_id":7,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Jurnal per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":9,"parent_id":7,"deskripsi":"Jumlah per status","ikon":"","nama":"Rekap Jurnal per Status","singkat":"Jurnal per Sta","url":"lap-rekap"},
    {"id":10,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
