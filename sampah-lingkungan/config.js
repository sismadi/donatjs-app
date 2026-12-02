/* Konfigurasi Manajemen Sampah dan Lingkungan (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: sampah-lingkungan.data.js. */
var appInfo = {
  "nama": "Manajemen Sampah dan Lingkungan",
  "organisasi": "Bank Sampah Contoh",
  "deskripsi": "Titik pengumpulan sampah per jenis, jadwal pengangkutan, dan biaya operasional.",
  "prefix": "sampahlingkungan",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 56, Bandung",
      "Telp 022-0000-1055 | sampahlingkungan@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Bank Sampah Contoh",
    "email": "sampahlingkungan@example.com",
    "telepon": "0812-0000-1055",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_jenis": {"tb":"jenis","judul":"Jenis","sub":"Data master jenis","cols":["kode","nama","status"]},
  "m_titik": {"tb":"titik","judul":"Titik","sub":"Data master titik","cols":["kode","nama","jenis_id","lokasi","status","#n_pengangkutan_titik"]},
  "m_pengangkutan": {"tb":"pengangkutan","judul":"Pengangkutan","sub":"Catatan pengangkutan","cols":["nomor","tgl","nama","titik_id","jenis","status"],"alur":["Dijadwalkan","Diangkut","Selesai"]}
};

var appHitung = {
  "n_pengangkutan_titik": {"tb":"titik","t":"Pengangkutan","fmt":"angka","n":"pengangkutan"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Pengangkutan","tb":"pengangkutan","meta":["nama","titik_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Manajemen Sampah dan Lingkungan."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Pengangkutan per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"pengangkutan","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Biaya","biaya"]],"chip":"status"},
  "rekap": {"judul":"Rekap Pengangkutan per Titik","sub":"Jumlah per titik","tb":"pengangkutan","per":"titik_id","pJudul":"Titik","kolom":[["Jumlah"],["Biaya","biaya"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Pengangkutan",
  "tunggu": "Dijadwalkan",
  "tungguTeks": "belum dikerjakan",
  "slides": [
    {
      "kelas": "v0",
      "art": "database",
      "judul": "Manajemen Sampah dan Lingkungan",
      "teks": "Titik pengumpulan sampah per jenis, jadwal pengangkutan, dan biaya operasional.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Pengangkutan",
          "m_pengangkutan-m_pengangkutan"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Pengangkutan",
      "judul": "Dari dijadwalkan sampai selesai",
      "teks": "Catat pengangkutan sekali, pantau di dashboard. Saat ini {tunggu} pengangkutan berstatus dijadwalkan.",
      "tombol": [
        [
          "Pengangkutan",
          "m_pengangkutan-m_pengangkutan"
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
      "teks": "{jenis} data jenis dan {pengangkutan} pengangkutan tercatat. Rekap dibaca dari data yang sama.",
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
      "nama": "Jumlah Titik",
      "icon": "person",
      "tb": "titik"
    },
    {
      "nama": "Jumlah Pengangkutan",
      "icon": "struk",
      "tb": "pengangkutan"
    },
    {
      "nama": "Total Biaya",
      "icon": "koin",
      "tb": "pengangkutan",
      "jumlah": "biaya"
    }
  ],
  "kpi2": [
    {
      "nama": "Pengangkutan Dijadwalkan",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Pengangkutan Diangkut",
      "icon": "process",
      "tb": "pengangkutan",
      "saring": {
        "status": "Diangkut"
      }
    },
    {
      "nama": "Pengangkutan Selesai",
      "icon": "check",
      "tb": "pengangkutan",
      "saring": {
        "status": "Selesai"
      }
    }
  ],
  "bar": {
    "judul": "Pengangkutan per Titik",
    "tb": "titik",
    "per": "nama",
    "jumlah": "#n_pengangkutan_titik",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "pengangkutan",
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
        "Pengangkutan",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_jenis-m_jenis":"m_jenis/m_jenis/1","m_titik-m_titik":"m_titik/m_titik/1","m_pengangkutan-m_pengangkutan":"m_pengangkutan/m_pengangkutan/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master jenis","ikon":"","nama":"Jenis","singkat":"Jenis","url":"m_jenis-m_jenis"},
    {"id":5,"parent_id":3,"deskripsi":"Data master titik","ikon":"","nama":"Titik","singkat":"Titik","url":"m_titik-m_titik"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"database","slot":4,"nama":"Pengelolaan","singkat":"Pengelolaa","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan pengangkutan","ikon":"","nama":"Pengangkutan","singkat":"Pengangkutan","url":"m_pengangkutan-m_pengangkutan"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Pengangkutan per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per titik","ikon":"","nama":"Rekap Pengangkutan per Titik","singkat":"Pengangkutan p","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
