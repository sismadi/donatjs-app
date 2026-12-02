/* Konfigurasi Manajemen Beasiswa (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: beasiswa.data.js. */
var appInfo = {
  "nama": "Manajemen Beasiswa",
  "organisasi": "Lembaga Contoh",
  "deskripsi": "Program beasiswa, pendaftar, seleksi, dan keputusan penerima.",
  "prefix": "beasiswa",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 34, Bandung",
      "Telp 022-0000-1033 | beasiswa@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Lembaga Contoh",
    "email": "beasiswa@example.com",
    "telepon": "0812-0000-1033",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_program": {"tb":"program","judul":"Program","sub":"Data master program","cols":["kode","nama","status"]},
  "m_pendaftar": {"tb":"pendaftar","judul":"Pendaftar","sub":"Data master pendaftar","cols":["kode","nama","program_id","telepon","alamat","#n_pengajuan_pendaftar"]},
  "m_pengajuan": {"tb":"pengajuan","judul":"Pengajuan","sub":"Catatan pengajuan","cols":["nomor","tgl","nama","pendaftar_id","jenis","status"],"alur":["Diajukan","Seleksi","Diterima"]}
};

var appHitung = {
  "n_pengajuan_pendaftar": {"tb":"pendaftar","t":"Pengajuan","fmt":"angka","n":"pengajuan"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Pengajuan","tb":"pengajuan","meta":["nama","pendaftar_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Manajemen Beasiswa."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Pengajuan per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"pengajuan","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Skor","skor"]],"chip":"status"},
  "rekap": {"judul":"Rekap Pengajuan per Pendaftar","sub":"Jumlah per pendaftar","tb":"pengajuan","per":"pendaftar_id","pJudul":"Pendaftar","kolom":[["Jumlah"],["Skor","skor"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Pengajuan",
  "tunggu": "Diajukan",
  "tungguTeks": "belum diseleksi",
  "slides": [
    {
      "kelas": "v0",
      "art": "edu",
      "judul": "Manajemen Beasiswa",
      "teks": "Program beasiswa, pendaftar, seleksi, dan keputusan penerima.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Pengajuan",
          "m_pengajuan-m_pengajuan"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Pengajuan",
      "judul": "Dari diajukan sampai diterima",
      "teks": "Catat pengajuan sekali, pantau di dashboard. Saat ini {tunggu} pengajuan berstatus diajukan.",
      "tombol": [
        [
          "Pengajuan",
          "m_pengajuan-m_pengajuan"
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
      "teks": "{program} data program dan {pengajuan} pengajuan tercatat. Rekap dibaca dari data yang sama.",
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
      "nama": "Jumlah Pendaftar",
      "icon": "person",
      "tb": "pendaftar"
    },
    {
      "nama": "Jumlah Pengajuan",
      "icon": "struk",
      "tb": "pengajuan"
    },
    {
      "nama": "Total Skor",
      "icon": "koin",
      "tb": "pengajuan",
      "jumlah": "skor"
    }
  ],
  "kpi2": [
    {
      "nama": "Pengajuan Diajukan",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Pengajuan Seleksi",
      "icon": "process",
      "tb": "pengajuan",
      "saring": {
        "status": "Seleksi"
      }
    },
    {
      "nama": "Pengajuan Diterima",
      "icon": "check",
      "tb": "pengajuan",
      "saring": {
        "status": "Diterima"
      }
    }
  ],
  "bar": {
    "judul": "Pengajuan per Pendaftar",
    "tb": "pendaftar",
    "per": "nama",
    "jumlah": "#n_pengajuan_pendaftar",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "pengajuan",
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
        "Pengajuan",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_program-m_program":"m_program/m_program/1","m_pendaftar-m_pendaftar":"m_pendaftar/m_pendaftar/1","m_pengajuan-m_pengajuan":"m_pengajuan/m_pengajuan/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master program","ikon":"","nama":"Program","singkat":"Program","url":"m_program-m_program"},
    {"id":5,"parent_id":3,"deskripsi":"Data master pendaftar","ikon":"","nama":"Pendaftar","singkat":"Pendaftar","url":"m_pendaftar-m_pendaftar"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"edu","slot":4,"nama":"Pengajuan","singkat":"Pengajuan","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan pengajuan","ikon":"","nama":"Pengajuan","singkat":"Pengajuan","url":"m_pengajuan-m_pengajuan"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Pengajuan per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per pendaftar","ikon":"","nama":"Rekap Pengajuan per Pendaftar","singkat":"Pengajuan per ","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
