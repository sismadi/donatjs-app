/* Konfigurasi Kepegawaian ASN dan e-Kinerja (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: kepegawaian-asn.data.js. */
var appInfo = {
  "nama": "Kepegawaian ASN dan e-Kinerja",
  "organisasi": "Instansi Contoh",
  "deskripsi": "Pegawai per unit dan penilaian kinerja bulanan atau tahunan.",
  "prefix": "kepegawaianasn",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 13, Bandung",
      "Telp 022-0000-1102 | kepegawaianasn@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Instansi Contoh",
    "email": "kepegawaianasn@example.com",
    "telepon": "0812-0000-1102",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_unit": {"tb":"unit","judul":"Unit","sub":"Data master unit","cols":["kode","nama","status"]},
  "m_pegawai": {"tb":"pegawai","judul":"Pegawai","sub":"Data master pegawai","cols":["kode","nama","unit_id","telepon","alamat","#n_kinerja_pegawai"]},
  "m_kinerja": {"tb":"kinerja","judul":"Kinerja","sub":"Catatan kinerja","cols":["nomor","tgl","nama","pegawai_id","jenis","status"],"alur":["Diajukan","Dinilai"]}
};

var appHitung = {
  "n_kinerja_pegawai": {"tb":"pegawai","t":"Kinerja","fmt":"angka","n":"kinerja"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Kinerja","tb":"kinerja","meta":["nama","pegawai_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Kepegawaian ASN dan e-Kinerja."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Kinerja per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"kinerja","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Skor","skor"]],"chip":"status"},
  "rekap": {"judul":"Rekap Kinerja per Pegawai","sub":"Jumlah per pegawai","tb":"kinerja","per":"pegawai_id","pJudul":"Pegawai","kolom":[["Jumlah"],["Skor","skor"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Kinerja",
  "tunggu": "Diajukan",
  "tungguTeks": "belum dinilai",
  "slides": [
    {
      "kelas": "v0",
      "art": "person",
      "judul": "Kepegawaian ASN dan e-Kinerja",
      "teks": "Pegawai per unit dan penilaian kinerja bulanan atau tahunan.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Kinerja",
          "m_kinerja-m_kinerja"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Kinerja",
      "judul": "Dari diajukan sampai dinilai",
      "teks": "Catat kinerja sekali, pantau di dashboard. Saat ini {tunggu} kinerja berstatus diajukan.",
      "tombol": [
        [
          "Kinerja",
          "m_kinerja-m_kinerja"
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
      "teks": "{unit} data unit dan {kinerja} kinerja tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Unit",
          "m_unit-m_unit"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Unit",
      "icon": "database",
      "tb": "unit"
    },
    {
      "nama": "Jumlah Pegawai",
      "icon": "person",
      "tb": "pegawai"
    },
    {
      "nama": "Jumlah Kinerja",
      "icon": "struk",
      "tb": "kinerja"
    },
    {
      "nama": "Total Skor",
      "icon": "koin",
      "tb": "kinerja",
      "jumlah": "skor"
    }
  ],
  "kpi2": [
    {
      "nama": "Kinerja Diajukan",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Kinerja Dinilai",
      "icon": "process",
      "tb": "kinerja",
      "saring": {
        "status": "Dinilai"
      }
    }
  ],
  "bar": {
    "judul": "Kinerja per Pegawai",
    "tb": "pegawai",
    "per": "nama",
    "jumlah": "#n_kinerja_pegawai",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "kinerja",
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
        "Unit",
        "Data acuan aplikasi."
      ],
      [
        "Kinerja",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_unit-m_unit":"m_unit/m_unit/1","m_pegawai-m_pegawai":"m_pegawai/m_pegawai/1","m_kinerja-m_kinerja":"m_kinerja/m_kinerja/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master unit","ikon":"","nama":"Unit","singkat":"Unit","url":"m_unit-m_unit"},
    {"id":5,"parent_id":3,"deskripsi":"Data master pegawai","ikon":"","nama":"Pegawai","singkat":"Pegawai","url":"m_pegawai-m_pegawai"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"person","slot":4,"nama":"Kinerja","singkat":"Kinerja","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan kinerja","ikon":"","nama":"Kinerja","singkat":"Kinerja","url":"m_kinerja-m_kinerja"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Kinerja per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per pegawai","ikon":"","nama":"Rekap Kinerja per Pegawai","singkat":"Kinerja per Pe","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
