/* Konfigurasi Manajemen Dokumen dan Arsip (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: manajemen-dokumen.data.js. */
var appInfo = {
  "nama": "Manajemen Dokumen dan Arsip",
  "organisasi": "Kantor Contoh",
  "deskripsi": "Dokumen per kategori, riwayat versi, pengesahan, dan arsip. Tanda tangan tersertifikasi butuh penyelenggara eksternal.",
  "prefix": "manajemendokumen",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 12, Bandung",
      "Telp 022-0000-1011 | manajemendokumen@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Kantor Contoh",
    "email": "manajemendokumen@example.com",
    "telepon": "0812-0000-1011",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_kategori": {"tb":"kategori","judul":"Kategori","sub":"Data master kategori","cols":["kode","nama","status","#n_dokumen_kategori"]},
  "m_dokumen": {"tb":"dokumen","judul":"Dokumen","sub":"Catatan dokumen","cols":["nomor","tgl","nama","penulis","kategori_id","status"],"alur":["Draf","Disahkan","Arsip"],"anak":[{"tb":"versi","cols":["tgl","oleh","isi"]}]}
};

var appHitung = {
  "n_dokumen_kategori": {"tb":"kategori","t":"Dokumen","fmt":"angka","n":"dokumen"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Dokumen","tb":"dokumen","meta":["nama","penulis","kategori_id"],"catatan":["Dokumen ini dicetak dari aplikasi Manajemen Dokumen dan Arsip."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"versi","cols":["tgl","oleh","isi"]},"ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Dokumen per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"dokumen","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"]],"chip":"status"},
  "rekap": {"judul":"Rekap Dokumen per Kategori","sub":"Jumlah per kategori","tb":"dokumen","per":"kategori_id","pJudul":"Kategori","kolom":[["Jumlah"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Dokumen",
  "tunggu": "Draf",
  "tungguTeks": "belum disahkan",
  "slides": [
    {
      "kelas": "v0",
      "art": "file",
      "judul": "Manajemen Dokumen dan Arsip",
      "teks": "Dokumen per kategori, riwayat versi, pengesahan, dan arsip. Tanda tangan tersertifikasi butuh penyelenggara eksternal.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Dokumen",
          "m_dokumen-m_dokumen"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Dokumen",
      "judul": "Dari draf sampai arsip",
      "teks": "Catat dokumen sekali, pantau di dashboard. Saat ini {tunggu} dokumen berstatus draf.",
      "tombol": [
        [
          "Dokumen",
          "m_dokumen-m_dokumen"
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
      "teks": "{kategori} data kategori dan {dokumen} dokumen tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Kategori",
          "m_kategori-m_kategori"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Kategori",
      "icon": "database",
      "tb": "kategori"
    },
    {
      "nama": "Jumlah Dokumen",
      "icon": "struk",
      "tb": "dokumen"
    }
  ],
  "kpi2": [
    {
      "nama": "Dokumen Draf",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Dokumen Disahkan",
      "icon": "process",
      "tb": "dokumen",
      "saring": {
        "status": "Disahkan"
      }
    },
    {
      "nama": "Dokumen Arsip",
      "icon": "check",
      "tb": "dokumen",
      "saring": {
        "status": "Arsip"
      }
    }
  ],
  "bar": {
    "judul": "Dokumen per Kategori",
    "tb": "kategori",
    "per": "nama",
    "jumlah": "#n_dokumen_kategori",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "dokumen",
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
        "Kategori",
        "Data acuan aplikasi."
      ],
      [
        "Dokumen",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_kategori-m_kategori":"m_kategori/m_kategori/1","m_dokumen-m_dokumen":"m_dokumen/m_dokumen/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master kategori","ikon":"","nama":"Kategori","singkat":"Kategori","url":"m_kategori-m_kategori"},
    {"id":5,"parent_id":0,"deskripsi":"","ikon":"file","slot":4,"nama":"Dokumen","singkat":"Dokumen","url":""},
    {"id":6,"parent_id":5,"deskripsi":"Catatan dokumen","ikon":"","nama":"Dokumen","singkat":"Dokumen","url":"m_dokumen-m_dokumen"},
    {"id":7,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":8,"parent_id":7,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Dokumen per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":9,"parent_id":7,"deskripsi":"Jumlah per kategori","ikon":"","nama":"Rekap Dokumen per Kategori","singkat":"Dokumen per Ka","url":"lap-rekap"},
    {"id":10,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
