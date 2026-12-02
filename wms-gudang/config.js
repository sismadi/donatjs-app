/* Konfigurasi Manajemen Gudang (WMS) (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: wms-gudang.data.js. */
var appInfo = {
  "nama": "Manajemen Gudang (WMS)",
  "organisasi": "Gudang Contoh",
  "deskripsi": "Barang dan gudang, mutasi masuk dan keluar beralur persetujuan, serta nilai stok.",
  "prefix": "wmsgudang",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 53, Bandung",
      "Telp 022-0000-1052 | wmsgudang@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Gudang Contoh",
    "email": "wmsgudang@example.com",
    "telepon": "0812-0000-1052",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_gudang": {"tb":"gudang","judul":"Gudang","sub":"Data master gudang","cols":["kode","nama","telepon","status","#n_mutasi_gudang"]},
  "m_barang": {"tb":"barang","judul":"Barang","sub":"Data master barang","cols":["kode","nama","satuan","stok","harga","#n_mutasi_item_barang"]},
  "m_mutasi": {"tb":"mutasi","judul":"Mutasi","sub":"Catatan mutasi","cols":["nomor","tgl","nama","gudang_id","status","#total_mutasi"],"alur":["Draft","Disetujui","Selesai"],"anak":[{"tb":"mutasi_item","cols":["barang_id","jumlah","harga","#jml_mutasi_item"]}]}
};

var appHitung = {
  "jml_mutasi_item": {"tb":"mutasi_item","t":"Subtotal","kali":["jumlah","harga"]},
  "total_mutasi": {"tb":"mutasi","t":"Total","jumlah":{"tb":"mutasi_item","kol":"#jml_mutasi_item"}},
  "n_mutasi_gudang": {"tb":"gudang","t":"Mutasi","fmt":"angka","n":"mutasi"},
  "n_mutasi_item_barang": {"tb":"barang","t":"Rincian mutasi","fmt":"angka","n":"mutasi_item"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Mutasi","tb":"mutasi","meta":["nama","gudang_id"],"catatan":["Dokumen ini dicetak dari aplikasi Manajemen Gudang (WMS)."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"mutasi_item","cols":["barang_id","jumlah","harga","#jml_mutasi_item"]},"ringkas":["#total_mutasi"],"terbilang":"#total_mutasi","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Mutasi per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"mutasi","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Total","#total_mutasi"]],"chip":"status"},
  "rekap": {"judul":"Rekap Mutasi per Gudang","sub":"Jumlah per gudang","tb":"mutasi","per":"gudang_id","pJudul":"Gudang","kolom":[["Jumlah"],["Total","#total_mutasi"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Mutasi",
  "tunggu": "Draft",
  "tungguTeks": "belum disetujui",
  "slides": [
    {
      "kelas": "v0",
      "art": "database",
      "judul": "Manajemen Gudang (WMS)",
      "teks": "Barang dan gudang, mutasi masuk dan keluar beralur persetujuan, serta nilai stok.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Mutasi",
          "m_mutasi-m_mutasi"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Mutasi",
      "judul": "Dari draft sampai selesai",
      "teks": "Catat mutasi sekali, pantau di dashboard. Saat ini {tunggu} mutasi berstatus draft.",
      "tombol": [
        [
          "Mutasi",
          "m_mutasi-m_mutasi"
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
      "teks": "{gudang} data gudang dan {mutasi} mutasi tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Gudang",
          "m_gudang-m_gudang"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Gudang",
      "icon": "database",
      "tb": "gudang"
    },
    {
      "nama": "Jumlah Barang",
      "icon": "person",
      "tb": "barang"
    },
    {
      "nama": "Jumlah Mutasi",
      "icon": "struk",
      "tb": "mutasi"
    },
    {
      "nama": "Total Mutasi",
      "icon": "koin",
      "tb": "mutasi",
      "jumlah": "#total_mutasi"
    }
  ],
  "kpi2": [
    {
      "nama": "Mutasi Draft",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Mutasi Disetujui",
      "icon": "process",
      "tb": "mutasi",
      "saring": {
        "status": "Disetujui"
      }
    },
    {
      "nama": "Mutasi Selesai",
      "icon": "check",
      "tb": "mutasi",
      "saring": {
        "status": "Selesai"
      }
    }
  ],
  "bar": {
    "judul": "Mutasi per Gudang",
    "tb": "gudang",
    "per": "nama",
    "jumlah": "#n_mutasi_gudang",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "mutasi",
    "tgl": "tgl",
    "kolom": [
      "nomor",
      "tgl",
      "nama",
      "#total_mutasi"
    ]
  },
  "alur": {
    "judul": "Satu alur dari data ke laporan",
    "teks": "Setiap catatan dibuat sekali, lalu dipakai oleh cetak, laporan, dan dashboard.",
    "langkah": [
      [
        "Gudang",
        "Data acuan aplikasi."
      ],
      [
        "Mutasi",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_gudang-m_gudang":"m_gudang/m_gudang/1","m_barang-m_barang":"m_barang/m_barang/1","m_mutasi-m_mutasi":"m_mutasi/m_mutasi/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master gudang","ikon":"","nama":"Gudang","singkat":"Gudang","url":"m_gudang-m_gudang"},
    {"id":5,"parent_id":3,"deskripsi":"Data master barang","ikon":"","nama":"Barang","singkat":"Barang","url":"m_barang-m_barang"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"database","slot":4,"nama":"Mutasi","singkat":"Mutasi","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan mutasi","ikon":"","nama":"Mutasi","singkat":"Mutasi","url":"m_mutasi-m_mutasi"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Mutasi per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per gudang","ikon":"","nama":"Rekap Mutasi per Gudang","singkat":"Mutasi per Gud","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
