/* Konfigurasi Manajemen Energi (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: manajemen-energi.data.js. */
var appInfo = {
  "nama": "Manajemen Energi",
  "organisasi": "Gedung Contoh",
  "deskripsi": "Meter listrik, air, dan gas dengan pembacaan manual serta biaya. Sensor otomatis tidak termasuk.",
  "prefix": "manajemenenergi",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 55, Bandung",
      "Telp 022-0000-1054 | manajemenenergi@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Gedung Contoh",
    "email": "manajemenenergi@example.com",
    "telepon": "0812-0000-1054",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_sumber": {"tb":"sumber","judul":"Sumber","sub":"Data master sumber","cols":["kode","nama","status"]},
  "m_meter": {"tb":"meter","judul":"Meter","sub":"Data master meter","cols":["kode","nama","sumber_id","lokasi","status","#n_pembacaan_meter"]},
  "m_pembacaan": {"tb":"pembacaan","judul":"Pembacaan","sub":"Catatan pembacaan","cols":["nomor","tgl","nama","meter_id","jenis","status"],"alur":["Dicatat","Diverifikasi"]}
};

var appHitung = {
  "n_pembacaan_meter": {"tb":"meter","t":"Pembacaan","fmt":"angka","n":"pembacaan"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Pembacaan","tb":"pembacaan","meta":["nama","meter_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Manajemen Energi."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Pembacaan per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"pembacaan","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Biaya","biaya"]],"chip":"status"},
  "rekap": {"judul":"Rekap Pembacaan per Meter","sub":"Jumlah per meter","tb":"pembacaan","per":"meter_id","pJudul":"Meter","kolom":[["Jumlah"],["Biaya","biaya"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Pembacaan",
  "tunggu": "Dicatat",
  "tungguTeks": "belum dikerjakan",
  "slides": [
    {
      "kelas": "v0",
      "art": "process",
      "judul": "Manajemen Energi",
      "teks": "Meter listrik, air, dan gas dengan pembacaan manual serta biaya. Sensor otomatis tidak termasuk.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Pembacaan",
          "m_pembacaan-m_pembacaan"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Pembacaan",
      "judul": "Dari dicatat sampai diverifikasi",
      "teks": "Catat pembacaan sekali, pantau di dashboard. Saat ini {tunggu} pembacaan berstatus dicatat.",
      "tombol": [
        [
          "Pembacaan",
          "m_pembacaan-m_pembacaan"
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
      "teks": "{sumber} data sumber dan {pembacaan} pembacaan tercatat. Rekap dibaca dari data yang sama.",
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
      "nama": "Jumlah Meter",
      "icon": "person",
      "tb": "meter"
    },
    {
      "nama": "Jumlah Pembacaan",
      "icon": "struk",
      "tb": "pembacaan"
    },
    {
      "nama": "Total Biaya",
      "icon": "koin",
      "tb": "pembacaan",
      "jumlah": "biaya"
    }
  ],
  "kpi2": [
    {
      "nama": "Pembacaan Dicatat",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Pembacaan Diverifikasi",
      "icon": "process",
      "tb": "pembacaan",
      "saring": {
        "status": "Diverifikasi"
      }
    }
  ],
  "bar": {
    "judul": "Pembacaan per Meter",
    "tb": "meter",
    "per": "nama",
    "jumlah": "#n_pembacaan_meter",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "pembacaan",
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
        "Pembacaan",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_sumber-m_sumber":"m_sumber/m_sumber/1","m_meter-m_meter":"m_meter/m_meter/1","m_pembacaan-m_pembacaan":"m_pembacaan/m_pembacaan/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master sumber","ikon":"","nama":"Sumber","singkat":"Sumber","url":"m_sumber-m_sumber"},
    {"id":5,"parent_id":3,"deskripsi":"Data master meter","ikon":"","nama":"Meter","singkat":"Meter","url":"m_meter-m_meter"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"process","slot":4,"nama":"Pembacaan","singkat":"Pembacaan","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan pembacaan","ikon":"","nama":"Pembacaan","singkat":"Pembacaan","url":"m_pembacaan-m_pembacaan"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Pembacaan per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per meter","ikon":"","nama":"Rekap Pembacaan per Meter","singkat":"Pembacaan per ","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
