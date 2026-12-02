/* Konfigurasi Job Portal dan Rekrutmen (ATS) (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: job-portal.data.js. */
var appInfo = {
  "nama": "Job Portal dan Rekrutmen (ATS)",
  "organisasi": "Perusahaan Contoh",
  "deskripsi": "Lowongan, pelamar, dan tahap seleksi sampai diterima.",
  "prefix": "jobportal",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 72, Bandung",
      "Telp 022-0000-1071 | jobportal@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Perusahaan Contoh",
    "email": "jobportal@example.com",
    "telepon": "0812-0000-1071",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_lowongan": {"tb":"lowongan","judul":"Lowongan","sub":"Data master lowongan","cols":["kode","nama","status"]},
  "m_pelamar": {"tb":"pelamar","judul":"Pelamar","sub":"Data master pelamar","cols":["kode","nama","lowongan_id","telepon","alamat","#n_lamaran_pelamar"]},
  "m_lamaran": {"tb":"lamaran","judul":"Lamaran","sub":"Catatan lamaran","cols":["nomor","tgl","nama","pelamar_id","jenis","status"],"alur":["Masuk","Seleksi","Diterima"]}
};

var appHitung = {
  "n_lamaran_pelamar": {"tb":"pelamar","t":"Lamaran","fmt":"angka","n":"lamaran"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Lamaran","tb":"lamaran","meta":["nama","pelamar_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Job Portal dan Rekrutmen (ATS)."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Lamaran per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"lamaran","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Skor","skor"]],"chip":"status"},
  "rekap": {"judul":"Rekap Lamaran per Pelamar","sub":"Jumlah per pelamar","tb":"lamaran","per":"pelamar_id","pJudul":"Pelamar","kolom":[["Jumlah"],["Skor","skor"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Lamaran",
  "tunggu": "Masuk",
  "tungguTeks": "belum diseleksi",
  "slides": [
    {
      "kelas": "v0",
      "art": "person",
      "judul": "Job Portal dan Rekrutmen (ATS)",
      "teks": "Lowongan, pelamar, dan tahap seleksi sampai diterima.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Lamaran",
          "m_lamaran-m_lamaran"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Lamaran",
      "judul": "Dari masuk sampai diterima",
      "teks": "Catat lamaran sekali, pantau di dashboard. Saat ini {tunggu} lamaran berstatus masuk.",
      "tombol": [
        [
          "Lamaran",
          "m_lamaran-m_lamaran"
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
      "teks": "{lowongan} data lowongan dan {lamaran} lamaran tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Lowongan",
          "m_lowongan-m_lowongan"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Lowongan",
      "icon": "database",
      "tb": "lowongan"
    },
    {
      "nama": "Jumlah Pelamar",
      "icon": "person",
      "tb": "pelamar"
    },
    {
      "nama": "Jumlah Lamaran",
      "icon": "struk",
      "tb": "lamaran"
    },
    {
      "nama": "Total Skor",
      "icon": "koin",
      "tb": "lamaran",
      "jumlah": "skor"
    }
  ],
  "kpi2": [
    {
      "nama": "Lamaran Masuk",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Lamaran Seleksi",
      "icon": "process",
      "tb": "lamaran",
      "saring": {
        "status": "Seleksi"
      }
    },
    {
      "nama": "Lamaran Diterima",
      "icon": "check",
      "tb": "lamaran",
      "saring": {
        "status": "Diterima"
      }
    }
  ],
  "bar": {
    "judul": "Lamaran per Pelamar",
    "tb": "pelamar",
    "per": "nama",
    "jumlah": "#n_lamaran_pelamar",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "lamaran",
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
        "Lowongan",
        "Data acuan aplikasi."
      ],
      [
        "Lamaran",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_lowongan-m_lowongan":"m_lowongan/m_lowongan/1","m_pelamar-m_pelamar":"m_pelamar/m_pelamar/1","m_lamaran-m_lamaran":"m_lamaran/m_lamaran/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master lowongan","ikon":"","nama":"Lowongan","singkat":"Lowongan","url":"m_lowongan-m_lowongan"},
    {"id":5,"parent_id":3,"deskripsi":"Data master pelamar","ikon":"","nama":"Pelamar","singkat":"Pelamar","url":"m_pelamar-m_pelamar"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"person","slot":4,"nama":"Lamaran","singkat":"Lamaran","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan lamaran","ikon":"","nama":"Lamaran","singkat":"Lamaran","url":"m_lamaran-m_lamaran"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Lamaran per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per pelamar","ikon":"","nama":"Rekap Lamaran per Pelamar","singkat":"Lamaran per Pe","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
