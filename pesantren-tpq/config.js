/* Konfigurasi Pesantren dan Manajemen TPQ (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: pesantren-tpq.data.js. */
var appInfo = {
  "nama": "Pesantren dan Manajemen TPQ",
  "organisasi": "Pesantren Contoh",
  "deskripsi": "Santri per kelas, penilaian hafalan atau akademik, dan rekap nilai.",
  "prefix": "pesantrentpq",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 25, Bandung",
      "Telp 022-0000-1114 | pesantrentpq@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Pesantren Contoh",
    "email": "pesantrentpq@example.com",
    "telepon": "0812-0000-1114",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_kelas": {"tb":"kelas","judul":"Kelas","sub":"Data master kelas","cols":["kode","nama","status"]},
  "m_santri": {"tb":"santri","judul":"Santri","sub":"Data master santri","cols":["kode","nama","kelas_id","telepon","alamat","#n_penilaian_santri"]},
  "m_penilaian": {"tb":"penilaian","judul":"Penilaian","sub":"Catatan penilaian","cols":["nomor","tgl","nama","santri_id","jenis","status"],"alur":["Dicatat","Dinilai"]}
};

var appHitung = {
  "n_penilaian_santri": {"tb":"santri","t":"Penilaian","fmt":"angka","n":"penilaian"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Penilaian","tb":"penilaian","meta":["nama","santri_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Pesantren dan Manajemen TPQ."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Penilaian per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"penilaian","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Nilai","nilai"]],"chip":"status"},
  "rekap": {"judul":"Rekap Penilaian per Santri","sub":"Jumlah per santri","tb":"penilaian","per":"santri_id","pJudul":"Santri","kolom":[["Jumlah"],["Nilai","nilai"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Penilaian",
  "tunggu": "Dicatat",
  "tungguTeks": "belum dinilai",
  "slides": [
    {
      "kelas": "v0",
      "art": "edu",
      "judul": "Pesantren dan Manajemen TPQ",
      "teks": "Santri per kelas, penilaian hafalan atau akademik, dan rekap nilai.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Penilaian",
          "m_penilaian-m_penilaian"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Penilaian",
      "judul": "Dari dicatat sampai dinilai",
      "teks": "Catat penilaian sekali, pantau di dashboard. Saat ini {tunggu} penilaian berstatus dicatat.",
      "tombol": [
        [
          "Penilaian",
          "m_penilaian-m_penilaian"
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
      "teks": "{kelas} data kelas dan {penilaian} penilaian tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Kelas",
          "m_kelas-m_kelas"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Kelas",
      "icon": "database",
      "tb": "kelas"
    },
    {
      "nama": "Jumlah Santri",
      "icon": "person",
      "tb": "santri"
    },
    {
      "nama": "Jumlah Penilaian",
      "icon": "struk",
      "tb": "penilaian"
    },
    {
      "nama": "Total Nilai",
      "icon": "koin",
      "tb": "penilaian",
      "jumlah": "nilai"
    }
  ],
  "kpi2": [
    {
      "nama": "Penilaian Dicatat",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Penilaian Dinilai",
      "icon": "process",
      "tb": "penilaian",
      "saring": {
        "status": "Dinilai"
      }
    }
  ],
  "bar": {
    "judul": "Penilaian per Santri",
    "tb": "santri",
    "per": "nama",
    "jumlah": "#n_penilaian_santri",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "penilaian",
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
        "Kelas",
        "Data acuan aplikasi."
      ],
      [
        "Penilaian",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_kelas-m_kelas":"m_kelas/m_kelas/1","m_santri-m_santri":"m_santri/m_santri/1","m_penilaian-m_penilaian":"m_penilaian/m_penilaian/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master kelas","ikon":"","nama":"Kelas","singkat":"Kelas","url":"m_kelas-m_kelas"},
    {"id":5,"parent_id":3,"deskripsi":"Data master santri","ikon":"","nama":"Santri","singkat":"Santri","url":"m_santri-m_santri"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"edu","slot":4,"nama":"Penilaian","singkat":"Penilaian","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan penilaian","ikon":"","nama":"Penilaian","singkat":"Penilaian","url":"m_penilaian-m_penilaian"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Penilaian per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per santri","ikon":"","nama":"Rekap Penilaian per Santri","singkat":"Penilaian per ","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
