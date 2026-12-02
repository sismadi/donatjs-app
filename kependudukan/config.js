/* Konfigurasi Kependudukan (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: kependudukan.data.js. */
var appInfo = {
  "nama": "Kependudukan",
  "organisasi": "Pemerintah Desa Contoh",
  "deskripsi": "Penduduk per wilayah dan peristiwa kependudukan. Data pribadi sensitif: kebijakan enkripsi dan akses perlu diputuskan sebelum data nyata. Data contoh fiktif.",
  "prefix": "kependudukan",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 45, Bandung",
      "Telp 022-0000-1044 | kependudukan@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Pemerintah Desa Contoh",
    "email": "kependudukan@example.com",
    "telepon": "0812-0000-1044",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_wilayah": {"tb":"wilayah","judul":"Wilayah","sub":"Data master wilayah","cols":["kode","nama","status"]},
  "m_penduduk": {"tb":"penduduk","judul":"Penduduk","sub":"Data master penduduk","cols":["kode","nama","wilayah_id","telepon","alamat","#n_peristiwa_penduduk"]},
  "m_peristiwa": {"tb":"peristiwa","judul":"Peristiwa","sub":"Catatan peristiwa","cols":["nomor","tgl","nama","penduduk_id","jenis","status"],"alur":["Diajukan","Diverifikasi"]}
};

var appHitung = {
  "n_peristiwa_penduduk": {"tb":"penduduk","t":"Peristiwa","fmt":"angka","n":"peristiwa"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Peristiwa","tb":"peristiwa","meta":["nama","penduduk_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Kependudukan."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Peristiwa per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"peristiwa","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Jumlah","jumlah"]],"chip":"status"},
  "rekap": {"judul":"Rekap Peristiwa per Penduduk","sub":"Jumlah per penduduk","tb":"peristiwa","per":"penduduk_id","pJudul":"Penduduk","kolom":[["Jumlah"],["Jumlah","jumlah"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Peristiwa",
  "tunggu": "Diajukan",
  "tungguTeks": "belum diverifikasi",
  "slides": [
    {
      "kelas": "v0",
      "art": "person",
      "judul": "Kependudukan",
      "teks": "Penduduk per wilayah dan peristiwa kependudukan. Data pribadi sensitif: kebijakan enkripsi dan akses perlu diputuskan sebelum data nyata. Data contoh fiktif.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Peristiwa",
          "m_peristiwa-m_peristiwa"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Peristiwa",
      "judul": "Dari diajukan sampai diverifikasi",
      "teks": "Catat peristiwa sekali, pantau di dashboard. Saat ini {tunggu} peristiwa berstatus diajukan.",
      "tombol": [
        [
          "Peristiwa",
          "m_peristiwa-m_peristiwa"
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
      "teks": "{wilayah} data wilayah dan {peristiwa} peristiwa tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Wilayah",
          "m_wilayah-m_wilayah"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Wilayah",
      "icon": "database",
      "tb": "wilayah"
    },
    {
      "nama": "Jumlah Penduduk",
      "icon": "person",
      "tb": "penduduk"
    },
    {
      "nama": "Jumlah Peristiwa",
      "icon": "struk",
      "tb": "peristiwa"
    },
    {
      "nama": "Total Jumlah",
      "icon": "koin",
      "tb": "peristiwa",
      "jumlah": "jumlah"
    }
  ],
  "kpi2": [
    {
      "nama": "Peristiwa Diajukan",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Peristiwa Diverifikasi",
      "icon": "process",
      "tb": "peristiwa",
      "saring": {
        "status": "Diverifikasi"
      }
    }
  ],
  "bar": {
    "judul": "Peristiwa per Penduduk",
    "tb": "penduduk",
    "per": "nama",
    "jumlah": "#n_peristiwa_penduduk",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "peristiwa",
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
        "Wilayah",
        "Data acuan aplikasi."
      ],
      [
        "Peristiwa",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_wilayah-m_wilayah":"m_wilayah/m_wilayah/1","m_penduduk-m_penduduk":"m_penduduk/m_penduduk/1","m_peristiwa-m_peristiwa":"m_peristiwa/m_peristiwa/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master wilayah","ikon":"","nama":"Wilayah","singkat":"Wilayah","url":"m_wilayah-m_wilayah"},
    {"id":5,"parent_id":3,"deskripsi":"Data master penduduk","ikon":"","nama":"Penduduk","singkat":"Penduduk","url":"m_penduduk-m_penduduk"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"person","slot":4,"nama":"Peristiwa","singkat":"Peristiwa","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan peristiwa","ikon":"","nama":"Peristiwa","singkat":"Peristiwa","url":"m_peristiwa-m_peristiwa"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Peristiwa per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per penduduk","ikon":"","nama":"Rekap Peristiwa per Penduduk","singkat":"Peristiwa per ","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
