/* Konfigurasi Manajemen Sekolah (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: manajemen-sekolah.data.js. */
var appInfo = {
  "nama": "Manajemen Sekolah",
  "organisasi": "Sekolah Contoh",
  "deskripsi": "Kelas, siswa, nilai, dan absensi harian.",
  "prefix": "manajemensekolah",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 32, Bandung",
      "Telp 022-0000-1031 | manajemensekolah@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Sekolah Contoh",
    "email": "manajemensekolah@example.com",
    "telepon": "0812-0000-1031",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_kelas": {"tb":"kelas","judul":"Kelas","sub":"Data master kelas","cols":["kode","nama","status"]},
  "m_siswa": {"tb":"siswa","judul":"Siswa","sub":"Data master siswa","cols":["kode","nama","kelas_id","telepon","alamat","#n_nilai_siswa"]},
  "m_nilai": {"tb":"nilai","judul":"Nilai","sub":"Catatan nilai","cols":["nomor","tgl","nama","siswa_id","jenis","status"],"alur":["Dicatat","Final"]},
  "m_absensi": {"tb":"absensi","judul":"Absensi","sub":"Catatan absensi","cols":["nomor","tgl","nama","siswa_id","jenis","status"],"alur":["Dicatat","Valid"]}
};

var appHitung = {
  "n_nilai_siswa": {"tb":"siswa","t":"Nilai","fmt":"angka","n":"nilai"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Nilai","tb":"nilai","meta":["nama","siswa_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Manajemen Sekolah."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]},
  "bukti_absensi": {"judul":"Bukti Absensi","tb":"absensi","meta":["nama","siswa_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Manajemen Sekolah."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Nilai per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"nilai","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Skor","skor"]],"chip":"status"},
  "rekap": {"judul":"Rekap Nilai per Siswa","sub":"Jumlah per siswa","tb":"nilai","per":"siswa_id","pJudul":"Siswa","kolom":[["Jumlah"],["Skor","skor"]],"chip":"status"},
  "bulanan_absensi": {"judul":"Absensi per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"absensi","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"]],"chip":"status"},
  "rekap_absensi": {"judul":"Rekap Absensi per Siswa","sub":"Jumlah per siswa","tb":"absensi","per":"siswa_id","pJudul":"Siswa","kolom":[["Jumlah"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Nilai",
  "tunggu": "Dicatat",
  "tungguTeks": "belum final",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = manajemen-sekolah). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "manajemen-sekolah/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"manajemen-sekolah/1/scene",
      "art": "edu",
      "judul": "Manajemen Sekolah",
      "teks": "Kelas, siswa, nilai, dan absensi harian.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Nilai",
          "m_nilai-m_nilai"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"manajemen-sekolah/2/scene",
      "art": "struk",
      "pill": "Nilai",
      "judul": "Dari dicatat sampai final",
      "teks": "Catat nilai sekali, pantau di dashboard. Saat ini {tunggu} nilai berstatus dicatat.",
      "tombol": [
        [
          "Nilai",
          "m_nilai-m_nilai"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"manajemen-sekolah/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{kelas} data kelas dan {nilai} nilai tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Kelas",
          "m_kelas-m_kelas"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Kelas",
      "icon": "database",
      "tb": "kelas"
    },
    {
      "nama": "Jumlah Siswa",
      "icon": "person",
      "tb": "siswa"
    },
    {
      "nama": "Jumlah Nilai",
      "icon": "struk",
      "tb": "nilai"
    },
    {
      "nama": "Total Skor",
      "icon": "koin",
      "tb": "nilai",
      "jumlah": "skor"
    }
  ],
  "kpi2": [
    {
      "nama": "Nilai Dicatat",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Nilai Final",
      "icon": "process",
      "tb": "nilai",
      "saring": {
        "status": "Final"
      }
    }
  ],
  "bar": {
    "judul": "Nilai per Siswa",
    "tb": "siswa",
    "per": "nama",
    "jumlah": "#n_nilai_siswa",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "nilai",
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
        "Kelas",
        "Data acuan aplikasi."
      ],
      [
        "Nilai",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_kelas-m_kelas":"m_kelas/m_kelas/1","m_siswa-m_siswa":"m_siswa/m_siswa/1","m_nilai-m_nilai":"m_nilai/m_nilai/1","m_absensi-m_absensi":"m_absensi/m_absensi/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua","lap-bulanan_absensi":"lap/bulanan_absensi/semua","lap-rekap_absensi":"lap/rekap_absensi/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master kelas","ikon":"","nama":"Kelas","singkat":"Kelas","url":"m_kelas-m_kelas"},
    {"id":5,"parent_id":3,"deskripsi":"Data master siswa","ikon":"","nama":"Siswa","singkat":"Siswa","url":"m_siswa-m_siswa"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"edu","slot":4,"nama":"Nilai","singkat":"Nilai","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan nilai","ikon":"","nama":"Nilai","singkat":"Nilai","url":"m_nilai-m_nilai"},
    {"id":8,"parent_id":6,"deskripsi":"Catatan absensi","ikon":"","nama":"Absensi","singkat":"Absensi","url":"m_absensi-m_absensi"},
    {"id":9,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":10,"parent_id":9,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Nilai per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":11,"parent_id":9,"deskripsi":"Jumlah per siswa","ikon":"","nama":"Rekap Nilai per Siswa","singkat":"Nilai per Sisw","url":"lap-rekap"},
    {"id":12,"parent_id":9,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Absensi per Bulan","singkat":"Bulan","url":"lap-bulanan_absensi"},
    {"id":13,"parent_id":9,"deskripsi":"Jumlah per siswa","ikon":"","nama":"Rekap Absensi per Siswa","singkat":"Absensi per Si","url":"lap-rekap_absensi"},
    {"id":14,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
