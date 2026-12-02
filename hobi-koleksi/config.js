/* Konfigurasi Manajemen Hobi dan Koleksi (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: hobi-koleksi.data.js. */
var appInfo = {
  "nama": "Manajemen Hobi dan Koleksi",
  "organisasi": "Kolektor",
  "deskripsi": "Katalog koleksi pribadi: jenis, kondisi, dan riwayat perolehan atau perawatan.",
  "prefix": "hobikoleksi",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 90, Bandung",
      "Telp 022-0000-1089 | hobikoleksi@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Kolektor",
    "email": "hobikoleksi@example.com",
    "telepon": "0812-0000-1089",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_jenis": {"tb":"jenis","judul":"Jenis","sub":"Data master jenis","cols":["kode","nama","status"]},
  "m_koleksi": {"tb":"koleksi","judul":"Koleksi","sub":"Data master koleksi","cols":["kode","nama","jenis_id","lokasi","status","#n_perolehan_koleksi"]},
  "m_perolehan": {"tb":"perolehan","judul":"Perolehan","sub":"Catatan perolehan","cols":["nomor","tgl","nama","koleksi_id","jenis","status"],"alur":["Dicatat","Dipajang"]}
};

var appHitung = {
  "n_perolehan_koleksi": {"tb":"koleksi","t":"Perolehan","fmt":"angka","n":"perolehan"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Perolehan","tb":"perolehan","meta":["nama","koleksi_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Manajemen Hobi dan Koleksi."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Perolehan per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"perolehan","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Biaya","biaya"]],"chip":"status"},
  "rekap": {"judul":"Rekap Perolehan per Koleksi","sub":"Jumlah per koleksi","tb":"perolehan","per":"koleksi_id","pJudul":"Koleksi","kolom":[["Jumlah"],["Biaya","biaya"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Perolehan",
  "tunggu": "Dicatat",
  "tungguTeks": "belum dikerjakan",
  "slides": [
    {
      "kelas": "v0",
      "art": "buku",
      "judul": "Manajemen Hobi dan Koleksi",
      "teks": "Katalog koleksi pribadi: jenis, kondisi, dan riwayat perolehan atau perawatan.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Perolehan",
          "m_perolehan-m_perolehan"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Perolehan",
      "judul": "Dari dicatat sampai dipajang",
      "teks": "Catat perolehan sekali, pantau di dashboard. Saat ini {tunggu} perolehan berstatus dicatat.",
      "tombol": [
        [
          "Perolehan",
          "m_perolehan-m_perolehan"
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
      "teks": "{jenis} data jenis dan {perolehan} perolehan tercatat. Rekap dibaca dari data yang sama.",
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
      "nama": "Jumlah Koleksi",
      "icon": "person",
      "tb": "koleksi"
    },
    {
      "nama": "Jumlah Perolehan",
      "icon": "struk",
      "tb": "perolehan"
    },
    {
      "nama": "Total Biaya",
      "icon": "koin",
      "tb": "perolehan",
      "jumlah": "biaya"
    }
  ],
  "kpi2": [
    {
      "nama": "Perolehan Dicatat",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Perolehan Dipajang",
      "icon": "process",
      "tb": "perolehan",
      "saring": {
        "status": "Dipajang"
      }
    }
  ],
  "bar": {
    "judul": "Perolehan per Koleksi",
    "tb": "koleksi",
    "per": "nama",
    "jumlah": "#n_perolehan_koleksi",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "perolehan",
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
        "Perolehan",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_jenis-m_jenis":"m_jenis/m_jenis/1","m_koleksi-m_koleksi":"m_koleksi/m_koleksi/1","m_perolehan-m_perolehan":"m_perolehan/m_perolehan/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master jenis","ikon":"","nama":"Jenis","singkat":"Jenis","url":"m_jenis-m_jenis"},
    {"id":5,"parent_id":3,"deskripsi":"Data master koleksi","ikon":"","nama":"Koleksi","singkat":"Koleksi","url":"m_koleksi-m_koleksi"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"buku","slot":4,"nama":"Koleksi","singkat":"Koleksi","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan perolehan","ikon":"","nama":"Perolehan","singkat":"Perolehan","url":"m_perolehan-m_perolehan"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Perolehan per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per koleksi","ikon":"","nama":"Rekap Perolehan per Koleksi","singkat":"Perolehan per ","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
