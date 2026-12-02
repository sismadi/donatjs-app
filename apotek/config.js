/* Konfigurasi Manajemen Apotek (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: apotek.data.js. */
var appInfo = {
  "nama": "Manajemen Apotek",
  "organisasi": "Apotek Contoh",
  "deskripsi": "Daftar obat dan stok, penjualan, dan nota. Stok tidak berkurang otomatis.",
  "prefix": "apotek",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 39, Bandung",
      "Telp 022-0000-1038 | apotek@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Apotek Contoh",
    "email": "apotek@example.com",
    "telepon": "0812-0000-1038",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_pelanggan": {"tb":"pelanggan","judul":"Pelanggan","sub":"Data master pelanggan","cols":["kode","nama","telepon","status","#n_penjualan_pelanggan"]},
  "m_obat": {"tb":"obat","judul":"Obat","sub":"Data master obat","cols":["kode","nama","satuan","stok","harga","#n_penjualan_item_obat"]},
  "m_penjualan": {"tb":"penjualan","judul":"Penjualan","sub":"Catatan penjualan","cols":["nomor","tgl","nama","pelanggan_id","status","#total_penjualan"],"alur":["Draft","Dibayar","Selesai"],"anak":[{"tb":"penjualan_item","cols":["obat_id","jumlah","harga","#jml_penjualan_item"]}]}
};

var appHitung = {
  "jml_penjualan_item": {"tb":"penjualan_item","t":"Subtotal","kali":["jumlah","harga"]},
  "total_penjualan": {"tb":"penjualan","t":"Total","jumlah":{"tb":"penjualan_item","kol":"#jml_penjualan_item"}},
  "n_penjualan_pelanggan": {"tb":"pelanggan","t":"Penjualan","fmt":"angka","n":"penjualan"},
  "n_penjualan_item_obat": {"tb":"obat","t":"Rincian penjualan","fmt":"angka","n":"penjualan_item"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Penjualan","tb":"penjualan","meta":["nama","pelanggan_id"],"catatan":["Dokumen ini dicetak dari aplikasi Manajemen Apotek."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"penjualan_item","cols":["obat_id","jumlah","harga","#jml_penjualan_item"]},"ringkas":["#total_penjualan"],"terbilang":"#total_penjualan","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Penjualan per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"penjualan","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Total","#total_penjualan"]],"chip":"status"},
  "rekap": {"judul":"Rekap Penjualan per Pelanggan","sub":"Jumlah per pelanggan","tb":"penjualan","per":"pelanggan_id","pJudul":"Pelanggan","kolom":[["Jumlah"],["Total","#total_penjualan"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Penjualan",
  "tunggu": "Draft",
  "tungguTeks": "belum selesai",
  "slides": [
    {
      "kelas": "v0",
      "art": "cart",
      "judul": "Manajemen Apotek",
      "teks": "Daftar obat dan stok, penjualan, dan nota. Stok tidak berkurang otomatis.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Penjualan",
          "m_penjualan-m_penjualan"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Penjualan",
      "judul": "Dari draft sampai selesai",
      "teks": "Catat penjualan sekali, pantau di dashboard. Saat ini {tunggu} penjualan berstatus draft.",
      "tombol": [
        [
          "Penjualan",
          "m_penjualan-m_penjualan"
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
      "teks": "{pelanggan} data pelanggan dan {penjualan} penjualan tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Pelanggan",
          "m_pelanggan-m_pelanggan"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Pelanggan",
      "icon": "database",
      "tb": "pelanggan"
    },
    {
      "nama": "Jumlah Obat",
      "icon": "person",
      "tb": "obat"
    },
    {
      "nama": "Jumlah Penjualan",
      "icon": "struk",
      "tb": "penjualan"
    },
    {
      "nama": "Total Penjualan",
      "icon": "koin",
      "tb": "penjualan",
      "jumlah": "#total_penjualan"
    }
  ],
  "kpi2": [
    {
      "nama": "Penjualan Draft",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Penjualan Dibayar",
      "icon": "process",
      "tb": "penjualan",
      "saring": {
        "status": "Dibayar"
      }
    },
    {
      "nama": "Penjualan Selesai",
      "icon": "check",
      "tb": "penjualan",
      "saring": {
        "status": "Selesai"
      }
    }
  ],
  "bar": {
    "judul": "Penjualan per Pelanggan",
    "tb": "pelanggan",
    "per": "nama",
    "jumlah": "#n_penjualan_pelanggan",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "penjualan",
    "tgl": "tgl",
    "kolom": [
      "nomor",
      "tgl",
      "nama",
      "#total_penjualan"
    ]
  },
  "alur": {
    "judul": "Satu alur dari data ke laporan",
    "teks": "Setiap catatan dibuat sekali, lalu dipakai oleh cetak, laporan, dan dashboard.",
    "langkah": [
      [
        "Pelanggan",
        "Data acuan aplikasi."
      ],
      [
        "Penjualan",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_pelanggan-m_pelanggan":"m_pelanggan/m_pelanggan/1","m_obat-m_obat":"m_obat/m_obat/1","m_penjualan-m_penjualan":"m_penjualan/m_penjualan/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master pelanggan","ikon":"","nama":"Pelanggan","singkat":"Pelanggan","url":"m_pelanggan-m_pelanggan"},
    {"id":5,"parent_id":3,"deskripsi":"Data master obat","ikon":"","nama":"Obat","singkat":"Obat","url":"m_obat-m_obat"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"cart","slot":4,"nama":"Penjualan","singkat":"Penjualan","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan penjualan","ikon":"","nama":"Penjualan","singkat":"Penjualan","url":"m_penjualan-m_penjualan"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Penjualan per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per pelanggan","ikon":"","nama":"Rekap Penjualan per Pelanggan","singkat":"Penjualan per ","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
