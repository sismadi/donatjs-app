/* Konfigurasi Research Data Management (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: research-data.data.js. */
var appInfo = {
  "nama": "Research Data Management",
  "organisasi": "Lab Contoh",
  "deskripsi": "Proyek riset, peneliti, dan dataset beralur draf, review, terbit.",
  "prefix": "researchdata",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 24, Bandung",
      "Telp 022-0000-1113 | researchdata@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Lab Contoh",
    "email": "researchdata@example.com",
    "telepon": "0812-0000-1113",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_proyek": {"tb":"proyek","judul":"Proyek","sub":"Data master proyek","cols":["kode","nama","status"]},
  "m_peneliti": {"tb":"peneliti","judul":"Peneliti","sub":"Data master peneliti","cols":["kode","nama","proyek_id","telepon","alamat","#n_dataset_peneliti"]},
  "m_dataset": {"tb":"dataset","judul":"Dataset","sub":"Catatan dataset","cols":["nomor","tgl","nama","peneliti_id","jenis","status"],"alur":["Draf","Review","Terbit"]}
};

var appHitung = {
  "n_dataset_peneliti": {"tb":"peneliti","t":"Dataset","fmt":"angka","n":"dataset"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Dataset","tb":"dataset","meta":["nama","peneliti_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Research Data Management."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Dataset per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"dataset","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Ukuran","ukuran"]],"chip":"status"},
  "rekap": {"judul":"Rekap Dataset per Peneliti","sub":"Jumlah per peneliti","tb":"dataset","per":"peneliti_id","pJudul":"Peneliti","kolom":[["Jumlah"],["Ukuran","ukuran"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Dataset",
  "tunggu": "Draf",
  "tungguTeks": "belum terbit",
  "slides": [
    {
      "kelas": "v0",
      "art": "database",
      "judul": "Research Data Management",
      "teks": "Proyek riset, peneliti, dan dataset beralur draf, review, terbit.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Dataset",
          "m_dataset-m_dataset"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Dataset",
      "judul": "Dari draf sampai terbit",
      "teks": "Catat dataset sekali, pantau di dashboard. Saat ini {tunggu} dataset berstatus draf.",
      "tombol": [
        [
          "Dataset",
          "m_dataset-m_dataset"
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
      "teks": "{proyek} data proyek dan {dataset} dataset tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Proyek",
          "m_proyek-m_proyek"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Proyek",
      "icon": "database",
      "tb": "proyek"
    },
    {
      "nama": "Jumlah Peneliti",
      "icon": "person",
      "tb": "peneliti"
    },
    {
      "nama": "Jumlah Dataset",
      "icon": "struk",
      "tb": "dataset"
    },
    {
      "nama": "Total Ukuran",
      "icon": "koin",
      "tb": "dataset",
      "jumlah": "ukuran"
    }
  ],
  "kpi2": [
    {
      "nama": "Dataset Draf",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Dataset Review",
      "icon": "process",
      "tb": "dataset",
      "saring": {
        "status": "Review"
      }
    },
    {
      "nama": "Dataset Terbit",
      "icon": "check",
      "tb": "dataset",
      "saring": {
        "status": "Terbit"
      }
    }
  ],
  "bar": {
    "judul": "Dataset per Peneliti",
    "tb": "peneliti",
    "per": "nama",
    "jumlah": "#n_dataset_peneliti",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "dataset",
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
        "Proyek",
        "Data acuan aplikasi."
      ],
      [
        "Dataset",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_proyek-m_proyek":"m_proyek/m_proyek/1","m_peneliti-m_peneliti":"m_peneliti/m_peneliti/1","m_dataset-m_dataset":"m_dataset/m_dataset/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master proyek","ikon":"","nama":"Proyek","singkat":"Proyek","url":"m_proyek-m_proyek"},
    {"id":5,"parent_id":3,"deskripsi":"Data master peneliti","ikon":"","nama":"Peneliti","singkat":"Peneliti","url":"m_peneliti-m_peneliti"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"database","slot":4,"nama":"Dataset","singkat":"Dataset","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan dataset","ikon":"","nama":"Dataset","singkat":"Dataset","url":"m_dataset-m_dataset"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Dataset per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per peneliti","ikon":"","nama":"Rekap Dataset per Peneliti","singkat":"Dataset per Pe","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
