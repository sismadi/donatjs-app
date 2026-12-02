/* Konfigurasi Affiliate dan Referral (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: affiliate-referral.data.js. */
var appInfo = {
  "nama": "Affiliate dan Referral",
  "organisasi": "Toko Contoh",
  "deskripsi": "Program afiliasi, afiliator, dan komisi klik atau penjualan.",
  "prefix": "affiliatereferral",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 30, Bandung",
      "Telp 022-0000-1119 | affiliatereferral@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Toko Contoh",
    "email": "affiliatereferral@example.com",
    "telepon": "0812-0000-1119",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_program": {"tb":"program","judul":"Program","sub":"Data master program","cols":["kode","nama","status"]},
  "m_afiliator": {"tb":"afiliator","judul":"Afiliator","sub":"Data master afiliator","cols":["kode","nama","program_id","telepon","alamat","#n_komisi_afiliator"]},
  "m_komisi": {"tb":"komisi","judul":"Komisi","sub":"Catatan komisi","cols":["nomor","tgl","nama","afiliator_id","jenis","status"],"alur":["Menunggu","Dibayar"]}
};

var appHitung = {
  "n_komisi_afiliator": {"tb":"afiliator","t":"Komisi","fmt":"angka","n":"komisi"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Komisi","tb":"komisi","meta":["nama","afiliator_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Affiliate dan Referral."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Komisi per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"komisi","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Komisi","komisi"]],"chip":"status"},
  "rekap": {"judul":"Rekap Komisi per Afiliator","sub":"Jumlah per afiliator","tb":"komisi","per":"afiliator_id","pJudul":"Afiliator","kolom":[["Jumlah"],["Komisi","komisi"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Komisi",
  "tunggu": "Menunggu",
  "tungguTeks": "belum dibayar",
  "slides": [
    {
      "kelas": "v0",
      "art": "koin",
      "judul": "Affiliate dan Referral",
      "teks": "Program afiliasi, afiliator, dan komisi klik atau penjualan.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Komisi",
          "m_komisi-m_komisi"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Komisi",
      "judul": "Dari menunggu sampai dibayar",
      "teks": "Catat komisi sekali, pantau di dashboard. Saat ini {tunggu} komisi berstatus menunggu.",
      "tombol": [
        [
          "Komisi",
          "m_komisi-m_komisi"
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
      "teks": "{program} data program dan {komisi} komisi tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Program",
          "m_program-m_program"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Program",
      "icon": "database",
      "tb": "program"
    },
    {
      "nama": "Jumlah Afiliator",
      "icon": "person",
      "tb": "afiliator"
    },
    {
      "nama": "Jumlah Komisi",
      "icon": "struk",
      "tb": "komisi"
    },
    {
      "nama": "Total Komisi",
      "icon": "koin",
      "tb": "komisi",
      "jumlah": "komisi"
    }
  ],
  "kpi2": [
    {
      "nama": "Komisi Menunggu",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Komisi Dibayar",
      "icon": "process",
      "tb": "komisi",
      "saring": {
        "status": "Dibayar"
      }
    }
  ],
  "bar": {
    "judul": "Komisi per Afiliator",
    "tb": "afiliator",
    "per": "nama",
    "jumlah": "#n_komisi_afiliator",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "komisi",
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
        "Program",
        "Data acuan aplikasi."
      ],
      [
        "Komisi",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_program-m_program":"m_program/m_program/1","m_afiliator-m_afiliator":"m_afiliator/m_afiliator/1","m_komisi-m_komisi":"m_komisi/m_komisi/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master program","ikon":"","nama":"Program","singkat":"Program","url":"m_program-m_program"},
    {"id":5,"parent_id":3,"deskripsi":"Data master afiliator","ikon":"","nama":"Afiliator","singkat":"Afiliator","url":"m_afiliator-m_afiliator"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"koin","slot":4,"nama":"Komisi","singkat":"Komisi","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan komisi","ikon":"","nama":"Komisi","singkat":"Komisi","url":"m_komisi-m_komisi"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Komisi per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per afiliator","ikon":"","nama":"Rekap Komisi per Afiliator","singkat":"Komisi per Afi","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
