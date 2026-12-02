/* Konfigurasi Resep dan Meal Planner (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: resep-meal-planner.data.js. */
var appInfo = {
  "nama": "Resep dan Meal Planner",
  "organisasi": "Dapur Rumah",
  "deskripsi": "Simpan resep, hitung biaya bahan, dan jadwalkan menu masak.",
  "prefix": "resepmealplanner",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 87, Bandung",
      "Telp 022-0000-1086 | resepmealplanner@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Dapur Rumah",
    "email": "resepmealplanner@example.com",
    "telepon": "0812-0000-1086",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_bahan": {"tb":"bahan","judul":"Bahan","sub":"Data master bahan","cols":["kode","nama","satuan","status","#n_komposisi_bahan"]},
  "m_resep": {"tb":"resep","judul":"Resep","sub":"Catatan resep","cols":["nomor","tgl","nama","kategori","porsi","#total_resep","status"],"alur":["Rencana","Dimasak","Selesai"],"anak":[{"tb":"komposisi","cols":["bahan_id","jumlah","harga","#jml_komposisi"]}]}
};

var appHitung = {
  "jml_komposisi": {"tb":"komposisi","t":"Subtotal","kali":["jumlah","harga"]},
  "total_resep": {"tb":"resep","t":"Total","jumlah":{"tb":"komposisi","kol":"#jml_komposisi"}},
  "n_komposisi_bahan": {"tb":"bahan","t":"Komposisi bahan","fmt":"angka","n":"komposisi"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Resep","tb":"resep","meta":["nama","kategori","porsi"],"catatan":["Dokumen ini dicetak dari aplikasi Resep dan Meal Planner."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"komposisi","cols":["bahan_id","jumlah","harga","#jml_komposisi"]},"ringkas":["#total_resep"],"terbilang":"#total_resep","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Resep per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"resep","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Total","#total_resep"]],"chip":"status"},
  "rekap": {"judul":"Rekap Resep per Status","sub":"Jumlah per status","tb":"resep","per":"status","pJudul":"Status","kolom":[["Jumlah"],["Total","#total_resep"]]}
};

var appBeranda = {
  "istilah": "Resep",
  "tunggu": "Rencana",
  "tungguTeks": "belum dimasak",
  "slides": [
    {
      "kelas": "v0",
      "art": "buku",
      "judul": "Resep dan Meal Planner",
      "teks": "Simpan resep, hitung biaya bahan, dan jadwalkan menu masak.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Resep",
          "m_resep-m_resep"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Resep",
      "judul": "Dari rencana sampai selesai",
      "teks": "Catat resep sekali, pantau di dashboard. Saat ini {tunggu} resep berstatus rencana.",
      "tombol": [
        [
          "Resep",
          "m_resep-m_resep"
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
      "teks": "{bahan} data bahan dan {resep} resep tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Bahan",
          "m_bahan-m_bahan"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Bahan",
      "icon": "database",
      "tb": "bahan"
    },
    {
      "nama": "Jumlah Resep",
      "icon": "struk",
      "tb": "resep"
    },
    {
      "nama": "Total Resep",
      "icon": "koin",
      "tb": "resep",
      "jumlah": "#total_resep"
    }
  ],
  "kpi2": [
    {
      "nama": "Resep Rencana",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Resep Dimasak",
      "icon": "process",
      "tb": "resep",
      "saring": {
        "status": "Dimasak"
      }
    },
    {
      "nama": "Resep Selesai",
      "icon": "check",
      "tb": "resep",
      "saring": {
        "status": "Selesai"
      }
    }
  ],
  "bar": {
    "judul": "Komposisi bahan per Bahan",
    "tb": "bahan",
    "per": "nama",
    "jumlah": "#n_komposisi_bahan",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "resep",
    "tgl": "tgl",
    "kolom": [
      "nomor",
      "tgl",
      "nama",
      "#total_resep"
    ]
  },
  "alur": {
    "judul": "Satu alur dari data ke laporan",
    "teks": "Setiap catatan dibuat sekali, lalu dipakai oleh cetak, laporan, dan dashboard.",
    "langkah": [
      [
        "Bahan",
        "Data acuan aplikasi."
      ],
      [
        "Resep",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_bahan-m_bahan":"m_bahan/m_bahan/1","m_resep-m_resep":"m_resep/m_resep/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/1"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master bahan","ikon":"","nama":"Bahan","singkat":"Bahan","url":"m_bahan-m_bahan"},
    {"id":5,"parent_id":0,"deskripsi":"","ikon":"buku","slot":4,"nama":"Resep","singkat":"Resep","url":""},
    {"id":6,"parent_id":5,"deskripsi":"Catatan resep","ikon":"","nama":"Resep","singkat":"Resep","url":"m_resep-m_resep"},
    {"id":7,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":8,"parent_id":7,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Resep per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":9,"parent_id":7,"deskripsi":"Jumlah per status","ikon":"","nama":"Rekap Resep per Status","singkat":"Resep per Stat","url":"lap-rekap"},
    {"id":10,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
