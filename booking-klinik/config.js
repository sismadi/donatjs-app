/* Konfigurasi Booking Klinik dan Janji Medis (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: booking-klinik.data.js. */
var appInfo = {
  "nama": "Booking Klinik dan Janji Medis",
  "organisasi": "Klinik Contoh",
  "deskripsi": "Janji temu pasien dengan dokter, kehadiran, dan biaya konsultasi. Data contoh fiktif.",
  "prefix": "bookingklinik",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 19, Bandung",
      "Telp 022-0000-1018 | bookingklinik@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Klinik Contoh",
    "email": "bookingklinik@example.com",
    "telepon": "0812-0000-1018",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_dokter": {"tb":"dokter","judul":"Dokter","sub":"Data master dokter","cols":["kode","nama","kapasitas","tarif","status","#n_janji_dokter"]},
  "m_pasien": {"tb":"pasien","judul":"Pasien","sub":"Data master pasien","cols":["kode","nama","telepon","status","#n_janji_pasien"]},
  "m_janji": {"tb":"janji","judul":"Janji","sub":"Catatan janji","cols":["nomor","tgl","pasien_id","dokter_id","#biaya","status"],"alur":["Terjadwal","Hadir","Selesai","Batal"]}
};

var appHitung = {
  "biaya": {"tb":"janji","t":"Biaya","kali":["sesi","tarif"]},
  "n_janji_dokter": {"tb":"dokter","t":"Janji","fmt":"angka","n":"janji"},
  "n_janji_pasien": {"tb":"pasien","t":"Janji","fmt":"angka","n":"janji"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Janji","tb":"janji","meta":["nama","pasien_id","dokter_id"],"catatan":["Dokumen ini dicetak dari aplikasi Booking Klinik dan Janji Medis."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Janji per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"janji","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Total","#biaya"]],"chip":"status"},
  "rekap": {"judul":"Rekap Janji per Pasien","sub":"Jumlah per pasien","tb":"janji","per":"pasien_id","pJudul":"Pasien","kolom":[["Jumlah"],["Total","#biaya"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Janji",
  "tunggu": "Terjadwal",
  "tungguTeks": "belum check-in",
  "slides": [
    {
      "kelas": "v0",
      "art": "calendar",
      "judul": "Booking Klinik dan Janji Medis",
      "teks": "Janji temu pasien dengan dokter, kehadiran, dan biaya konsultasi. Data contoh fiktif.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Janji",
          "m_janji-m_janji"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Janji",
      "judul": "Dari terjadwal sampai batal",
      "teks": "Catat janji sekali, pantau di dashboard. Saat ini {tunggu} janji berstatus terjadwal.",
      "tombol": [
        [
          "Janji",
          "m_janji-m_janji"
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
      "teks": "{dokter} data dokter dan {janji} janji tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Dokter",
          "m_dokter-m_dokter"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Dokter",
      "icon": "database",
      "tb": "dokter"
    },
    {
      "nama": "Jumlah Pasien",
      "icon": "person",
      "tb": "pasien"
    },
    {
      "nama": "Jumlah Janji",
      "icon": "struk",
      "tb": "janji"
    },
    {
      "nama": "Total Janji",
      "icon": "koin",
      "tb": "janji",
      "jumlah": "#biaya"
    }
  ],
  "kpi2": [
    {
      "nama": "Janji Terjadwal",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Janji Hadir",
      "icon": "process",
      "tb": "janji",
      "saring": {
        "status": "Hadir"
      }
    },
    {
      "nama": "Janji Selesai",
      "icon": "check",
      "tb": "janji",
      "saring": {
        "status": "Selesai"
      }
    },
    {
      "nama": "Janji Batal",
      "icon": "check",
      "tb": "janji",
      "saring": {
        "status": "Batal"
      }
    }
  ],
  "bar": {
    "judul": "Janji per Dokter",
    "tb": "dokter",
    "per": "nama",
    "jumlah": "#n_janji_dokter",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "janji",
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
        "Dokter",
        "Data acuan aplikasi."
      ],
      [
        "Janji",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_dokter-m_dokter":"m_dokter/m_dokter/1","m_pasien-m_pasien":"m_pasien/m_pasien/1","m_janji-m_janji":"m_janji/m_janji/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master dokter","ikon":"","nama":"Dokter","singkat":"Dokter","url":"m_dokter-m_dokter"},
    {"id":5,"parent_id":3,"deskripsi":"Data master pasien","ikon":"","nama":"Pasien","singkat":"Pasien","url":"m_pasien-m_pasien"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"calendar","slot":4,"nama":"Janji","singkat":"Janji","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan janji","ikon":"","nama":"Janji","singkat":"Janji","url":"m_janji-m_janji"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Janji per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per pasien","ikon":"","nama":"Rekap Janji per Pasien","singkat":"Janji per Pasi","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
