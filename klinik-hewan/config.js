/* Konfigurasi Klinik Hewan (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: klinik-hewan.data.js. */
var appInfo = {
  "nama": "Klinik Hewan",
  "organisasi": "Klinik Hewan Contoh",
  "deskripsi": "Hewan per spesies, kunjungan periksa atau vaksin, dan biaya.",
  "prefix": "klinikhewan",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 49, Bandung",
      "Telp 022-0000-1138 | klinikhewan@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Klinik Hewan Contoh",
    "email": "klinikhewan@example.com",
    "telepon": "0812-0000-1138",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_spesies": {"tb":"spesies","judul":"Spesies","sub":"Data master spesies","cols":["kode","nama","status"]},
  "m_hewan": {"tb":"hewan","judul":"Hewan","sub":"Data master hewan","cols":["kode","nama","spesies_id","telepon","alamat","#n_kunjungan_hewan"]},
  "m_kunjungan": {"tb":"kunjungan","judul":"Kunjungan","sub":"Catatan kunjungan","cols":["nomor","tgl","nama","hewan_id","jenis","status"],"alur":["Dicatat","Dibayar"]}
};

var appHitung = {
  "n_kunjungan_hewan": {"tb":"hewan","t":"Kunjungan","fmt":"angka","n":"kunjungan"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Kunjungan","tb":"kunjungan","meta":["nama","hewan_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Klinik Hewan."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Kunjungan per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"kunjungan","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Biaya","biaya"]],"chip":"status"},
  "rekap": {"judul":"Rekap Kunjungan per Hewan","sub":"Jumlah per hewan","tb":"kunjungan","per":"hewan_id","pJudul":"Hewan","kolom":[["Jumlah"],["Biaya","biaya"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Kunjungan",
  "tunggu": "Dicatat",
  "tungguTeks": "belum dibayar",
  "slides": [
    {
      "kelas": "v0",
      "art": "house",
      "judul": "Klinik Hewan",
      "teks": "Hewan per spesies, kunjungan periksa atau vaksin, dan biaya.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Kunjungan",
          "m_kunjungan-m_kunjungan"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Kunjungan",
      "judul": "Dari dicatat sampai dibayar",
      "teks": "Catat kunjungan sekali, pantau di dashboard. Saat ini {tunggu} kunjungan berstatus dicatat.",
      "tombol": [
        [
          "Kunjungan",
          "m_kunjungan-m_kunjungan"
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
      "teks": "{spesies} data spesies dan {kunjungan} kunjungan tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Spesies",
          "m_spesies-m_spesies"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Spesies",
      "icon": "database",
      "tb": "spesies"
    },
    {
      "nama": "Jumlah Hewan",
      "icon": "person",
      "tb": "hewan"
    },
    {
      "nama": "Jumlah Kunjungan",
      "icon": "struk",
      "tb": "kunjungan"
    },
    {
      "nama": "Total Biaya",
      "icon": "koin",
      "tb": "kunjungan",
      "jumlah": "biaya"
    }
  ],
  "kpi2": [
    {
      "nama": "Kunjungan Dicatat",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Kunjungan Dibayar",
      "icon": "process",
      "tb": "kunjungan",
      "saring": {
        "status": "Dibayar"
      }
    }
  ],
  "bar": {
    "judul": "Kunjungan per Hewan",
    "tb": "hewan",
    "per": "nama",
    "jumlah": "#n_kunjungan_hewan",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "kunjungan",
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
        "Spesies",
        "Data acuan aplikasi."
      ],
      [
        "Kunjungan",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_spesies-m_spesies":"m_spesies/m_spesies/1","m_hewan-m_hewan":"m_hewan/m_hewan/1","m_kunjungan-m_kunjungan":"m_kunjungan/m_kunjungan/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master spesies","ikon":"","nama":"Spesies","singkat":"Spesies","url":"m_spesies-m_spesies"},
    {"id":5,"parent_id":3,"deskripsi":"Data master hewan","ikon":"","nama":"Hewan","singkat":"Hewan","url":"m_hewan-m_hewan"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"house","slot":4,"nama":"Kunjungan","singkat":"Kunjungan","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan kunjungan","ikon":"","nama":"Kunjungan","singkat":"Kunjungan","url":"m_kunjungan-m_kunjungan"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Kunjungan per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per hewan","ikon":"","nama":"Rekap Kunjungan per Hewan","singkat":"Kunjungan per ","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
