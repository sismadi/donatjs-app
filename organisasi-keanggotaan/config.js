/* Konfigurasi Manajemen Organisasi dan Keanggotaan (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: organisasi-keanggotaan.data.js. */
var appInfo = {
  "nama": "Manajemen Organisasi dan Keanggotaan",
  "organisasi": "Organisasi Contoh",
  "deskripsi": "Anggota per bidang, iuran, dan rekap keanggotaan.",
  "prefix": "organisasikeanggotaan",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 47, Bandung",
      "Telp 022-0000-1136 | organisasikeanggotaan@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Organisasi Contoh",
    "email": "organisasikeanggotaan@example.com",
    "telepon": "0812-0000-1136",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_bidang": {"tb":"bidang","judul":"Bidang","sub":"Data master bidang","cols":["kode","nama","status"]},
  "m_anggota": {"tb":"anggota","judul":"Anggota","sub":"Data master anggota","cols":["kode","nama","bidang_id","telepon","alamat","#n_iuran_anggota"]},
  "m_iuran": {"tb":"iuran","judul":"Iuran","sub":"Catatan iuran","cols":["nomor","tgl","nama","anggota_id","jenis","status"],"alur":["Dicatat","Lunas"]}
};

var appHitung = {
  "n_iuran_anggota": {"tb":"anggota","t":"Iuran","fmt":"angka","n":"iuran"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Iuran","tb":"iuran","meta":["nama","anggota_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Manajemen Organisasi dan Keanggotaan."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Iuran per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"iuran","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Nominal","nominal"]],"chip":"status"},
  "rekap": {"judul":"Rekap Iuran per Anggota","sub":"Jumlah per anggota","tb":"iuran","per":"anggota_id","pJudul":"Anggota","kolom":[["Jumlah"],["Nominal","nominal"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Iuran",
  "tunggu": "Dicatat",
  "tungguTeks": "belum diverifikasi",
  "slides": [
    {
      "kelas": "v0",
      "art": "person",
      "judul": "Manajemen Organisasi dan Keanggotaan",
      "teks": "Anggota per bidang, iuran, dan rekap keanggotaan.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Iuran",
          "m_iuran-m_iuran"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Iuran",
      "judul": "Dari dicatat sampai lunas",
      "teks": "Catat iuran sekali, pantau di dashboard. Saat ini {tunggu} iuran berstatus dicatat.",
      "tombol": [
        [
          "Iuran",
          "m_iuran-m_iuran"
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
      "teks": "{bidang} data bidang dan {iuran} iuran tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Bidang",
          "m_bidang-m_bidang"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Bidang",
      "icon": "database",
      "tb": "bidang"
    },
    {
      "nama": "Jumlah Anggota",
      "icon": "person",
      "tb": "anggota"
    },
    {
      "nama": "Jumlah Iuran",
      "icon": "struk",
      "tb": "iuran"
    },
    {
      "nama": "Total Nominal",
      "icon": "koin",
      "tb": "iuran",
      "jumlah": "nominal"
    }
  ],
  "kpi2": [
    {
      "nama": "Iuran Dicatat",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Iuran Lunas",
      "icon": "process",
      "tb": "iuran",
      "saring": {
        "status": "Lunas"
      }
    }
  ],
  "bar": {
    "judul": "Iuran per Anggota",
    "tb": "anggota",
    "per": "nama",
    "jumlah": "#n_iuran_anggota",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "iuran",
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
        "Bidang",
        "Data acuan aplikasi."
      ],
      [
        "Iuran",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_bidang-m_bidang":"m_bidang/m_bidang/1","m_anggota-m_anggota":"m_anggota/m_anggota/1","m_iuran-m_iuran":"m_iuran/m_iuran/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master bidang","ikon":"","nama":"Bidang","singkat":"Bidang","url":"m_bidang-m_bidang"},
    {"id":5,"parent_id":3,"deskripsi":"Data master anggota","ikon":"","nama":"Anggota","singkat":"Anggota","url":"m_anggota-m_anggota"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"person","slot":4,"nama":"Iuran","singkat":"Iuran","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan iuran","ikon":"","nama":"Iuran","singkat":"Iuran","url":"m_iuran-m_iuran"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Iuran per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per anggota","ikon":"","nama":"Rekap Iuran per Anggota","singkat":"Iuran per Angg","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
