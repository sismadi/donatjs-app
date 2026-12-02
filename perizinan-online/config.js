/* Konfigurasi Perizinan Online (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: perizinan-online.data.js. */
var appInfo = {
  "nama": "Perizinan Online",
  "organisasi": "Dinas Perizinan Contoh",
  "deskripsi": "Jenis izin, permohonan, verifikasi berjenjang, dan penerbitan.",
  "prefix": "perizinanonline",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 44, Bandung",
      "Telp 022-0000-1043 | perizinanonline@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Dinas Perizinan Contoh",
    "email": "perizinanonline@example.com",
    "telepon": "0812-0000-1043",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_jenis": {"tb":"jenis","judul":"Jenis","sub":"Data master jenis","cols":["kode","nama","status","#n_permohonan_jenis"]},
  "m_permohonan": {"tb":"permohonan","judul":"Permohonan","sub":"Catatan permohonan","cols":["nomor","tgl","nama","pengaju","jenis_id","status"],"alur":["Diajukan","Verifikasi","Terbit"],"anak":[{"tb":"tindak_permohonan","cols":["tgl","nama","petugas"]}]}
};

var appHitung = {
  "n_permohonan_jenis": {"tb":"jenis","t":"Permohonan","fmt":"angka","n":"permohonan"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Permohonan","tb":"permohonan","meta":["nama","pengaju","jenis_id"],"catatan":["Dokumen ini dicetak dari aplikasi Perizinan Online."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"tindak_permohonan","cols":["tgl","nama","petugas"]},"ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Permohonan per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"permohonan","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"]],"chip":"status"},
  "rekap": {"judul":"Rekap Permohonan per Jenis","sub":"Jumlah per jenis","tb":"permohonan","per":"jenis_id","pJudul":"Jenis","kolom":[["Jumlah"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Permohonan",
  "tunggu": "Diajukan",
  "tungguTeks": "belum diverifikasi",
  "slides": [
    {
      "kelas": "v0",
      "art": "file",
      "judul": "Perizinan Online",
      "teks": "Jenis izin, permohonan, verifikasi berjenjang, dan penerbitan.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Permohonan",
          "m_permohonan-m_permohonan"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Permohonan",
      "judul": "Dari diajukan sampai terbit",
      "teks": "Catat permohonan sekali, pantau di dashboard. Saat ini {tunggu} permohonan berstatus diajukan.",
      "tombol": [
        [
          "Permohonan",
          "m_permohonan-m_permohonan"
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
      "teks": "{jenis} data jenis dan {permohonan} permohonan tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Jenis",
          "m_jenis-m_jenis"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Jenis",
      "icon": "database",
      "tb": "jenis"
    },
    {
      "nama": "Jumlah Permohonan",
      "icon": "struk",
      "tb": "permohonan"
    }
  ],
  "kpi2": [
    {
      "nama": "Permohonan Diajukan",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Permohonan Verifikasi",
      "icon": "process",
      "tb": "permohonan",
      "saring": {
        "status": "Verifikasi"
      }
    },
    {
      "nama": "Permohonan Terbit",
      "icon": "check",
      "tb": "permohonan",
      "saring": {
        "status": "Terbit"
      }
    }
  ],
  "bar": {
    "judul": "Permohonan per Jenis",
    "tb": "jenis",
    "per": "nama",
    "jumlah": "#n_permohonan_jenis",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "permohonan",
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
        "Jenis",
        "Data acuan aplikasi."
      ],
      [
        "Permohonan",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_jenis-m_jenis":"m_jenis/m_jenis/1","m_permohonan-m_permohonan":"m_permohonan/m_permohonan/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master jenis","ikon":"","nama":"Jenis","singkat":"Jenis","url":"m_jenis-m_jenis"},
    {"id":5,"parent_id":0,"deskripsi":"","ikon":"file","slot":4,"nama":"Permohonan","singkat":"Permohonan","url":""},
    {"id":6,"parent_id":5,"deskripsi":"Catatan permohonan","ikon":"","nama":"Permohonan","singkat":"Permohonan","url":"m_permohonan-m_permohonan"},
    {"id":7,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":8,"parent_id":7,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Permohonan per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":9,"parent_id":7,"deskripsi":"Jumlah per jenis","ikon":"","nama":"Rekap Permohonan per Jenis","singkat":"Permohonan per","url":"lap-rekap"},
    {"id":10,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
