/* Konfigurasi Manajemen Aset (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: manajemen-aset.data.js. */
var appInfo = {
  "nama": "Manajemen Aset",
  "organisasi": "Kantor Contoh",
  "deskripsi": "Daftar aset per kategori dan lokasi, kondisi, serta jadwal dan biaya pemeliharaan.",
  "prefix": "manajemenaset",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 11, Bandung",
      "Telp 022-0000-1010 | manajemenaset@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Kantor Contoh",
    "email": "manajemenaset@example.com",
    "telepon": "0812-0000-1010",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_kategori": {"tb":"kategori","judul":"Kategori","sub":"Data master kategori","cols":["kode","nama","status"]},
  "m_aset": {"tb":"aset","judul":"Aset","sub":"Data master aset","cols":["kode","nama","kategori_id","lokasi","status","#n_pemeliharaan_aset"]},
  "m_pemeliharaan": {"tb":"pemeliharaan","judul":"Pemeliharaan","sub":"Catatan pemeliharaan","cols":["nomor","tgl","nama","aset_id","jenis","status"],"alur":["Direncanakan","Berjalan","Selesai"]}
};

var appHitung = {
  "n_pemeliharaan_aset": {"tb":"aset","t":"Pemeliharaan","fmt":"angka","n":"pemeliharaan"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Pemeliharaan","tb":"pemeliharaan","meta":["nama","aset_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Manajemen Aset."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Pemeliharaan per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"pemeliharaan","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Biaya","biaya"]],"chip":"status"},
  "rekap": {"judul":"Rekap Pemeliharaan per Aset","sub":"Jumlah per aset","tb":"pemeliharaan","per":"aset_id","pJudul":"Aset","kolom":[["Jumlah"],["Biaya","biaya"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Pemeliharaan",
  "tunggu": "Direncanakan",
  "tungguTeks": "belum dikerjakan",
  "slides": [
    {
      "kelas": "v0",
      "art": "database",
      "judul": "Manajemen Aset",
      "teks": "Daftar aset per kategori dan lokasi, kondisi, serta jadwal dan biaya pemeliharaan.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Pemeliharaan",
          "m_pemeliharaan-m_pemeliharaan"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Pemeliharaan",
      "judul": "Dari direncanakan sampai selesai",
      "teks": "Catat pemeliharaan sekali, pantau di dashboard. Saat ini {tunggu} pemeliharaan berstatus direncanakan.",
      "tombol": [
        [
          "Pemeliharaan",
          "m_pemeliharaan-m_pemeliharaan"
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
      "teks": "{kategori} data kategori dan {pemeliharaan} pemeliharaan tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Kategori",
          "m_kategori-m_kategori"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Kategori",
      "icon": "database",
      "tb": "kategori"
    },
    {
      "nama": "Jumlah Aset",
      "icon": "person",
      "tb": "aset"
    },
    {
      "nama": "Jumlah Pemeliharaan",
      "icon": "struk",
      "tb": "pemeliharaan"
    },
    {
      "nama": "Total Biaya",
      "icon": "koin",
      "tb": "pemeliharaan",
      "jumlah": "biaya"
    }
  ],
  "kpi2": [
    {
      "nama": "Pemeliharaan Direncanakan",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Pemeliharaan Berjalan",
      "icon": "process",
      "tb": "pemeliharaan",
      "saring": {
        "status": "Berjalan"
      }
    },
    {
      "nama": "Pemeliharaan Selesai",
      "icon": "check",
      "tb": "pemeliharaan",
      "saring": {
        "status": "Selesai"
      }
    }
  ],
  "bar": {
    "judul": "Pemeliharaan per Aset",
    "tb": "aset",
    "per": "nama",
    "jumlah": "#n_pemeliharaan_aset",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "pemeliharaan",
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
        "Kategori",
        "Data acuan aplikasi."
      ],
      [
        "Pemeliharaan",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_kategori-m_kategori":"m_kategori/m_kategori/1","m_aset-m_aset":"m_aset/m_aset/1","m_pemeliharaan-m_pemeliharaan":"m_pemeliharaan/m_pemeliharaan/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master kategori","ikon":"","nama":"Kategori","singkat":"Kategori","url":"m_kategori-m_kategori"},
    {"id":5,"parent_id":3,"deskripsi":"Data master aset","ikon":"","nama":"Aset","singkat":"Aset","url":"m_aset-m_aset"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"database","slot":4,"nama":"Aset","singkat":"Aset","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan pemeliharaan","ikon":"","nama":"Pemeliharaan","singkat":"Pemeliharaan","url":"m_pemeliharaan-m_pemeliharaan"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Pemeliharaan per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per aset","ikon":"","nama":"Rekap Pemeliharaan per Aset","singkat":"Pemeliharaan p","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
