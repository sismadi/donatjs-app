/* Konfigurasi Fleet Management (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: fleet-management.data.js. */
var appInfo = {
  "nama": "Fleet Management",
  "organisasi": "Armada Contoh",
  "deskripsi": "Kendaraan per jenis, perjalanan, servis, dan biaya. Pelacakan GPS belum ada.",
  "prefix": "fleetmanagement",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 52, Bandung",
      "Telp 022-0000-1051 | fleetmanagement@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Armada Contoh",
    "email": "fleetmanagement@example.com",
    "telepon": "0812-0000-1051",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_jenis": {"tb":"jenis","judul":"Jenis","sub":"Data master jenis","cols":["kode","nama","status"]},
  "m_kendaraan": {"tb":"kendaraan","judul":"Kendaraan","sub":"Data master kendaraan","cols":["kode","nama","jenis_id","lokasi","status","#n_perjalanan_kendaraan"]},
  "m_perjalanan": {"tb":"perjalanan","judul":"Perjalanan","sub":"Catatan perjalanan","cols":["nomor","tgl","nama","kendaraan_id","jenis","status"],"alur":["Direncanakan","Berjalan","Selesai"]}
};

var appHitung = {
  "n_perjalanan_kendaraan": {"tb":"kendaraan","t":"Perjalanan","fmt":"angka","n":"perjalanan"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Perjalanan","tb":"perjalanan","meta":["nama","kendaraan_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Fleet Management."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Perjalanan per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"perjalanan","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Biaya","biaya"]],"chip":"status"},
  "rekap": {"judul":"Rekap Perjalanan per Kendaraan","sub":"Jumlah per kendaraan","tb":"perjalanan","per":"kendaraan_id","pJudul":"Kendaraan","kolom":[["Jumlah"],["Biaya","biaya"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Perjalanan",
  "tunggu": "Direncanakan",
  "tungguTeks": "belum dikerjakan",
  "slides": [
    {
      "kelas": "v0",
      "art": "geo",
      "judul": "Fleet Management",
      "teks": "Kendaraan per jenis, perjalanan, servis, dan biaya. Pelacakan GPS belum ada.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Perjalanan",
          "m_perjalanan-m_perjalanan"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Perjalanan",
      "judul": "Dari direncanakan sampai selesai",
      "teks": "Catat perjalanan sekali, pantau di dashboard. Saat ini {tunggu} perjalanan berstatus direncanakan.",
      "tombol": [
        [
          "Perjalanan",
          "m_perjalanan-m_perjalanan"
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
      "teks": "{jenis} data jenis dan {perjalanan} perjalanan tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Jenis",
          "m_jenis-m_jenis"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Jenis",
      "icon": "database",
      "tb": "jenis"
    },
    {
      "nama": "Jumlah Kendaraan",
      "icon": "person",
      "tb": "kendaraan"
    },
    {
      "nama": "Jumlah Perjalanan",
      "icon": "struk",
      "tb": "perjalanan"
    },
    {
      "nama": "Total Biaya",
      "icon": "koin",
      "tb": "perjalanan",
      "jumlah": "biaya"
    }
  ],
  "kpi2": [
    {
      "nama": "Perjalanan Direncanakan",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Perjalanan Berjalan",
      "icon": "process",
      "tb": "perjalanan",
      "saring": {
        "status": "Berjalan"
      }
    },
    {
      "nama": "Perjalanan Selesai",
      "icon": "check",
      "tb": "perjalanan",
      "saring": {
        "status": "Selesai"
      }
    }
  ],
  "bar": {
    "judul": "Perjalanan per Kendaraan",
    "tb": "kendaraan",
    "per": "nama",
    "jumlah": "#n_perjalanan_kendaraan",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "perjalanan",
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
        "Jenis",
        "Data acuan aplikasi."
      ],
      [
        "Perjalanan",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_jenis-m_jenis":"m_jenis/m_jenis/1","m_kendaraan-m_kendaraan":"m_kendaraan/m_kendaraan/1","m_perjalanan-m_perjalanan":"m_perjalanan/m_perjalanan/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master jenis","ikon":"","nama":"Jenis","singkat":"Jenis","url":"m_jenis-m_jenis"},
    {"id":5,"parent_id":3,"deskripsi":"Data master kendaraan","ikon":"","nama":"Kendaraan","singkat":"Kendaraan","url":"m_kendaraan-m_kendaraan"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"geo","slot":4,"nama":"Perjalanan","singkat":"Perjalanan","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan perjalanan","ikon":"","nama":"Perjalanan","singkat":"Perjalanan","url":"m_perjalanan-m_perjalanan"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Perjalanan per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per kendaraan","ikon":"","nama":"Rekap Perjalanan per Kendaraan","singkat":"Perjalanan per","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
