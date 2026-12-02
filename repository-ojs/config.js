/* Konfigurasi Repository Institusi dan Jurnal (OJS) (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: repository-ojs.data.js. */
var appInfo = {
  "nama": "Repository Institusi dan Jurnal (OJS)",
  "organisasi": "Perpustakaan Contoh",
  "deskripsi": "Jurnal, naskah, ulasan reviewer, dan penerbitan.",
  "prefix": "repositoryojs",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 35, Bandung",
      "Telp 022-0000-1034 | repositoryojs@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Perpustakaan Contoh",
    "email": "repositoryojs@example.com",
    "telepon": "0812-0000-1034",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_jurnal": {"tb":"jurnal","judul":"Jurnal","sub":"Data master jurnal","cols":["kode","nama","status","#n_naskah_jurnal"]},
  "m_naskah": {"tb":"naskah","judul":"Naskah","sub":"Catatan naskah","cols":["nomor","tgl","nama","penulis","jurnal_id","status"],"alur":["Diajukan","Review","Terbit"],"anak":[{"tb":"ulasan","cols":["tgl","oleh","isi"]}]}
};

var appHitung = {
  "n_naskah_jurnal": {"tb":"jurnal","t":"Naskah","fmt":"angka","n":"naskah"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Naskah","tb":"naskah","meta":["nama","penulis","jurnal_id"],"catatan":["Dokumen ini dicetak dari aplikasi Repository Institusi dan Jurnal (OJS)."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"ulasan","cols":["tgl","oleh","isi"]},"ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Naskah per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"naskah","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"]],"chip":"status"},
  "rekap": {"judul":"Rekap Naskah per Jurnal","sub":"Jumlah per jurnal","tb":"naskah","per":"jurnal_id","pJudul":"Jurnal","kolom":[["Jumlah"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Naskah",
  "tunggu": "Diajukan",
  "tungguTeks": "belum direview",
  "slides": [
    {
      "kelas": "v0",
      "art": "buku",
      "judul": "Repository Institusi dan Jurnal (OJS)",
      "teks": "Jurnal, naskah, ulasan reviewer, dan penerbitan.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Naskah",
          "m_naskah-m_naskah"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Naskah",
      "judul": "Dari diajukan sampai terbit",
      "teks": "Catat naskah sekali, pantau di dashboard. Saat ini {tunggu} naskah berstatus diajukan.",
      "tombol": [
        [
          "Naskah",
          "m_naskah-m_naskah"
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
      "teks": "{jurnal} data jurnal dan {naskah} naskah tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Jurnal",
          "m_jurnal-m_jurnal"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Jurnal",
      "icon": "database",
      "tb": "jurnal"
    },
    {
      "nama": "Jumlah Naskah",
      "icon": "struk",
      "tb": "naskah"
    }
  ],
  "kpi2": [
    {
      "nama": "Naskah Diajukan",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Naskah Review",
      "icon": "process",
      "tb": "naskah",
      "saring": {
        "status": "Review"
      }
    },
    {
      "nama": "Naskah Terbit",
      "icon": "check",
      "tb": "naskah",
      "saring": {
        "status": "Terbit"
      }
    }
  ],
  "bar": {
    "judul": "Naskah per Jurnal",
    "tb": "jurnal",
    "per": "nama",
    "jumlah": "#n_naskah_jurnal",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "naskah",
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
        "Jurnal",
        "Data acuan aplikasi."
      ],
      [
        "Naskah",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_jurnal-m_jurnal":"m_jurnal/m_jurnal/1","m_naskah-m_naskah":"m_naskah/m_naskah/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master jurnal","ikon":"","nama":"Jurnal","singkat":"Jurnal","url":"m_jurnal-m_jurnal"},
    {"id":5,"parent_id":0,"deskripsi":"","ikon":"buku","slot":4,"nama":"Naskah","singkat":"Naskah","url":""},
    {"id":6,"parent_id":5,"deskripsi":"Catatan naskah","ikon":"","nama":"Naskah","singkat":"Naskah","url":"m_naskah-m_naskah"},
    {"id":7,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":8,"parent_id":7,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Naskah per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":9,"parent_id":7,"deskripsi":"Jumlah per jurnal","ikon":"","nama":"Rekap Naskah per Jurnal","singkat":"Naskah per Jur","url":"lap-rekap"},
    {"id":10,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
