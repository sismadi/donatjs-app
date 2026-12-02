/* Konfigurasi Koperasi dan Simpan Pinjam (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: koperasi.data.js. */
var appInfo = {
  "nama": "Koperasi dan Simpan Pinjam",
  "organisasi": "Koperasi Contoh",
  "deskripsi": "Anggota, simpanan, pinjaman, dan angsuran. Bunga dan saldo otomatis belum dihitung.",
  "prefix": "koperasi",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 10, Bandung",
      "Telp 022-0000-1099 | koperasi@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Koperasi Contoh",
    "email": "koperasi@example.com",
    "telepon": "0812-0000-1099",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_produk": {"tb":"produk","judul":"Produk","sub":"Data master produk","cols":["kode","nama","status"]},
  "m_anggota": {"tb":"anggota","judul":"Anggota","sub":"Data master anggota","cols":["kode","nama","produk_id","telepon","alamat","#n_transaksi_anggota"]},
  "m_transaksi": {"tb":"transaksi","judul":"Transaksi","sub":"Catatan transaksi","cols":["nomor","tgl","nama","anggota_id","jenis","status"],"alur":["Dicatat","Disetujui"]}
};

var appHitung = {
  "n_transaksi_anggota": {"tb":"anggota","t":"Transaksi","fmt":"angka","n":"transaksi"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Transaksi","tb":"transaksi","meta":["nama","anggota_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Koperasi dan Simpan Pinjam."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Transaksi per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"transaksi","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Nominal","nominal"]],"chip":"status"},
  "rekap": {"judul":"Rekap Transaksi per Anggota","sub":"Jumlah per anggota","tb":"transaksi","per":"anggota_id","pJudul":"Anggota","kolom":[["Jumlah"],["Nominal","nominal"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Transaksi",
  "tunggu": "Dicatat",
  "tungguTeks": "belum disetujui",
  "slides": [
    {
      "kelas": "v0",
      "art": "bank",
      "judul": "Koperasi dan Simpan Pinjam",
      "teks": "Anggota, simpanan, pinjaman, dan angsuran. Bunga dan saldo otomatis belum dihitung.",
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
      "judul": "Dari dicatat sampai disetujui",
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
      "teks": "{produk} data produk dan {transaksi} transaksi tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Produk",
          "m_produk-m_produk"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Produk",
      "icon": "database",
      "tb": "produk"
    },
    {
      "nama": "Jumlah Anggota",
      "icon": "person",
      "tb": "anggota"
    },
    {
      "nama": "Jumlah Transaksi",
      "icon": "struk",
      "tb": "transaksi"
    },
    {
      "nama": "Total Nominal",
      "icon": "koin",
      "tb": "transaksi",
      "jumlah": "nominal"
    }
  ],
  "kpi2": [
    {
      "nama": "Transaksi Dicatat",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Transaksi Disetujui",
      "icon": "process",
      "tb": "transaksi",
      "saring": {
        "status": "Disetujui"
      }
    }
  ],
  "bar": {
    "judul": "Transaksi per Anggota",
    "tb": "anggota",
    "per": "nama",
    "jumlah": "#n_transaksi_anggota",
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
        "Produk",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_produk-m_produk":"m_produk/m_produk/1","m_anggota-m_anggota":"m_anggota/m_anggota/1","m_transaksi-m_transaksi":"m_transaksi/m_transaksi/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master produk","ikon":"","nama":"Produk","singkat":"Produk","url":"m_produk-m_produk"},
    {"id":5,"parent_id":3,"deskripsi":"Data master anggota","ikon":"","nama":"Anggota","singkat":"Anggota","url":"m_anggota-m_anggota"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"bank","slot":4,"nama":"Transaksi","singkat":"Transaksi","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan transaksi","ikon":"","nama":"Transaksi","singkat":"Transaksi","url":"m_transaksi-m_transaksi"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Transaksi per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per anggota","ikon":"","nama":"Rekap Transaksi per Anggota","singkat":"Transaksi per ","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
