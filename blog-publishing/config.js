/* Konfigurasi Blog dan Publishing (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: blog-publishing.data.js. */
var appInfo = {
  "nama": "Blog dan Publishing",
  "organisasi": "Redaksi Contoh",
  "deskripsi": "Artikel per kategori dengan alur draf, review, terbit, dan komentar pembaca. SSR/SEO belum ada.",
  "prefix": "blogpublishing",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 63, Bandung",
      "Telp 022-0000-1062 | blogpublishing@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Redaksi Contoh",
    "email": "blogpublishing@example.com",
    "telepon": "0812-0000-1062",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_kategori": {"tb":"kategori","judul":"Kategori","sub":"Data master kategori","cols":["kode","nama","status","#n_artikel_kategori"]},
  "m_artikel": {"tb":"artikel","judul":"Artikel","sub":"Catatan artikel","cols":["nomor","tgl","nama","penulis","kategori_id","status"],"alur":["Draf","Review","Terbit"],"anak":[{"tb":"komentar","cols":["tgl","oleh","isi"]}]}
};

var appHitung = {
  "n_artikel_kategori": {"tb":"kategori","t":"Artikel","fmt":"angka","n":"artikel"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Artikel","tb":"artikel","meta":["nama","penulis","kategori_id"],"catatan":["Dokumen ini dicetak dari aplikasi Blog dan Publishing."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"komentar","cols":["tgl","oleh","isi"]},"ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Artikel per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"artikel","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"]],"chip":"status"},
  "rekap": {"judul":"Rekap Artikel per Kategori","sub":"Jumlah per kategori","tb":"artikel","per":"kategori_id","pJudul":"Kategori","kolom":[["Jumlah"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Artikel",
  "tunggu": "Draf",
  "tungguTeks": "belum terbit",
  "slides": [
    {
      "kelas": "v0",
      "art": "file",
      "judul": "Blog dan Publishing",
      "teks": "Artikel per kategori dengan alur draf, review, terbit, dan komentar pembaca. SSR/SEO belum ada.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Artikel",
          "m_artikel-m_artikel"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Artikel",
      "judul": "Dari draf sampai terbit",
      "teks": "Catat artikel sekali, pantau di dashboard. Saat ini {tunggu} artikel berstatus draf.",
      "tombol": [
        [
          "Artikel",
          "m_artikel-m_artikel"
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
      "teks": "{kategori} data kategori dan {artikel} artikel tercatat. Rekap dibaca dari data yang sama.",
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
      "nama": "Jumlah Artikel",
      "icon": "struk",
      "tb": "artikel"
    }
  ],
  "kpi2": [
    {
      "nama": "Artikel Draf",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Artikel Review",
      "icon": "process",
      "tb": "artikel",
      "saring": {
        "status": "Review"
      }
    },
    {
      "nama": "Artikel Terbit",
      "icon": "check",
      "tb": "artikel",
      "saring": {
        "status": "Terbit"
      }
    }
  ],
  "bar": {
    "judul": "Artikel per Kategori",
    "tb": "kategori",
    "per": "nama",
    "jumlah": "#n_artikel_kategori",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "artikel",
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
        "Artikel",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_kategori-m_kategori":"m_kategori/m_kategori/1","m_artikel-m_artikel":"m_artikel/m_artikel/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master kategori","ikon":"","nama":"Kategori","singkat":"Kategori","url":"m_kategori-m_kategori"},
    {"id":5,"parent_id":0,"deskripsi":"","ikon":"file","slot":4,"nama":"Artikel","singkat":"Artikel","url":""},
    {"id":6,"parent_id":5,"deskripsi":"Catatan artikel","ikon":"","nama":"Artikel","singkat":"Artikel","url":"m_artikel-m_artikel"},
    {"id":7,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":8,"parent_id":7,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Artikel per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":9,"parent_id":7,"deskripsi":"Jumlah per kategori","ikon":"","nama":"Rekap Artikel per Kategori","singkat":"Artikel per Ka","url":"lap-rekap"},
    {"id":10,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
