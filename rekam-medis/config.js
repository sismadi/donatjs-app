/* Konfigurasi Rekam Medis Elektronik (Pencatat) (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: rekam-medis.data.js. */
var appInfo = {
  "nama": "Rekam Medis Elektronik (Pencatat)",
  "organisasi": "Klinik Contoh",
  "deskripsi": "Pasien per poli, kunjungan, dan tindakan berbiaya. Privasi dan regulasi data kesehatan belum diterapkan: tanpa login atau enkripsi, jangan isi data nyata. Data contoh fiktif.",
  "prefix": "rekammedis",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 36, Bandung",
      "Telp 022-0000-1035 | rekammedis@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Klinik Contoh",
    "email": "rekammedis@example.com",
    "telepon": "0812-0000-1035",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_poli": {"tb":"poli","judul":"Poli","sub":"Data master poli","cols":["kode","nama","status"]},
  "m_pasien": {"tb":"pasien","judul":"Pasien","sub":"Data master pasien","cols":["kode","nama","poli_id","telepon","alamat","#n_kunjungan_pasien"]},
  "m_kunjungan": {"tb":"kunjungan","judul":"Kunjungan","sub":"Catatan kunjungan","cols":["nomor","tgl","nama","pasien_id","jenis","#total_kunjungan","status"],"alur":["Dicatat","Dibayar"],"anak":[{"tb":"tindakan","cols":["nama","jumlah","harga","#jml_tindakan"]}]}
};

var appHitung = {
  "jml_tindakan": {"tb":"tindakan","t":"Subtotal","kali":["jumlah","harga"]},
  "total_kunjungan": {"tb":"kunjungan","t":"Total","jumlah":{"tb":"tindakan","kol":"#jml_tindakan"}},
  "n_kunjungan_pasien": {"tb":"pasien","t":"Kunjungan","fmt":"angka","n":"kunjungan"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Kunjungan","tb":"kunjungan","meta":["nama","pasien_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Rekam Medis Elektronik (Pencatat)."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"tindakan","cols":["nama","jumlah","harga","#jml_tindakan"]},"ringkas":["#total_kunjungan"],"terbilang":"#total_kunjungan","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Kunjungan per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"kunjungan","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Total","#total_kunjungan"]],"chip":"status"},
  "rekap": {"judul":"Rekap Kunjungan per Pasien","sub":"Jumlah per pasien","tb":"kunjungan","per":"pasien_id","pJudul":"Pasien","kolom":[["Jumlah"],["Total","#total_kunjungan"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Kunjungan",
  "tunggu": "Dicatat",
  "tungguTeks": "belum dibayar",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = rekam-medis). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "rekam-medis/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"rekam-medis/1/scene",
      "art": "process",
      "judul": "Rekam Medis Elektronik (Pencatat)",
      "teks": "Pasien per poli, kunjungan, dan tindakan berbiaya. Privasi dan regulasi data kesehatan belum diterapkan: tanpa login atau enkripsi, jangan isi data nyata. Data contoh fiktif.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Kunjungan",
          "m_kunjungan-m_kunjungan"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"rekam-medis/2/scene",
      "art": "struk",
      "pill": "Kunjungan",
      "judul": "Dari dicatat sampai dibayar",
      "teks": "Catat kunjungan sekali, pantau di dashboard. Saat ini {tunggu} kunjungan berstatus dicatat.",
      "tombol": [
        [
          "Kunjungan",
          "m_kunjungan-m_kunjungan"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"rekam-medis/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{poli} data poli dan {kunjungan} kunjungan tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Poli",
          "m_poli-m_poli"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Poli",
      "icon": "database",
      "tb": "poli"
    },
    {
      "nama": "Jumlah Pasien",
      "icon": "person",
      "tb": "pasien"
    },
    {
      "nama": "Jumlah Kunjungan",
      "icon": "struk",
      "tb": "kunjungan"
    },
    {
      "nama": "Total Kunjungan",
      "icon": "koin",
      "tb": "kunjungan",
      "jumlah": "#total_kunjungan"
    }
  ],
  "kpi2": [
    {
      "nama": "Kunjungan Dicatat",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Kunjungan Dibayar",
      "icon": "process",
      "tb": "kunjungan",
      "saring": {
        "status": "Dibayar"
      }
    }
  ],
  "bar": {
    "judul": "Kunjungan per Pasien",
    "tb": "pasien",
    "per": "nama",
    "jumlah": "#n_kunjungan_pasien",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "kunjungan",
    "tgl": "tgl",
    "kolom": [
      "nomor",
      "tgl",
      "nama",
      "#total_kunjungan"
    ]
  },
  "alur": {
    "judul": "Satu alur dari data ke laporan",
    "teks": "Setiap catatan dibuat sekali, lalu dipakai oleh cetak, laporan, dan dashboard.",
    "langkah": [
      [
        "Poli",
        "Data acuan aplikasi."
      ],
      [
        "Kunjungan",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_poli-m_poli":"m_poli/m_poli/1","m_pasien-m_pasien":"m_pasien/m_pasien/1","m_kunjungan-m_kunjungan":"m_kunjungan/m_kunjungan/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master poli","ikon":"","nama":"Poli","singkat":"Poli","url":"m_poli-m_poli"},
    {"id":5,"parent_id":3,"deskripsi":"Data master pasien","ikon":"","nama":"Pasien","singkat":"Pasien","url":"m_pasien-m_pasien"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"process","slot":4,"nama":"Kunjungan","singkat":"Kunjungan","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan kunjungan","ikon":"","nama":"Kunjungan","singkat":"Kunjungan","url":"m_kunjungan-m_kunjungan"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Kunjungan per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per pasien","ikon":"","nama":"Rekap Kunjungan per Pasien","singkat":"Kunjungan per ","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
