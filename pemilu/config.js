/* Konfigurasi Manajemen Pemilu (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: pemilu.data.js. */
var appInfo = {
  "nama": "Manajemen Pemilu",
  "organisasi": "Panitia Contoh",
  "deskripsi": "Daerah pemilihan, calon, dan rekap suara per tingkat. Aturan regulasi pemilu belum dimodelkan.",
  "prefix": "pemilu",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 49, Bandung",
      "Telp 022-0000-1048 | pemilu@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Panitia Contoh",
    "email": "pemilu@example.com",
    "telepon": "0812-0000-1048",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_dapil": {"tb":"dapil","judul":"Dapil","sub":"Data master dapil","cols":["kode","nama","status"]},
  "m_calon": {"tb":"calon","judul":"Calon","sub":"Data master calon","cols":["kode","nama","dapil_id","telepon","alamat","#n_rekap_calon"]},
  "m_rekap": {"tb":"rekap","judul":"Rekap","sub":"Catatan rekap","cols":["nomor","tgl","nama","calon_id","jenis","status"],"alur":["Dicatat","Disahkan"]}
};

var appHitung = {
  "n_rekap_calon": {"tb":"calon","t":"Rekap","fmt":"angka","n":"rekap"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Rekap","tb":"rekap","meta":["nama","calon_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Manajemen Pemilu."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Rekap per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"rekap","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Suara","suara"]],"chip":"status"},
  "rekap": {"judul":"Rekap Rekap per Calon","sub":"Jumlah per calon","tb":"rekap","per":"calon_id","pJudul":"Calon","kolom":[["Jumlah"],["Suara","suara"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Rekap",
  "tunggu": "Dicatat",
  "tungguTeks": "belum disahkan",
  "slides": [
    {
      "kelas": "v0",
      "art": "check",
      "judul": "Manajemen Pemilu",
      "teks": "Daerah pemilihan, calon, dan rekap suara per tingkat. Aturan regulasi pemilu belum dimodelkan.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Rekap",
          "m_rekap-m_rekap"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Rekap",
      "judul": "Dari dicatat sampai disahkan",
      "teks": "Catat rekap sekali, pantau di dashboard. Saat ini {tunggu} rekap berstatus dicatat.",
      "tombol": [
        [
          "Rekap",
          "m_rekap-m_rekap"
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
      "teks": "{dapil} data dapil dan {rekap} rekap tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Dapil",
          "m_dapil-m_dapil"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Dapil",
      "icon": "database",
      "tb": "dapil"
    },
    {
      "nama": "Jumlah Calon",
      "icon": "person",
      "tb": "calon"
    },
    {
      "nama": "Jumlah Rekap",
      "icon": "struk",
      "tb": "rekap"
    },
    {
      "nama": "Total Suara",
      "icon": "koin",
      "tb": "rekap",
      "jumlah": "suara"
    }
  ],
  "kpi2": [
    {
      "nama": "Rekap Dicatat",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Rekap Disahkan",
      "icon": "process",
      "tb": "rekap",
      "saring": {
        "status": "Disahkan"
      }
    }
  ],
  "bar": {
    "judul": "Rekap per Calon",
    "tb": "calon",
    "per": "nama",
    "jumlah": "#n_rekap_calon",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "rekap",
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
        "Dapil",
        "Data acuan aplikasi."
      ],
      [
        "Rekap",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_dapil-m_dapil":"m_dapil/m_dapil/1","m_calon-m_calon":"m_calon/m_calon/1","m_rekap-m_rekap":"m_rekap/m_rekap/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master dapil","ikon":"","nama":"Dapil","singkat":"Dapil","url":"m_dapil-m_dapil"},
    {"id":5,"parent_id":3,"deskripsi":"Data master calon","ikon":"","nama":"Calon","singkat":"Calon","url":"m_calon-m_calon"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"check","slot":4,"nama":"Rekap","singkat":"Rekap","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan rekap","ikon":"","nama":"Rekap","singkat":"Rekap","url":"m_rekap-m_rekap"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Rekap per Bulan","singkat":"per Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per calon","ikon":"","nama":"Rekap Rekap per Calon","singkat":"Rekap per Calo","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
