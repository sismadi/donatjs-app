/* Konfigurasi Email Marketing dan Newsletter (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: email-marketing.data.js. */
var appInfo = {
  "nama": "Email Marketing dan Newsletter",
  "organisasi": "Tim Pemasaran",
  "deskripsi": "Daftar kontak, kampanye, dan penerima. Pengiriman email butuh layanan eksternal; di sini hanya perencanaan.",
  "prefix": "emailmarketing",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 27, Bandung",
      "Telp 022-0000-1116 | emailmarketing@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Tim Pemasaran",
    "email": "emailmarketing@example.com",
    "telepon": "0812-0000-1116",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_daftar": {"tb":"daftar","judul":"Daftar","sub":"Data master daftar","cols":["kode","nama","status","#n_kampanye_daftar"]},
  "m_kampanye": {"tb":"kampanye","judul":"Kampanye","sub":"Catatan kampanye","cols":["nomor","tgl","nama","penulis","daftar_id","status"],"alur":["Draf","Terjadwal","Terkirim"],"anak":[{"tb":"penerima","cols":["tgl","oleh","isi"]}]}
};

var appHitung = {
  "n_kampanye_daftar": {"tb":"daftar","t":"Kampanye","fmt":"angka","n":"kampanye"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Kampanye","tb":"kampanye","meta":["nama","penulis","daftar_id"],"catatan":["Dokumen ini dicetak dari aplikasi Email Marketing dan Newsletter."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"penerima","cols":["tgl","oleh","isi"]},"ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Kampanye per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"kampanye","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"]],"chip":"status"},
  "rekap": {"judul":"Rekap Kampanye per Daftar","sub":"Jumlah per daftar","tb":"kampanye","per":"daftar_id","pJudul":"Daftar","kolom":[["Jumlah"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Kampanye",
  "tunggu": "Draf",
  "tungguTeks": "belum terjadwal",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = email-marketing). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "email-marketing/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"email-marketing/1/scene",
      "art": "envelope",
      "judul": "Email Marketing dan Newsletter",
      "teks": "Daftar kontak, kampanye, dan penerima. Pengiriman email butuh layanan eksternal; di sini hanya perencanaan.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Kampanye",
          "m_kampanye-m_kampanye"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"email-marketing/2/scene",
      "art": "struk",
      "pill": "Kampanye",
      "judul": "Dari draf sampai terkirim",
      "teks": "Catat kampanye sekali, pantau di dashboard. Saat ini {tunggu} kampanye berstatus draf.",
      "tombol": [
        [
          "Kampanye",
          "m_kampanye-m_kampanye"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"email-marketing/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{daftar} data daftar dan {kampanye} kampanye tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Daftar",
          "m_daftar-m_daftar"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Daftar",
      "icon": "database",
      "tb": "daftar"
    },
    {
      "nama": "Jumlah Kampanye",
      "icon": "struk",
      "tb": "kampanye"
    }
  ],
  "kpi2": [
    {
      "nama": "Kampanye Draf",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Kampanye Terjadwal",
      "icon": "process",
      "tb": "kampanye",
      "saring": {
        "status": "Terjadwal"
      }
    },
    {
      "nama": "Kampanye Terkirim",
      "icon": "check",
      "tb": "kampanye",
      "saring": {
        "status": "Terkirim"
      }
    }
  ],
  "bar": {
    "judul": "Kampanye per Daftar",
    "tb": "daftar",
    "per": "nama",
    "jumlah": "#n_kampanye_daftar",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "kampanye",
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
        "Daftar",
        "Data acuan aplikasi."
      ],
      [
        "Kampanye",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_daftar-m_daftar":"m_daftar/m_daftar/1","m_kampanye-m_kampanye":"m_kampanye/m_kampanye/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master daftar","ikon":"","nama":"Daftar","singkat":"Daftar","url":"m_daftar-m_daftar"},
    {"id":5,"parent_id":0,"deskripsi":"","ikon":"envelope","slot":4,"nama":"Kampanye","singkat":"Kampanye","url":""},
    {"id":6,"parent_id":5,"deskripsi":"Catatan kampanye","ikon":"","nama":"Kampanye","singkat":"Kampanye","url":"m_kampanye-m_kampanye"},
    {"id":7,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":8,"parent_id":7,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Kampanye per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":9,"parent_id":7,"deskripsi":"Jumlah per daftar","ikon":"","nama":"Rekap Kampanye per Daftar","singkat":"Kampanye per D","url":"lap-rekap"},
    {"id":10,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
