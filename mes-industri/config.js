/* Konfigurasi Manajemen Industri (MES) (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: mes-industri.data.js. */
var appInfo = {
  "nama": "Manajemen Industri (MES)",
  "organisasi": "Pabrik Contoh",
  "deskripsi": "Lini dan mesin, catatan produksi dan perawatan, serta biaya. Integrasi mesin tidak termasuk.",
  "prefix": "mesindustri",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 9, Bandung",
      "Telp 022-0000-1098 | mesindustri@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Pabrik Contoh",
    "email": "mesindustri@example.com",
    "telepon": "0812-0000-1098",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_lini": {"tb":"lini","judul":"Lini","sub":"Data master lini","cols":["kode","nama","status"]},
  "m_mesin": {"tb":"mesin","judul":"Mesin","sub":"Data master mesin","cols":["kode","nama","lini_id","lokasi","status","#n_produksi_mesin"]},
  "m_produksi": {"tb":"produksi","judul":"Produksi","sub":"Catatan produksi","cols":["nomor","tgl","nama","mesin_id","jenis","status"],"alur":["Direncanakan","Berjalan","Selesai"]}
};

var appHitung = {
  "n_produksi_mesin": {"tb":"mesin","t":"Produksi","fmt":"angka","n":"produksi"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Produksi","tb":"produksi","meta":["nama","mesin_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Manajemen Industri (MES)."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Produksi per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"produksi","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Biaya","biaya"]],"chip":"status"},
  "rekap": {"judul":"Rekap Produksi per Mesin","sub":"Jumlah per mesin","tb":"produksi","per":"mesin_id","pJudul":"Mesin","kolom":[["Jumlah"],["Biaya","biaya"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Produksi",
  "tunggu": "Direncanakan",
  "tungguTeks": "belum dikerjakan",
  "slides": [
    {
      "kelas": "v0",
      "art": "setting",
      "judul": "Manajemen Industri (MES)",
      "teks": "Lini dan mesin, catatan produksi dan perawatan, serta biaya. Integrasi mesin tidak termasuk.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Produksi",
          "m_produksi-m_produksi"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Produksi",
      "judul": "Dari direncanakan sampai selesai",
      "teks": "Catat produksi sekali, pantau di dashboard. Saat ini {tunggu} produksi berstatus direncanakan.",
      "tombol": [
        [
          "Produksi",
          "m_produksi-m_produksi"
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
      "teks": "{lini} data lini dan {produksi} produksi tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Lini",
          "m_lini-m_lini"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Lini",
      "icon": "database",
      "tb": "lini"
    },
    {
      "nama": "Jumlah Mesin",
      "icon": "person",
      "tb": "mesin"
    },
    {
      "nama": "Jumlah Produksi",
      "icon": "struk",
      "tb": "produksi"
    },
    {
      "nama": "Total Biaya",
      "icon": "koin",
      "tb": "produksi",
      "jumlah": "biaya"
    }
  ],
  "kpi2": [
    {
      "nama": "Produksi Direncanakan",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Produksi Berjalan",
      "icon": "process",
      "tb": "produksi",
      "saring": {
        "status": "Berjalan"
      }
    },
    {
      "nama": "Produksi Selesai",
      "icon": "check",
      "tb": "produksi",
      "saring": {
        "status": "Selesai"
      }
    }
  ],
  "bar": {
    "judul": "Produksi per Mesin",
    "tb": "mesin",
    "per": "nama",
    "jumlah": "#n_produksi_mesin",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "produksi",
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
        "Lini",
        "Data acuan aplikasi."
      ],
      [
        "Produksi",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_lini-m_lini":"m_lini/m_lini/1","m_mesin-m_mesin":"m_mesin/m_mesin/1","m_produksi-m_produksi":"m_produksi/m_produksi/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master lini","ikon":"","nama":"Lini","singkat":"Lini","url":"m_lini-m_lini"},
    {"id":5,"parent_id":3,"deskripsi":"Data master mesin","ikon":"","nama":"Mesin","singkat":"Mesin","url":"m_mesin-m_mesin"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"setting","slot":4,"nama":"Produksi","singkat":"Produksi","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan produksi","ikon":"","nama":"Produksi","singkat":"Produksi","url":"m_produksi-m_produksi"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Produksi per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per mesin","ikon":"","nama":"Rekap Produksi per Mesin","singkat":"Produksi per M","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
