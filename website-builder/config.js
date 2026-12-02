/* Konfigurasi Website Builder (Konten Halaman) (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: website-builder.data.js. */
var appInfo = {
  "nama": "Website Builder (Konten Halaman)",
  "organisasi": "Studio Contoh",
  "deskripsi": "Situs, halaman, dan blok konten dalam bentuk daftar. Editor seret-dan-lepas belum ada.",
  "prefix": "websitebuilder",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 74, Bandung",
      "Telp 022-0000-1073 | websitebuilder@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Studio Contoh",
    "email": "websitebuilder@example.com",
    "telepon": "0812-0000-1073",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_situs": {"tb":"situs","judul":"Situs","sub":"Data master situs","cols":["kode","nama","status","#n_halaman_situs"]},
  "m_halaman": {"tb":"halaman","judul":"Halaman","sub":"Catatan halaman","cols":["nomor","tgl","nama","penulis","situs_id","status"],"alur":["Draf","Terbit"],"anak":[{"tb":"blok","cols":["tgl","oleh","isi"]}]}
};

var appHitung = {
  "n_halaman_situs": {"tb":"situs","t":"Halaman","fmt":"angka","n":"halaman"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Halaman","tb":"halaman","meta":["nama","penulis","situs_id"],"catatan":["Dokumen ini dicetak dari aplikasi Website Builder (Konten Halaman)."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"blok","cols":["tgl","oleh","isi"]},"ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Halaman per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"halaman","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"]],"chip":"status"},
  "rekap": {"judul":"Rekap Halaman per Situs","sub":"Jumlah per situs","tb":"halaman","per":"situs_id","pJudul":"Situs","kolom":[["Jumlah"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Halaman",
  "tunggu": "Draf",
  "tungguTeks": "belum terbit",
  "slides": [
    {
      "kelas": "v0",
      "art": "design",
      "judul": "Website Builder (Konten Halaman)",
      "teks": "Situs, halaman, dan blok konten dalam bentuk daftar. Editor seret-dan-lepas belum ada.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Halaman",
          "m_halaman-m_halaman"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Halaman",
      "judul": "Dari draf sampai terbit",
      "teks": "Catat halaman sekali, pantau di dashboard. Saat ini {tunggu} halaman berstatus draf.",
      "tombol": [
        [
          "Halaman",
          "m_halaman-m_halaman"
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
      "teks": "{situs} data situs dan {halaman} halaman tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Situs",
          "m_situs-m_situs"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Situs",
      "icon": "database",
      "tb": "situs"
    },
    {
      "nama": "Jumlah Halaman",
      "icon": "struk",
      "tb": "halaman"
    }
  ],
  "kpi2": [
    {
      "nama": "Halaman Draf",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Halaman Terbit",
      "icon": "process",
      "tb": "halaman",
      "saring": {
        "status": "Terbit"
      }
    }
  ],
  "bar": {
    "judul": "Halaman per Situs",
    "tb": "situs",
    "per": "nama",
    "jumlah": "#n_halaman_situs",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "halaman",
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
        "Situs",
        "Data acuan aplikasi."
      ],
      [
        "Halaman",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_situs-m_situs":"m_situs/m_situs/1","m_halaman-m_halaman":"m_halaman/m_halaman/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master situs","ikon":"","nama":"Situs","singkat":"Situs","url":"m_situs-m_situs"},
    {"id":5,"parent_id":0,"deskripsi":"","ikon":"design","slot":4,"nama":"Halaman","singkat":"Halaman","url":""},
    {"id":6,"parent_id":5,"deskripsi":"Catatan halaman","ikon":"","nama":"Halaman","singkat":"Halaman","url":"m_halaman-m_halaman"},
    {"id":7,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":8,"parent_id":7,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Halaman per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":9,"parent_id":7,"deskripsi":"Jumlah per situs","ikon":"","nama":"Rekap Halaman per Situs","singkat":"Halaman per Si","url":"lap-rekap"},
    {"id":10,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
