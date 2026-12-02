/* Konfigurasi Kehutanan dan Lingkungan (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: kehutanan.data.js. */
var appInfo = {
  "nama": "Kehutanan dan Lingkungan",
  "organisasi": "Dinas Kehutanan Contoh",
  "deskripsi": "Petak hutan, patroli, dan temuan lapangan. Peta/GIS belum ada; lokasi berupa teks.",
  "prefix": "kehutanan",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 3, Bandung",
      "Telp 022-0000-1092 | kehutanan@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Dinas Kehutanan Contoh",
    "email": "kehutanan@example.com",
    "telepon": "0812-0000-1092",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_kawasan": {"tb":"kawasan","judul":"Kawasan","sub":"Data master kawasan","cols":["kode","nama","status"]},
  "m_petak": {"tb":"petak","judul":"Petak","sub":"Data master petak","cols":["kode","nama","kawasan_id","lokasi","status","#n_patroli_petak"]},
  "m_patroli": {"tb":"patroli","judul":"Patroli","sub":"Catatan patroli","cols":["nomor","tgl","nama","petak_id","jenis","status"],"alur":["Direncanakan","Berjalan","Selesai"]},
  "m_temuan": {"tb":"temuan","judul":"Temuan","sub":"Catatan temuan","cols":["nomor","tgl","nama","petak_id","jenis","status"],"alur":["Baru","Ditangani"]}
};

var appHitung = {
  "n_patroli_petak": {"tb":"petak","t":"Patroli","fmt":"angka","n":"patroli"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Patroli","tb":"patroli","meta":["nama","petak_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Kehutanan dan Lingkungan."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]},
  "bukti_temuan": {"judul":"Bukti Temuan","tb":"temuan","meta":["nama","petak_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Kehutanan dan Lingkungan."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Patroli per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"patroli","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Biaya","biaya"]],"chip":"status"},
  "rekap": {"judul":"Rekap Patroli per Petak","sub":"Jumlah per petak","tb":"patroli","per":"petak_id","pJudul":"Petak","kolom":[["Jumlah"],["Biaya","biaya"]],"chip":"status"},
  "bulanan_temuan": {"judul":"Temuan per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"temuan","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"]],"chip":"status"},
  "rekap_temuan": {"judul":"Rekap Temuan per Petak","sub":"Jumlah per petak","tb":"temuan","per":"petak_id","pJudul":"Petak","kolom":[["Jumlah"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Patroli",
  "tunggu": "Direncanakan",
  "tungguTeks": "belum dikerjakan",
  "slides": [
    {
      "kelas": "v0",
      "art": "database",
      "judul": "Kehutanan dan Lingkungan",
      "teks": "Petak hutan, patroli, dan temuan lapangan. Peta/GIS belum ada; lokasi berupa teks.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Patroli",
          "m_patroli-m_patroli"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Patroli",
      "judul": "Dari direncanakan sampai selesai",
      "teks": "Catat patroli sekali, pantau di dashboard. Saat ini {tunggu} patroli berstatus direncanakan.",
      "tombol": [
        [
          "Patroli",
          "m_patroli-m_patroli"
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
      "teks": "{kawasan} data kawasan dan {patroli} patroli tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Kawasan",
          "m_kawasan-m_kawasan"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Kawasan",
      "icon": "database",
      "tb": "kawasan"
    },
    {
      "nama": "Jumlah Petak",
      "icon": "person",
      "tb": "petak"
    },
    {
      "nama": "Jumlah Patroli",
      "icon": "struk",
      "tb": "patroli"
    },
    {
      "nama": "Total Biaya",
      "icon": "koin",
      "tb": "patroli",
      "jumlah": "biaya"
    }
  ],
  "kpi2": [
    {
      "nama": "Patroli Direncanakan",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Patroli Berjalan",
      "icon": "process",
      "tb": "patroli",
      "saring": {
        "status": "Berjalan"
      }
    },
    {
      "nama": "Patroli Selesai",
      "icon": "check",
      "tb": "patroli",
      "saring": {
        "status": "Selesai"
      }
    }
  ],
  "bar": {
    "judul": "Patroli per Petak",
    "tb": "petak",
    "per": "nama",
    "jumlah": "#n_patroli_petak",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "patroli",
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
        "Kawasan",
        "Data acuan aplikasi."
      ],
      [
        "Patroli",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_kawasan-m_kawasan":"m_kawasan/m_kawasan/1","m_petak-m_petak":"m_petak/m_petak/1","m_patroli-m_patroli":"m_patroli/m_patroli/1","m_temuan-m_temuan":"m_temuan/m_temuan/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua","lap-bulanan_temuan":"lap/bulanan_temuan/semua","lap-rekap_temuan":"lap/rekap_temuan/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master kawasan","ikon":"","nama":"Kawasan","singkat":"Kawasan","url":"m_kawasan-m_kawasan"},
    {"id":5,"parent_id":3,"deskripsi":"Data master petak","ikon":"","nama":"Petak","singkat":"Petak","url":"m_petak-m_petak"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"database","slot":4,"nama":"Patroli","singkat":"Patroli","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan patroli","ikon":"","nama":"Patroli","singkat":"Patroli","url":"m_patroli-m_patroli"},
    {"id":8,"parent_id":6,"deskripsi":"Catatan temuan","ikon":"","nama":"Temuan","singkat":"Temuan","url":"m_temuan-m_temuan"},
    {"id":9,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":10,"parent_id":9,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Patroli per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":11,"parent_id":9,"deskripsi":"Jumlah per petak","ikon":"","nama":"Rekap Patroli per Petak","singkat":"Patroli per Pe","url":"lap-rekap"},
    {"id":12,"parent_id":9,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Temuan per Bulan","singkat":"Bulan","url":"lap-bulanan_temuan"},
    {"id":13,"parent_id":9,"deskripsi":"Jumlah per petak","ikon":"","nama":"Rekap Temuan per Petak","singkat":"Temuan per Pet","url":"lap-rekap_temuan"},
    {"id":14,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
