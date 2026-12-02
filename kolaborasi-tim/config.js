/* Konfigurasi Alat Kolaborasi Tim (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: kolaborasi-tim.data.js. */
var appInfo = {
  "nama": "Alat Kolaborasi Tim",
  "organisasi": "Tim Contoh",
  "deskripsi": "Ruang tim, diskusi, dan pesan berurutan. Chat real-time belum ada; layar perlu dimuat ulang.",
  "prefix": "kolaborasitim",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 65, Bandung",
      "Telp 022-0000-1064 | kolaborasitim@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Tim Contoh",
    "email": "kolaborasitim@example.com",
    "telepon": "0812-0000-1064",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_ruang": {"tb":"ruang","judul":"Ruang","sub":"Data master ruang","cols":["kode","nama","status","#n_diskusi_ruang"]},
  "m_diskusi": {"tb":"diskusi","judul":"Diskusi","sub":"Catatan diskusi","cols":["nomor","tgl","nama","penulis","ruang_id","status"],"alur":["Terbuka","Ditutup"],"anak":[{"tb":"pesan","cols":["tgl","oleh","isi"]}]}
};

var appHitung = {
  "n_diskusi_ruang": {"tb":"ruang","t":"Diskusi","fmt":"angka","n":"diskusi"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Diskusi","tb":"diskusi","meta":["nama","penulis","ruang_id"],"catatan":["Dokumen ini dicetak dari aplikasi Alat Kolaborasi Tim."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"pesan","cols":["tgl","oleh","isi"]},"ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Diskusi per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"diskusi","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"]],"chip":"status"},
  "rekap": {"judul":"Rekap Diskusi per Ruang","sub":"Jumlah per ruang","tb":"diskusi","per":"ruang_id","pJudul":"Ruang","kolom":[["Jumlah"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Diskusi",
  "tunggu": "Terbuka",
  "tungguTeks": "masih terbuka",
  "slides": [
    {
      "kelas": "v0",
      "art": "envelope",
      "judul": "Alat Kolaborasi Tim",
      "teks": "Ruang tim, diskusi, dan pesan berurutan. Chat real-time belum ada; layar perlu dimuat ulang.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Diskusi",
          "m_diskusi-m_diskusi"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Diskusi",
      "judul": "Dari terbuka sampai ditutup",
      "teks": "Catat diskusi sekali, pantau di dashboard. Saat ini {tunggu} diskusi berstatus terbuka.",
      "tombol": [
        [
          "Diskusi",
          "m_diskusi-m_diskusi"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{ruang} data ruang dan {diskusi} diskusi tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Ruang",
          "m_ruang-m_ruang"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Ruang",
      "icon": "database",
      "tb": "ruang"
    },
    {
      "nama": "Jumlah Diskusi",
      "icon": "struk",
      "tb": "diskusi"
    }
  ],
  "kpi2": [
    {
      "nama": "Diskusi Terbuka",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Diskusi Ditutup",
      "icon": "process",
      "tb": "diskusi",
      "saring": {
        "status": "Ditutup"
      }
    }
  ],
  "bar": {
    "judul": "Diskusi per Ruang",
    "tb": "ruang",
    "per": "nama",
    "jumlah": "#n_diskusi_ruang",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "diskusi",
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
        "Ruang",
        "Data acuan aplikasi."
      ],
      [
        "Diskusi",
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

var menuData = {
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_ruang-m_ruang":"m_ruang/m_ruang/1","m_diskusi-m_diskusi":"m_diskusi/m_diskusi/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master ruang","ikon":"","nama":"Ruang","singkat":"Ruang","url":"m_ruang-m_ruang"},
    {"id":5,"parent_id":0,"deskripsi":"","ikon":"envelope","slot":4,"nama":"Diskusi","singkat":"Diskusi","url":""},
    {"id":6,"parent_id":5,"deskripsi":"Catatan diskusi","ikon":"","nama":"Diskusi","singkat":"Diskusi","url":"m_diskusi-m_diskusi"},
    {"id":7,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":8,"parent_id":7,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Diskusi per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":9,"parent_id":7,"deskripsi":"Jumlah per ruang","ikon":"","nama":"Rekap Diskusi per Ruang","singkat":"Diskusi per Ru","url":"lap-rekap"},
    {"id":10,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
