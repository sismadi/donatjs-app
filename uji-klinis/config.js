/* Konfigurasi Manajemen Uji Klinis (Pencatat) (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: uji-klinis.data.js. */
var appInfo = {
  "nama": "Manajemen Uji Klinis (Pencatat)",
  "organisasi": "Pusat Penelitian Contoh",
  "deskripsi": "Studi, subjek, dan kunjungan protokol. Kepatuhan regulasi uji klinis tidak dimodelkan; data contoh fiktif.",
  "prefix": "ujiklinis",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 51, Bandung",
      "Telp 022-0000-1140 | ujiklinis@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Pusat Penelitian Contoh",
    "email": "ujiklinis@example.com",
    "telepon": "0812-0000-1140",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_studi": {"tb":"studi","judul":"Studi","sub":"Data master studi","cols":["kode","nama","status"]},
  "m_subjek": {"tb":"subjek","judul":"Subjek","sub":"Data master subjek","cols":["kode","nama","studi_id","telepon","alamat","#n_kunjungan_subjek"]},
  "m_kunjungan": {"tb":"kunjungan","judul":"Kunjungan","sub":"Catatan kunjungan","cols":["nomor","tgl","nama","subjek_id","jenis","status"],"alur":["Dijadwalkan","Selesai"]}
};

var appHitung = {
  "n_kunjungan_subjek": {"tb":"subjek","t":"Kunjungan","fmt":"angka","n":"kunjungan"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Kunjungan","tb":"kunjungan","meta":["nama","subjek_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Manajemen Uji Klinis (Pencatat)."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Kunjungan per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"kunjungan","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Skor","skor"]],"chip":"status"},
  "rekap": {"judul":"Rekap Kunjungan per Subjek","sub":"Jumlah per subjek","tb":"kunjungan","per":"subjek_id","pJudul":"Subjek","kolom":[["Jumlah"],["Skor","skor"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Kunjungan",
  "tunggu": "Dijadwalkan",
  "tungguTeks": "belum selesai",
  "slides": [
    {
      "kelas": "v0",
      "art": "process",
      "judul": "Manajemen Uji Klinis (Pencatat)",
      "teks": "Studi, subjek, dan kunjungan protokol. Kepatuhan regulasi uji klinis tidak dimodelkan; data contoh fiktif.",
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
      "judul": "Dari dijadwalkan sampai selesai",
      "teks": "Catat kunjungan sekali, pantau di dashboard. Saat ini {tunggu} kunjungan berstatus dijadwalkan.",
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
      "teks": "{studi} data studi dan {kunjungan} kunjungan tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Studi",
          "m_studi-m_studi"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Studi",
      "icon": "database",
      "tb": "studi"
    },
    {
      "nama": "Jumlah Subjek",
      "icon": "person",
      "tb": "subjek"
    },
    {
      "nama": "Jumlah Kunjungan",
      "icon": "struk",
      "tb": "kunjungan"
    },
    {
      "nama": "Total Skor",
      "icon": "koin",
      "tb": "kunjungan",
      "jumlah": "skor"
    }
  ],
  "kpi2": [
    {
      "nama": "Kunjungan Dijadwalkan",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Kunjungan Selesai",
      "icon": "process",
      "tb": "kunjungan",
      "saring": {
        "status": "Selesai"
      }
    }
  ],
  "bar": {
    "judul": "Kunjungan per Subjek",
    "tb": "subjek",
    "per": "nama",
    "jumlah": "#n_kunjungan_subjek",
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
        "Studi",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_studi-m_studi":"m_studi/m_studi/1","m_subjek-m_subjek":"m_subjek/m_subjek/1","m_kunjungan-m_kunjungan":"m_kunjungan/m_kunjungan/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master studi","ikon":"","nama":"Studi","singkat":"Studi","url":"m_studi-m_studi"},
    {"id":5,"parent_id":3,"deskripsi":"Data master subjek","ikon":"","nama":"Subjek","singkat":"Subjek","url":"m_subjek-m_subjek"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"process","slot":4,"nama":"Kunjungan","singkat":"Kunjungan","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan kunjungan","ikon":"","nama":"Kunjungan","singkat":"Kunjungan","url":"m_kunjungan-m_kunjungan"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Kunjungan per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per subjek","ikon":"","nama":"Rekap Kunjungan per Subjek","singkat":"Kunjungan per ","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
