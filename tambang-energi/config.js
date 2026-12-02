/* Konfigurasi Tambang dan Energi (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: tambang-energi.data.js. */
var appInfo = {
  "nama": "Tambang dan Energi",
  "organisasi": "Perusahaan Tambang Contoh",
  "deskripsi": "Blok tambang per komoditas, produksi dan pengangkutan, serta biaya operasional.",
  "prefix": "tambangenergi",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 4, Bandung",
      "Telp 022-0000-1093 | tambangenergi@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Perusahaan Tambang Contoh",
    "email": "tambangenergi@example.com",
    "telepon": "0812-0000-1093",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_komoditas": {"tb":"komoditas","judul":"Komoditas","sub":"Data master komoditas","cols":["kode","nama","status"]},
  "m_blok": {"tb":"blok","judul":"Blok","sub":"Data master blok","cols":["kode","nama","komoditas_id","lokasi","status","#n_produksi_blok"]},
  "m_produksi": {"tb":"produksi","judul":"Produksi","sub":"Catatan produksi","cols":["nomor","tgl","nama","blok_id","jenis","status"],"alur":["Direncanakan","Berjalan","Selesai"]}
};

var appHitung = {
  "n_produksi_blok": {"tb":"blok","t":"Produksi","fmt":"angka","n":"produksi"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Produksi","tb":"produksi","meta":["nama","blok_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Tambang dan Energi."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Produksi per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"produksi","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Biaya","biaya"]],"chip":"status"},
  "rekap": {"judul":"Rekap Produksi per Blok","sub":"Jumlah per blok","tb":"produksi","per":"blok_id","pJudul":"Blok","kolom":[["Jumlah"],["Biaya","biaya"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Produksi",
  "tunggu": "Direncanakan",
  "tungguTeks": "belum dikerjakan",
  "slides": [
    {
      "kelas": "v0",
      "art": "database",
      "judul": "Tambang dan Energi",
      "teks": "Blok tambang per komoditas, produksi dan pengangkutan, serta biaya operasional.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Produksi",
          "m_produksi-m_produksi"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Produksi",
      "judul": "Dari direncanakan sampai selesai",
      "teks": "Catat produksi sekali, pantau di dashboard. Saat ini {tunggu} produksi berstatus direncanakan.",
      "tombol": [
        [
          "Produksi",
          "m_produksi-m_produksi"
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
      "teks": "{komoditas} data komoditas dan {produksi} produksi tercatat. Rekap dibaca dari data yang sama.",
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
      "nama": "Jumlah Blok",
      "icon": "person",
      "tb": "blok"
    },
    {
      "nama": "Jumlah Produksi",
      "icon": "struk",
      "tb": "produksi"
    },
    {
      "nama": "Total Biaya",
      "icon": "koin",
      "tb": "produksi",
      "jumlah": "biaya"
    }
  ],
  "kpi2": [
    {
      "nama": "Produksi Direncanakan",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Produksi Berjalan",
      "icon": "process",
      "tb": "produksi",
      "saring": {
        "status": "Berjalan"
      }
    },
    {
      "nama": "Produksi Selesai",
      "icon": "check",
      "tb": "produksi",
      "saring": {
        "status": "Selesai"
      }
    }
  ],
  "bar": {
    "judul": "Produksi per Blok",
    "tb": "blok",
    "per": "nama",
    "jumlah": "#n_produksi_blok",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "produksi",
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
        "Produksi",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_komoditas-m_komoditas":"m_komoditas/m_komoditas/1","m_blok-m_blok":"m_blok/m_blok/1","m_produksi-m_produksi":"m_produksi/m_produksi/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master komoditas","ikon":"","nama":"Komoditas","singkat":"Komoditas","url":"m_komoditas-m_komoditas"},
    {"id":5,"parent_id":3,"deskripsi":"Data master blok","ikon":"","nama":"Blok","singkat":"Blok","url":"m_blok-m_blok"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"database","slot":4,"nama":"Produksi","singkat":"Produksi","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan produksi","ikon":"","nama":"Produksi","singkat":"Produksi","url":"m_produksi-m_produksi"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Produksi per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per blok","ikon":"","nama":"Rekap Produksi per Blok","singkat":"Produksi per B","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
