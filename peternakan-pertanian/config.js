/* Konfigurasi Peternakan dan Pertanian (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: peternakan-pertanian.data.js. */
var appInfo = {
  "nama": "Peternakan dan Pertanian",
  "organisasi": "Kelompok Tani Contoh",
  "deskripsi": "Kandang atau lahan per komoditas, kegiatan harian, dan biaya produksi.",
  "prefix": "peternakanpertanian",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 1, Bandung",
      "Telp 022-0000-1090 | peternakanpertanian@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Kelompok Tani Contoh",
    "email": "peternakanpertanian@example.com",
    "telepon": "0812-0000-1090",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_komoditas": {"tb":"komoditas","judul":"Komoditas","sub":"Data master komoditas","cols":["kode","nama","status"]},
  "m_lahan": {"tb":"lahan","judul":"Lahan","sub":"Data master lahan","cols":["kode","nama","komoditas_id","lokasi","status","#n_kegiatan_lahan"]},
  "m_kegiatan": {"tb":"kegiatan","judul":"Kegiatan","sub":"Catatan kegiatan","cols":["nomor","tgl","nama","lahan_id","jenis","status"],"alur":["Direncanakan","Berjalan","Selesai"]}
};

var appHitung = {
  "n_kegiatan_lahan": {"tb":"lahan","t":"Kegiatan","fmt":"angka","n":"kegiatan"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Kegiatan","tb":"kegiatan","meta":["nama","lahan_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Peternakan dan Pertanian."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Kegiatan per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"kegiatan","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Biaya","biaya"]],"chip":"status"},
  "rekap": {"judul":"Rekap Kegiatan per Lahan","sub":"Jumlah per lahan","tb":"kegiatan","per":"lahan_id","pJudul":"Lahan","kolom":[["Jumlah"],["Biaya","biaya"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Kegiatan",
  "tunggu": "Direncanakan",
  "tungguTeks": "belum dikerjakan",
  "slides": [
    {
      "kelas": "v0",
      "art": "database",
      "judul": "Peternakan dan Pertanian",
      "teks": "Kandang atau lahan per komoditas, kegiatan harian, dan biaya produksi.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Kegiatan",
          "m_kegiatan-m_kegiatan"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Kegiatan",
      "judul": "Dari direncanakan sampai selesai",
      "teks": "Catat kegiatan sekali, pantau di dashboard. Saat ini {tunggu} kegiatan berstatus direncanakan.",
      "tombol": [
        [
          "Kegiatan",
          "m_kegiatan-m_kegiatan"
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
      "teks": "{komoditas} data komoditas dan {kegiatan} kegiatan tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Komoditas",
          "m_komoditas-m_komoditas"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Komoditas",
      "icon": "database",
      "tb": "komoditas"
    },
    {
      "nama": "Jumlah Lahan",
      "icon": "person",
      "tb": "lahan"
    },
    {
      "nama": "Jumlah Kegiatan",
      "icon": "struk",
      "tb": "kegiatan"
    },
    {
      "nama": "Total Biaya",
      "icon": "koin",
      "tb": "kegiatan",
      "jumlah": "biaya"
    }
  ],
  "kpi2": [
    {
      "nama": "Kegiatan Direncanakan",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Kegiatan Berjalan",
      "icon": "process",
      "tb": "kegiatan",
      "saring": {
        "status": "Berjalan"
      }
    },
    {
      "nama": "Kegiatan Selesai",
      "icon": "check",
      "tb": "kegiatan",
      "saring": {
        "status": "Selesai"
      }
    }
  ],
  "bar": {
    "judul": "Kegiatan per Lahan",
    "tb": "lahan",
    "per": "nama",
    "jumlah": "#n_kegiatan_lahan",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "kegiatan",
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
        "Komoditas",
        "Data acuan aplikasi."
      ],
      [
        "Kegiatan",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_komoditas-m_komoditas":"m_komoditas/m_komoditas/1","m_lahan-m_lahan":"m_lahan/m_lahan/1","m_kegiatan-m_kegiatan":"m_kegiatan/m_kegiatan/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master komoditas","ikon":"","nama":"Komoditas","singkat":"Komoditas","url":"m_komoditas-m_komoditas"},
    {"id":5,"parent_id":3,"deskripsi":"Data master lahan","ikon":"","nama":"Lahan","singkat":"Lahan","url":"m_lahan-m_lahan"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"database","slot":4,"nama":"Kegiatan","singkat":"Kegiatan","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan kegiatan","ikon":"","nama":"Kegiatan","singkat":"Kegiatan","url":"m_kegiatan-m_kegiatan"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Kegiatan per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per lahan","ikon":"","nama":"Rekap Kegiatan per Lahan","singkat":"Kegiatan per L","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
