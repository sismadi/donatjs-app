/* Konfigurasi Investasi (Pencatatan Portofolio) (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: investasi-portofolio.data.js. */
var appInfo = {
  "nama": "Investasi (Pencatatan Portofolio)",
  "organisasi": "Pribadi",
  "deskripsi": "Mencatat transaksi beli dan jual instrumen untuk memantau portofolio. Tanpa eksekusi order.",
  "prefix": "investasiportofolio",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 6, Bandung",
      "Telp 022-0000-1095 | investasiportofolio@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Pribadi",
    "email": "investasiportofolio@example.com",
    "telepon": "0812-0000-1095",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_instrumen": {"tb":"instrumen","judul":"Instrumen","sub":"Data master instrumen","cols":["kode","nama","jenis","status","#n_transaksi_instrumen"]},
  "m_transaksi": {"tb":"transaksi","judul":"Transaksi","sub":"Catatan transaksi","cols":["nomor","tgl","instrumen_id","jenis","#nilai","status"],"alur":["Dicatat","Final"]}
};

var appHitung = {
  "nilai": {"tb":"transaksi","t":"Nilai","kali":["jumlah","harga"]},
  "n_transaksi_instrumen": {"tb":"instrumen","t":"Transaksi","fmt":"angka","n":"transaksi"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Transaksi","tb":"transaksi","meta":["nama","instrumen_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Investasi (Pencatatan Portofolio)."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Transaksi per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"transaksi","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Total","#nilai"]],"chip":"status"},
  "rekap": {"judul":"Rekap Transaksi per Instrumen","sub":"Jumlah per instrumen","tb":"transaksi","per":"instrumen_id","pJudul":"Instrumen","kolom":[["Jumlah"],["Total","#nilai"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Transaksi",
  "tunggu": "Dicatat",
  "tungguTeks": "belum final",
  "slides": [
    {
      "kelas": "v0",
      "art": "chart",
      "judul": "Investasi (Pencatatan Portofolio)",
      "teks": "Mencatat transaksi beli dan jual instrumen untuk memantau portofolio. Tanpa eksekusi order.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Transaksi",
          "m_transaksi-m_transaksi"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Transaksi",
      "judul": "Dari dicatat sampai final",
      "teks": "Catat transaksi sekali, pantau di dashboard. Saat ini {tunggu} transaksi berstatus dicatat.",
      "tombol": [
        [
          "Transaksi",
          "m_transaksi-m_transaksi"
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
      "teks": "{instrumen} data instrumen dan {transaksi} transaksi tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Instrumen",
          "m_instrumen-m_instrumen"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Instrumen",
      "icon": "database",
      "tb": "instrumen"
    },
    {
      "nama": "Jumlah Transaksi",
      "icon": "struk",
      "tb": "transaksi"
    },
    {
      "nama": "Total Transaksi",
      "icon": "koin",
      "tb": "transaksi",
      "jumlah": "#nilai"
    }
  ],
  "kpi2": [
    {
      "nama": "Transaksi Dicatat",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Transaksi Final",
      "icon": "process",
      "tb": "transaksi",
      "saring": {
        "status": "Final"
      }
    }
  ],
  "bar": {
    "judul": "Transaksi per Instrumen",
    "tb": "instrumen",
    "per": "nama",
    "jumlah": "#n_transaksi_instrumen",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "transaksi",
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
        "Instrumen",
        "Data acuan aplikasi."
      ],
      [
        "Transaksi",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_instrumen-m_instrumen":"m_instrumen/m_instrumen/1","m_transaksi-m_transaksi":"m_transaksi/m_transaksi/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master instrumen","ikon":"","nama":"Instrumen","singkat":"Instrumen","url":"m_instrumen-m_instrumen"},
    {"id":5,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Investasi","singkat":"Investasi","url":""},
    {"id":6,"parent_id":5,"deskripsi":"Catatan transaksi","ikon":"","nama":"Transaksi","singkat":"Transaksi","url":"m_transaksi-m_transaksi"},
    {"id":7,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":8,"parent_id":7,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Transaksi per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":9,"parent_id":7,"deskripsi":"Jumlah per instrumen","ikon":"","nama":"Rekap Transaksi per Instrumen","singkat":"Transaksi per ","url":"lap-rekap"},
    {"id":10,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
