/* Konfigurasi Manajemen Proyek (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: manajemen-proyek.data.js. */
var appInfo = {
  "nama": "Manajemen Proyek",
  "organisasi": "Tim Contoh",
  "deskripsi": "Proyek, tugas berprioritas, status pengerjaan, dan catatan tindak lanjut.",
  "prefix": "manajemenproyek",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 10, Bandung",
      "Telp 022-0000-1009 | manajemenproyek@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Tim Contoh",
    "email": "manajemenproyek@example.com",
    "telepon": "0812-0000-1009",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_proyek": {"tb":"proyek","judul":"Proyek","sub":"Data master proyek","cols":["kode","nama","status","#n_tugas_proyek"]},
  "m_tugas": {"tb":"tugas","judul":"Tugas","sub":"Catatan tugas","cols":["nomor","tgl","nama","pengaju","proyek_id","status"],"alur":["Todo","Dikerjakan","Selesai"],"anak":[{"tb":"tindak_tugas","cols":["tgl","nama","petugas"]}]}
};

var appHitung = {
  "n_tugas_proyek": {"tb":"proyek","t":"Tugas","fmt":"angka","n":"tugas"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Tugas","tb":"tugas","meta":["nama","pengaju","proyek_id"],"catatan":["Dokumen ini dicetak dari aplikasi Manajemen Proyek."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"tindak_tugas","cols":["tgl","nama","petugas"]},"ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Tugas per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"tugas","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"]],"chip":"status"},
  "rekap": {"judul":"Rekap Tugas per Proyek","sub":"Jumlah per proyek","tb":"tugas","per":"proyek_id","pJudul":"Proyek","kolom":[["Jumlah"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Tugas",
  "tunggu": "Todo",
  "tungguTeks": "belum dikerjakan",
  "slides": [
    {
      "kelas": "v0",
      "art": "check",
      "judul": "Manajemen Proyek",
      "teks": "Proyek, tugas berprioritas, status pengerjaan, dan catatan tindak lanjut.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Tugas",
          "m_tugas-m_tugas"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Tugas",
      "judul": "Dari todo sampai selesai",
      "teks": "Catat tugas sekali, pantau di dashboard. Saat ini {tunggu} tugas berstatus todo.",
      "tombol": [
        [
          "Tugas",
          "m_tugas-m_tugas"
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
      "teks": "{proyek} data proyek dan {tugas} tugas tercatat. Rekap dibaca dari data yang sama.",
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
      "nama": "Jumlah Tugas",
      "icon": "struk",
      "tb": "tugas"
    }
  ],
  "kpi2": [
    {
      "nama": "Tugas Todo",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Tugas Dikerjakan",
      "icon": "process",
      "tb": "tugas",
      "saring": {
        "status": "Dikerjakan"
      }
    },
    {
      "nama": "Tugas Selesai",
      "icon": "check",
      "tb": "tugas",
      "saring": {
        "status": "Selesai"
      }
    }
  ],
  "bar": {
    "judul": "Tugas per Proyek",
    "tb": "proyek",
    "per": "nama",
    "jumlah": "#n_tugas_proyek",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "tugas",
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
        "Tugas",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_proyek-m_proyek":"m_proyek/m_proyek/1","m_tugas-m_tugas":"m_tugas/m_tugas/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master proyek","ikon":"","nama":"Proyek","singkat":"Proyek","url":"m_proyek-m_proyek"},
    {"id":5,"parent_id":0,"deskripsi":"","ikon":"check","slot":4,"nama":"Tugas","singkat":"Tugas","url":""},
    {"id":6,"parent_id":5,"deskripsi":"Catatan tugas","ikon":"","nama":"Tugas","singkat":"Tugas","url":"m_tugas-m_tugas"},
    {"id":7,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":8,"parent_id":7,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Tugas per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":9,"parent_id":7,"deskripsi":"Jumlah per proyek","ikon":"","nama":"Rekap Tugas per Proyek","singkat":"Tugas per Proy","url":"lap-rekap"},
    {"id":10,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
