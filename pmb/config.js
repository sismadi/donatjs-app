/* Konfigurasi Penerimaan Mahasiswa Baru (PMB) (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: pmb.data.js. */
var appInfo = {
  "nama": "Penerimaan Mahasiswa Baru (PMB)",
  "organisasi": "Kampus Contoh",
  "deskripsi": "Program studi, pendaftar, verifikasi berkas, dan jadwal tes seleksi.",
  "prefix": "pmb",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 27, Bandung",
      "Telp 022-0000-1026 | pmb@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Kampus Contoh",
    "email": "pmb@example.com",
    "telepon": "0812-0000-1026",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_prodi": {"tb":"prodi","judul":"Prodi","sub":"Data master prodi","cols":["kode","nama","status"]},
  "m_pendaftar": {"tb":"pendaftar","judul":"Pendaftar","sub":"Data master pendaftar","cols":["kode","nama","prodi_id","telepon","alamat","#n_pendaftaran_pendaftar"]},
  "m_pendaftaran": {"tb":"pendaftaran","judul":"Pendaftaran","sub":"Catatan pendaftaran","cols":["nomor","tgl","nama","pendaftar_id","jenis","status"],"alur":["Diajukan","Verifikasi","Diterima"]},
  "m_tes": {"tb":"tes","judul":"Tes seleksi","sub":"Catatan tes seleksi","cols":["nomor","tgl","nama","pendaftar_id","skor","status"],"alur":["Terjadwal","Selesai"]}
};

var appHitung = {
  "n_pendaftaran_pendaftar": {"tb":"pendaftar","t":"Pendaftaran","fmt":"angka","n":"pendaftaran"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Pendaftaran","tb":"pendaftaran","meta":["nama","pendaftar_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Penerimaan Mahasiswa Baru (PMB)."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]},
  "bukti_tes": {"judul":"Bukti Tes seleksi","tb":"tes","meta":["nama","pendaftar_id","skor"],"catatan":["Dokumen ini dicetak dari aplikasi Penerimaan Mahasiswa Baru (PMB)."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Pendaftaran per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"pendaftaran","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Biaya","biaya"]],"chip":"status"},
  "rekap": {"judul":"Rekap Pendaftaran per Pendaftar","sub":"Jumlah per pendaftar","tb":"pendaftaran","per":"pendaftar_id","pJudul":"Pendaftar","kolom":[["Jumlah"],["Biaya","biaya"]],"chip":"status"},
  "bulanan_tes": {"judul":"Tes seleksi per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"tes","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"]],"chip":"status"},
  "rekap_tes": {"judul":"Rekap Tes seleksi per Pendaftar","sub":"Jumlah per pendaftar","tb":"tes","per":"pendaftar_id","pJudul":"Pendaftar","kolom":[["Jumlah"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Pendaftaran",
  "tunggu": "Diajukan",
  "tungguTeks": "belum diverifikasi",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = pmb). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "pmb/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"pmb/1/scene",
      "art": "edu",
      "judul": "Penerimaan Mahasiswa Baru (PMB)",
      "teks": "Program studi, pendaftar, verifikasi berkas, dan jadwal tes seleksi.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Pendaftaran",
          "m_pendaftaran-m_pendaftaran"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"pmb/2/scene",
      "art": "struk",
      "pill": "Pendaftaran",
      "judul": "Dari diajukan sampai diterima",
      "teks": "Catat pendaftaran sekali, pantau di dashboard. Saat ini {tunggu} pendaftaran berstatus diajukan.",
      "tombol": [
        [
          "Pendaftaran",
          "m_pendaftaran-m_pendaftaran"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"pmb/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{prodi} data prodi dan {pendaftaran} pendaftaran tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Prodi",
          "m_prodi-m_prodi"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Prodi",
      "icon": "database",
      "tb": "prodi"
    },
    {
      "nama": "Jumlah Pendaftar",
      "icon": "person",
      "tb": "pendaftar"
    },
    {
      "nama": "Jumlah Pendaftaran",
      "icon": "struk",
      "tb": "pendaftaran"
    },
    {
      "nama": "Total Biaya",
      "icon": "koin",
      "tb": "pendaftaran",
      "jumlah": "biaya"
    }
  ],
  "kpi2": [
    {
      "nama": "Pendaftaran Diajukan",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Pendaftaran Verifikasi",
      "icon": "process",
      "tb": "pendaftaran",
      "saring": {
        "status": "Verifikasi"
      }
    },
    {
      "nama": "Pendaftaran Diterima",
      "icon": "check",
      "tb": "pendaftaran",
      "saring": {
        "status": "Diterima"
      }
    }
  ],
  "bar": {
    "judul": "Pendaftaran per Pendaftar",
    "tb": "pendaftar",
    "per": "nama",
    "jumlah": "#n_pendaftaran_pendaftar",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "pendaftaran",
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
        "Prodi",
        "Data acuan aplikasi."
      ],
      [
        "Pendaftaran",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_prodi-m_prodi":"m_prodi/m_prodi/1","m_pendaftar-m_pendaftar":"m_pendaftar/m_pendaftar/1","m_pendaftaran-m_pendaftaran":"m_pendaftaran/m_pendaftaran/1","m_tes-m_tes":"m_tes/m_tes/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua","lap-bulanan_tes":"lap/bulanan_tes/semua","lap-rekap_tes":"lap/rekap_tes/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master prodi","ikon":"","nama":"Prodi","singkat":"Prodi","url":"m_prodi-m_prodi"},
    {"id":5,"parent_id":3,"deskripsi":"Data master pendaftar","ikon":"","nama":"Pendaftar","singkat":"Pendaftar","url":"m_pendaftar-m_pendaftar"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"edu","slot":4,"nama":"Pendaftaran","singkat":"Pendaftara","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan pendaftaran","ikon":"","nama":"Pendaftaran","singkat":"Pendaftaran","url":"m_pendaftaran-m_pendaftaran"},
    {"id":8,"parent_id":6,"deskripsi":"Catatan tes seleksi","ikon":"","nama":"Tes seleksi","singkat":"Tes seleksi","url":"m_tes-m_tes"},
    {"id":9,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":10,"parent_id":9,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Pendaftaran per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":11,"parent_id":9,"deskripsi":"Jumlah per pendaftar","ikon":"","nama":"Rekap Pendaftaran per Pendaftar","singkat":"Pendaftaran pe","url":"lap-rekap"},
    {"id":12,"parent_id":9,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Tes seleksi per Bulan","singkat":"Bulan","url":"lap-bulanan_tes"},
    {"id":13,"parent_id":9,"deskripsi":"Jumlah per pendaftar","ikon":"","nama":"Rekap Tes seleksi per Pendaftar","singkat":"Tes seleksi pe","url":"lap-rekap_tes"},
    {"id":14,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
