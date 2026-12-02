/* Konfigurasi Pengecekan Plagiarisme (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: plagiarisme.data.js. */
var appInfo = {
  "nama": "Pengecekan Plagiarisme",
  "organisasi": "Perpustakaan Contoh",
  "deskripsi": "Koleksi sendiri, penulis, dan hasil pengecekan kemiripan yang diinput manual. Pembanding web dan mesin pembanding tidak termasuk.",
  "prefix": "plagiarisme",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 22, Bandung",
      "Telp 022-0000-1111 | plagiarisme@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Perpustakaan Contoh",
    "email": "plagiarisme@example.com",
    "telepon": "0812-0000-1111",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_koleksi": {"tb":"koleksi","judul":"Koleksi","sub":"Data master koleksi","cols":["kode","nama","status"]},
  "m_penulis": {"tb":"penulis","judul":"Penulis","sub":"Data master penulis","cols":["kode","nama","koleksi_id","telepon","alamat","#n_pengecekan_penulis"]},
  "m_pengecekan": {"tb":"pengecekan","judul":"Pengecekan","sub":"Catatan pengecekan","cols":["nomor","tgl","nama","penulis_id","jenis","status"],"alur":["Antre","Selesai"]}
};

var appHitung = {
  "n_pengecekan_penulis": {"tb":"penulis","t":"Pengecekan","fmt":"angka","n":"pengecekan"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Pengecekan","tb":"pengecekan","meta":["nama","penulis_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Pengecekan Plagiarisme."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Pengecekan per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"pengecekan","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Kemiripan","kemiripan"]],"chip":"status"},
  "rekap": {"judul":"Rekap Pengecekan per Penulis","sub":"Jumlah per penulis","tb":"pengecekan","per":"penulis_id","pJudul":"Penulis","kolom":[["Jumlah"],["Kemiripan","kemiripan"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Pengecekan",
  "tunggu": "Antre",
  "tungguTeks": "masih antre",
  "slides": [
    {
      "kelas": "v0",
      "art": "search",
      "judul": "Pengecekan Plagiarisme",
      "teks": "Koleksi sendiri, penulis, dan hasil pengecekan kemiripan yang diinput manual. Pembanding web dan mesin pembanding tidak termasuk.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Pengecekan",
          "m_pengecekan-m_pengecekan"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Pengecekan",
      "judul": "Dari antre sampai selesai",
      "teks": "Catat pengecekan sekali, pantau di dashboard. Saat ini {tunggu} pengecekan berstatus antre.",
      "tombol": [
        [
          "Pengecekan",
          "m_pengecekan-m_pengecekan"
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
      "teks": "{koleksi} data koleksi dan {pengecekan} pengecekan tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Koleksi",
          "m_koleksi-m_koleksi"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Koleksi",
      "icon": "database",
      "tb": "koleksi"
    },
    {
      "nama": "Jumlah Penulis",
      "icon": "person",
      "tb": "penulis"
    },
    {
      "nama": "Jumlah Pengecekan",
      "icon": "struk",
      "tb": "pengecekan"
    },
    {
      "nama": "Total Kemiripan",
      "icon": "koin",
      "tb": "pengecekan",
      "jumlah": "kemiripan"
    }
  ],
  "kpi2": [
    {
      "nama": "Pengecekan Antre",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Pengecekan Selesai",
      "icon": "process",
      "tb": "pengecekan",
      "saring": {
        "status": "Selesai"
      }
    }
  ],
  "bar": {
    "judul": "Pengecekan per Penulis",
    "tb": "penulis",
    "per": "nama",
    "jumlah": "#n_pengecekan_penulis",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "pengecekan",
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
        "Koleksi",
        "Data acuan aplikasi."
      ],
      [
        "Pengecekan",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_koleksi-m_koleksi":"m_koleksi/m_koleksi/1","m_penulis-m_penulis":"m_penulis/m_penulis/1","m_pengecekan-m_pengecekan":"m_pengecekan/m_pengecekan/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master koleksi","ikon":"","nama":"Koleksi","singkat":"Koleksi","url":"m_koleksi-m_koleksi"},
    {"id":5,"parent_id":3,"deskripsi":"Data master penulis","ikon":"","nama":"Penulis","singkat":"Penulis","url":"m_penulis-m_penulis"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"search","slot":4,"nama":"Pengecekan","singkat":"Pengecekan","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan pengecekan","ikon":"","nama":"Pengecekan","singkat":"Pengecekan","url":"m_pengecekan-m_pengecekan"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Pengecekan per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per penulis","ikon":"","nama":"Rekap Pengecekan per Penulis","singkat":"Pengecekan per","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
