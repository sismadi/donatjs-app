/* Konfigurasi Portal Desa dan Smart Village (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: portal-desa.data.js. */
var appInfo = {
  "nama": "Portal Desa dan Smart Village",
  "organisasi": "Pemerintah Desa Contoh",
  "deskripsi": "Layanan administrasi desa: permohonan warga, prioritas, dan tindak lanjut.",
  "prefix": "portaldesa",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 48, Bandung",
      "Telp 022-0000-1047 | portaldesa@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Pemerintah Desa Contoh",
    "email": "portaldesa@example.com",
    "telepon": "0812-0000-1047",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_layanan": {"tb":"layanan","judul":"Layanan","sub":"Data master layanan","cols":["kode","nama","status","#n_permohonan_layanan"]},
  "m_permohonan": {"tb":"permohonan","judul":"Permohonan","sub":"Catatan permohonan","cols":["nomor","tgl","nama","pengaju","layanan_id","status"],"alur":["Diajukan","Diproses","Selesai"],"anak":[{"tb":"tindak_permohonan","cols":["tgl","nama","petugas"]}]}
};

var appHitung = {
  "n_permohonan_layanan": {"tb":"layanan","t":"Permohonan","fmt":"angka","n":"permohonan"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Permohonan","tb":"permohonan","meta":["nama","pengaju","layanan_id"],"catatan":["Dokumen ini dicetak dari aplikasi Portal Desa dan Smart Village."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"tindak_permohonan","cols":["tgl","nama","petugas"]},"ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Permohonan per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"permohonan","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"]],"chip":"status"},
  "rekap": {"judul":"Rekap Permohonan per Layanan","sub":"Jumlah per layanan","tb":"permohonan","per":"layanan_id","pJudul":"Layanan","kolom":[["Jumlah"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Permohonan",
  "tunggu": "Diajukan",
  "tungguTeks": "belum diproses",
  "slides": [
    {
      "kelas": "v0",
      "art": "house",
      "judul": "Portal Desa dan Smart Village",
      "teks": "Layanan administrasi desa: permohonan warga, prioritas, dan tindak lanjut.",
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
      "judul": "Dari diajukan sampai selesai",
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
      "teks": "{layanan} data layanan dan {permohonan} permohonan tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Layanan",
          "m_layanan-m_layanan"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Layanan",
      "icon": "database",
      "tb": "layanan"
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
      "nama": "Permohonan Diproses",
      "icon": "process",
      "tb": "permohonan",
      "saring": {
        "status": "Diproses"
      }
    },
    {
      "nama": "Permohonan Selesai",
      "icon": "check",
      "tb": "permohonan",
      "saring": {
        "status": "Selesai"
      }
    }
  ],
  "bar": {
    "judul": "Permohonan per Layanan",
    "tb": "layanan",
    "per": "nama",
    "jumlah": "#n_permohonan_layanan",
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
        "Layanan",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_layanan-m_layanan":"m_layanan/m_layanan/1","m_permohonan-m_permohonan":"m_permohonan/m_permohonan/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master layanan","ikon":"","nama":"Layanan","singkat":"Layanan","url":"m_layanan-m_layanan"},
    {"id":5,"parent_id":0,"deskripsi":"","ikon":"house","slot":4,"nama":"Layanan","singkat":"Layanan","url":""},
    {"id":6,"parent_id":5,"deskripsi":"Catatan permohonan","ikon":"","nama":"Permohonan","singkat":"Permohonan","url":"m_permohonan-m_permohonan"},
    {"id":7,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":8,"parent_id":7,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Permohonan per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":9,"parent_id":7,"deskripsi":"Jumlah per layanan","ikon":"","nama":"Rekap Permohonan per Layanan","singkat":"Permohonan per","url":"lap-rekap"},
    {"id":10,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
