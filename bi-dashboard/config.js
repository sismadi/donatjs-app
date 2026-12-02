/* Konfigurasi BI dan Dashboard Visualisasi Data (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: bi-dashboard.data.js. */
var appInfo = {
  "nama": "BI dan Dashboard Visualisasi Data",
  "organisasi": "Tim Data",
  "deskripsi": "Sumber data dan metrik yang dicatat, divisualkan oleh dashboard kit. Impor lewat CSV; koneksi data eksternal belum ada.",
  "prefix": "bidashboard",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 57, Bandung",
      "Telp 022-0000-1146 | bidashboard@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Tim Data",
    "email": "bidashboard@example.com",
    "telepon": "0812-0000-1146",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_sumber": {"tb":"sumber","judul":"Sumber","sub":"Data master sumber","cols":["kode","nama","jenis","status","#n_metrik_sumber"]},
  "m_metrik": {"tb":"metrik","judul":"Metrik","sub":"Catatan metrik","cols":["nomor","tgl","nama","sumber_id","nilai","status"],"alur":["Draf","Valid"]}
};

var appHitung = {
  "n_metrik_sumber": {"tb":"sumber","t":"Metrik","fmt":"angka","n":"metrik"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Metrik","tb":"metrik","meta":["nama","sumber_id","nilai"],"catatan":["Dokumen ini dicetak dari aplikasi BI dan Dashboard Visualisasi Data."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Metrik per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"metrik","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Nilai","nilai"]],"chip":"status"},
  "rekap": {"judul":"Rekap Metrik per Sumber","sub":"Jumlah per sumber","tb":"metrik","per":"sumber_id","pJudul":"Sumber","kolom":[["Jumlah"],["Nilai","nilai"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Metrik",
  "tunggu": "Draf",
  "tungguTeks": "belum valid",
  "slides": [
    {
      "kelas": "v0",
      "art": "chart",
      "judul": "BI dan Dashboard Visualisasi Data",
      "teks": "Sumber data dan metrik yang dicatat, divisualkan oleh dashboard kit. Impor lewat CSV; koneksi data eksternal belum ada.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Metrik",
          "m_metrik-m_metrik"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Metrik",
      "judul": "Dari draf sampai valid",
      "teks": "Catat metrik sekali, pantau di dashboard. Saat ini {tunggu} metrik berstatus draf.",
      "tombol": [
        [
          "Metrik",
          "m_metrik-m_metrik"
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
      "teks": "{sumber} data sumber dan {metrik} metrik tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Sumber",
          "m_sumber-m_sumber"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Sumber",
      "icon": "database",
      "tb": "sumber"
    },
    {
      "nama": "Jumlah Metrik",
      "icon": "struk",
      "tb": "metrik"
    },
    {
      "nama": "Total Nilai",
      "icon": "koin",
      "tb": "metrik",
      "jumlah": "nilai"
    }
  ],
  "kpi2": [
    {
      "nama": "Metrik Draf",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Metrik Valid",
      "icon": "process",
      "tb": "metrik",
      "saring": {
        "status": "Valid"
      }
    }
  ],
  "bar": {
    "judul": "Metrik per Sumber",
    "tb": "sumber",
    "per": "nama",
    "jumlah": "#n_metrik_sumber",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "metrik",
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
        "Sumber",
        "Data acuan aplikasi."
      ],
      [
        "Metrik",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_sumber-m_sumber":"m_sumber/m_sumber/1","m_metrik-m_metrik":"m_metrik/m_metrik/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master sumber","ikon":"","nama":"Sumber","singkat":"Sumber","url":"m_sumber-m_sumber"},
    {"id":5,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Metrik","singkat":"Metrik","url":""},
    {"id":6,"parent_id":5,"deskripsi":"Catatan metrik","ikon":"","nama":"Metrik","singkat":"Metrik","url":"m_metrik-m_metrik"},
    {"id":7,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":8,"parent_id":7,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Metrik per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":9,"parent_id":7,"deskripsi":"Jumlah per sumber","ikon":"","nama":"Rekap Metrik per Sumber","singkat":"Metrik per Sum","url":"lap-rekap"},
    {"id":10,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
