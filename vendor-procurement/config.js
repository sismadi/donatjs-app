/* Konfigurasi Manajemen Vendor dan Procurement (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: vendor-procurement.data.js. */
var appInfo = {
  "nama": "Manajemen Vendor dan Procurement",
  "organisasi": "Perusahaan Contoh",
  "deskripsi": "Vendor, barang, dan pembelian dengan persetujuan sampai diterima.",
  "prefix": "vendorprocurement",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 25, Bandung",
      "Telp 022-0000-1024 | vendorprocurement@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Perusahaan Contoh",
    "email": "vendorprocurement@example.com",
    "telepon": "0812-0000-1024",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_vendor": {"tb":"vendor","judul":"Vendor","sub":"Data master vendor","cols":["kode","nama","telepon","status","#n_pembelian_vendor"]},
  "m_barang": {"tb":"barang","judul":"Barang","sub":"Data master barang","cols":["kode","nama","satuan","harga","status","#n_pembelian_item_barang"]},
  "m_pembelian": {"tb":"pembelian","judul":"Pembelian","sub":"Catatan pembelian","cols":["nomor","tgl","nama","vendor_id","status","#total_pembelian"],"alur":["Draft","Disetujui","Diterima"],"anak":[{"tb":"pembelian_item","cols":["barang_id","jumlah","harga","#jml_pembelian_item"]}]}
};

var appHitung = {
  "jml_pembelian_item": {"tb":"pembelian_item","t":"Subtotal","kali":["jumlah","harga"]},
  "total_pembelian": {"tb":"pembelian","t":"Total","jumlah":{"tb":"pembelian_item","kol":"#jml_pembelian_item"}},
  "n_pembelian_vendor": {"tb":"vendor","t":"Pembelian","fmt":"angka","n":"pembelian"},
  "n_pembelian_item_barang": {"tb":"barang","t":"Rincian pembelian","fmt":"angka","n":"pembelian_item"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Pembelian","tb":"pembelian","meta":["nama","vendor_id"],"catatan":["Dokumen ini dicetak dari aplikasi Manajemen Vendor dan Procurement."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"pembelian_item","cols":["barang_id","jumlah","harga","#jml_pembelian_item"]},"ringkas":["#total_pembelian"],"terbilang":"#total_pembelian","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Pembelian per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"pembelian","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Total","#total_pembelian"]],"chip":"status"},
  "rekap": {"judul":"Rekap Pembelian per Vendor","sub":"Jumlah per vendor","tb":"pembelian","per":"vendor_id","pJudul":"Vendor","kolom":[["Jumlah"],["Total","#total_pembelian"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Pembelian",
  "tunggu": "Draft",
  "tungguTeks": "belum disetujui",
  "slides": [
    {
      "kelas": "v0",
      "art": "file",
      "judul": "Manajemen Vendor dan Procurement",
      "teks": "Vendor, barang, dan pembelian dengan persetujuan sampai diterima.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Pembelian",
          "m_pembelian-m_pembelian"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Pembelian",
      "judul": "Dari draft sampai diterima",
      "teks": "Catat pembelian sekali, pantau di dashboard. Saat ini {tunggu} pembelian berstatus draft.",
      "tombol": [
        [
          "Pembelian",
          "m_pembelian-m_pembelian"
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
      "teks": "{vendor} data vendor dan {pembelian} pembelian tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Vendor",
          "m_vendor-m_vendor"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Vendor",
      "icon": "database",
      "tb": "vendor"
    },
    {
      "nama": "Jumlah Barang",
      "icon": "person",
      "tb": "barang"
    },
    {
      "nama": "Jumlah Pembelian",
      "icon": "struk",
      "tb": "pembelian"
    },
    {
      "nama": "Total Pembelian",
      "icon": "koin",
      "tb": "pembelian",
      "jumlah": "#total_pembelian"
    }
  ],
  "kpi2": [
    {
      "nama": "Pembelian Draft",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Pembelian Disetujui",
      "icon": "process",
      "tb": "pembelian",
      "saring": {
        "status": "Disetujui"
      }
    },
    {
      "nama": "Pembelian Diterima",
      "icon": "check",
      "tb": "pembelian",
      "saring": {
        "status": "Diterima"
      }
    }
  ],
  "bar": {
    "judul": "Pembelian per Vendor",
    "tb": "vendor",
    "per": "nama",
    "jumlah": "#n_pembelian_vendor",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "pembelian",
    "tgl": "tgl",
    "kolom": [
      "nomor",
      "tgl",
      "nama",
      "#total_pembelian"
    ]
  },
  "alur": {
    "judul": "Satu alur dari data ke laporan",
    "teks": "Setiap catatan dibuat sekali, lalu dipakai oleh cetak, laporan, dan dashboard.",
    "langkah": [
      [
        "Vendor",
        "Data acuan aplikasi."
      ],
      [
        "Pembelian",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_vendor-m_vendor":"m_vendor/m_vendor/1","m_barang-m_barang":"m_barang/m_barang/1","m_pembelian-m_pembelian":"m_pembelian/m_pembelian/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master vendor","ikon":"","nama":"Vendor","singkat":"Vendor","url":"m_vendor-m_vendor"},
    {"id":5,"parent_id":3,"deskripsi":"Data master barang","ikon":"","nama":"Barang","singkat":"Barang","url":"m_barang-m_barang"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"file","slot":4,"nama":"Pembelian","singkat":"Pembelian","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan pembelian","ikon":"","nama":"Pembelian","singkat":"Pembelian","url":"m_pembelian-m_pembelian"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Pembelian per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per vendor","ikon":"","nama":"Rekap Pembelian per Vendor","singkat":"Pembelian per ","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
