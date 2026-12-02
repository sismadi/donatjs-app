/* Konfigurasi Laboratorium dan Radiologi (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: laboratorium.data.js. */
var appInfo = {
  "nama": "Laboratorium dan Radiologi",
  "organisasi": "Lab Contoh",
  "deskripsi": "Layanan pemeriksaan, pasien, dan order dari diterima sampai selesai. Citra DICOM tidak termasuk; data contoh fiktif.",
  "prefix": "laboratorium",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 40, Bandung",
      "Telp 022-0000-1039 | laboratorium@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Lab Contoh",
    "email": "laboratorium@example.com",
    "telepon": "0812-0000-1039",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_layanan": {"tb":"layanan","judul":"Layanan","sub":"Data master layanan","cols":["kode","nama","status"]},
  "m_pasien": {"tb":"pasien","judul":"Pasien","sub":"Data master pasien","cols":["kode","nama","layanan_id","telepon","alamat","#n_order_pasien"]},
  "m_order": {"tb":"order","judul":"Order","sub":"Catatan order","cols":["nomor","tgl","nama","pasien_id","jenis","status"],"alur":["Diterima","Dikerjakan","Selesai"]}
};

var appHitung = {
  "n_order_pasien": {"tb":"pasien","t":"Order","fmt":"angka","n":"order"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Order","tb":"order","meta":["nama","pasien_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Laboratorium dan Radiologi."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Order per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"order","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Biaya","biaya"]],"chip":"status"},
  "rekap": {"judul":"Rekap Order per Pasien","sub":"Jumlah per pasien","tb":"order","per":"pasien_id","pJudul":"Pasien","kolom":[["Jumlah"],["Biaya","biaya"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Order",
  "tunggu": "Diterima",
  "tungguTeks": "belum dikerjakan",
  "slides": [
    {
      "kelas": "v0",
      "art": "process",
      "judul": "Laboratorium dan Radiologi",
      "teks": "Layanan pemeriksaan, pasien, dan order dari diterima sampai selesai. Citra DICOM tidak termasuk; data contoh fiktif.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Order",
          "m_order-m_order"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Order",
      "judul": "Dari diterima sampai selesai",
      "teks": "Catat order sekali, pantau di dashboard. Saat ini {tunggu} order berstatus diterima.",
      "tombol": [
        [
          "Order",
          "m_order-m_order"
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
      "teks": "{layanan} data layanan dan {order} order tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Layanan",
          "m_layanan-m_layanan"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Layanan",
      "icon": "database",
      "tb": "layanan"
    },
    {
      "nama": "Jumlah Pasien",
      "icon": "person",
      "tb": "pasien"
    },
    {
      "nama": "Jumlah Order",
      "icon": "struk",
      "tb": "order"
    },
    {
      "nama": "Total Biaya",
      "icon": "koin",
      "tb": "order",
      "jumlah": "biaya"
    }
  ],
  "kpi2": [
    {
      "nama": "Order Diterima",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Order Dikerjakan",
      "icon": "process",
      "tb": "order",
      "saring": {
        "status": "Dikerjakan"
      }
    },
    {
      "nama": "Order Selesai",
      "icon": "check",
      "tb": "order",
      "saring": {
        "status": "Selesai"
      }
    }
  ],
  "bar": {
    "judul": "Order per Pasien",
    "tb": "pasien",
    "per": "nama",
    "jumlah": "#n_order_pasien",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "order",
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
        "Layanan",
        "Data acuan aplikasi."
      ],
      [
        "Order",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_layanan-m_layanan":"m_layanan/m_layanan/1","m_pasien-m_pasien":"m_pasien/m_pasien/1","m_order-m_order":"m_order/m_order/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master layanan","ikon":"","nama":"Layanan","singkat":"Layanan","url":"m_layanan-m_layanan"},
    {"id":5,"parent_id":3,"deskripsi":"Data master pasien","ikon":"","nama":"Pasien","singkat":"Pasien","url":"m_pasien-m_pasien"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"process","slot":4,"nama":"Order","singkat":"Order","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan order","ikon":"","nama":"Order","singkat":"Order","url":"m_order-m_order"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Order per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per pasien","ikon":"","nama":"Rekap Order per Pasien","singkat":"Order per Pasi","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
