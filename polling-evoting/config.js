/* Konfigurasi Polling dan E-Voting Organisasi (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: polling-evoting.data.js. */
var appInfo = {
  "nama": "Polling dan E-Voting Organisasi",
  "organisasi": "Organisasi Contoh",
  "deskripsi": "Polling, pilihan, dan suara tercatat per kode anonim. Anonimitas dan integritas kriptografis belum ada; hanya untuk pemungutan suara tidak kritis.",
  "prefix": "pollingevoting",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 34, Bandung",
      "Telp 022-0000-1123 | pollingevoting@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Organisasi Contoh",
    "email": "pollingevoting@example.com",
    "telepon": "0812-0000-1123",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_polling": {"tb":"polling","judul":"Polling","sub":"Data master polling","cols":["kode","nama","status"]},
  "m_pilihan": {"tb":"pilihan","judul":"Pilihan","sub":"Data master pilihan","cols":["kode","nama","polling_id","status","#n_suara_pilihan"]},
  "m_suara": {"tb":"suara","judul":"Suara","sub":"Catatan suara","cols":["nomor","tgl","nama","pilihan_id","status"],"alur":["Sah","Batal"]}
};

var appHitung = {
  "n_suara_pilihan": {"tb":"pilihan","t":"Suara","fmt":"angka","n":"suara"}
};

var appCetak = {

};

var appLaporan = {
  "bulanan": {"judul":"Suara per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"suara","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"]],"chip":"status"},
  "rekap": {"judul":"Rekap Suara per Pilihan","sub":"Jumlah per pilihan","tb":"suara","per":"pilihan_id","pJudul":"Pilihan","kolom":[["Jumlah"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Suara",
  "tunggu": "Sah",
  "tungguTeks": "belum disahkan",
  "slides": [
    {
      "kelas": "v0",
      "art": "check",
      "judul": "Polling dan E-Voting Organisasi",
      "teks": "Polling, pilihan, dan suara tercatat per kode anonim. Anonimitas dan integritas kriptografis belum ada; hanya untuk pemungutan suara tidak kritis.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Suara",
          "m_suara-m_suara"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Suara",
      "judul": "Dari sah sampai batal",
      "teks": "Catat suara sekali, pantau di dashboard. Saat ini {tunggu} suara berstatus sah.",
      "tombol": [
        [
          "Suara",
          "m_suara-m_suara"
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
      "teks": "{polling} data polling dan {suara} suara tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Polling",
          "m_polling-m_polling"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Polling",
      "icon": "database",
      "tb": "polling"
    },
    {
      "nama": "Jumlah Pilihan",
      "icon": "person",
      "tb": "pilihan"
    },
    {
      "nama": "Jumlah Suara",
      "icon": "struk",
      "tb": "suara"
    }
  ],
  "kpi2": [
    {
      "nama": "Suara Sah",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Suara Batal",
      "icon": "process",
      "tb": "suara",
      "saring": {
        "status": "Batal"
      }
    }
  ],
  "bar": {
    "judul": "Suara per Pilihan",
    "tb": "pilihan",
    "per": "nama",
    "jumlah": "#n_suara_pilihan",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "suara",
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
        "Polling",
        "Data acuan aplikasi."
      ],
      [
        "Suara",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_polling-m_polling":"m_polling/m_polling/1","m_pilihan-m_pilihan":"m_pilihan/m_pilihan/1","m_suara-m_suara":"m_suara/m_suara/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master polling","ikon":"","nama":"Polling","singkat":"Polling","url":"m_polling-m_polling"},
    {"id":5,"parent_id":3,"deskripsi":"Data master pilihan","ikon":"","nama":"Pilihan","singkat":"Pilihan","url":"m_pilihan-m_pilihan"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"check","slot":4,"nama":"Suara","singkat":"Suara","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan suara","ikon":"","nama":"Suara","singkat":"Suara","url":"m_suara-m_suara"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Suara per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per pilihan","ikon":"","nama":"Rekap Suara per Pilihan","singkat":"Suara per Pili","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
