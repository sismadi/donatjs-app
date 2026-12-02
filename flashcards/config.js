/* Konfigurasi Language Learning dan Flashcards (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: flashcards.data.js. */
var appInfo = {
  "nama": "Language Learning dan Flashcards",
  "organisasi": "Pribadi",
  "deskripsi": "Deck kartu kosakata, tingkat hafalan, dan rekap belajar.",
  "prefix": "flashcards",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 19, Bandung",
      "Telp 022-0000-1108 | flashcards@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Pribadi",
    "email": "flashcards@example.com",
    "telepon": "0812-0000-1108",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_deck": {"tb":"deck","judul":"Deck","sub":"Data master deck","cols":["kode","nama","bahasa","status","#n_kartu_deck"]},
  "m_kartu": {"tb":"kartu","judul":"Kartu","sub":"Catatan kartu","cols":["nomor","tgl","nama","jawaban","deck_id","status"],"alur":["Baru","Belajar","Hafal"]}
};

var appHitung = {
  "n_kartu_deck": {"tb":"deck","t":"Kartu","fmt":"angka","n":"kartu"}
};

var appCetak = {

};

var appLaporan = {
  "bulanan": {"judul":"Kartu per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"kartu","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"]],"chip":"status"},
  "rekap": {"judul":"Rekap Kartu per Deck","sub":"Jumlah per deck","tb":"kartu","per":"deck_id","pJudul":"Deck","kolom":[["Jumlah"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Kartu",
  "tunggu": "Baru",
  "tungguTeks": "belum dipelajari",
  "slides": [
    {
      "kelas": "v0",
      "art": "edu",
      "judul": "Language Learning dan Flashcards",
      "teks": "Deck kartu kosakata, tingkat hafalan, dan rekap belajar.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Kartu",
          "m_kartu-m_kartu"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Kartu",
      "judul": "Dari baru sampai hafal",
      "teks": "Catat kartu sekali, pantau di dashboard. Saat ini {tunggu} kartu berstatus baru.",
      "tombol": [
        [
          "Kartu",
          "m_kartu-m_kartu"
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
      "teks": "{deck} data deck dan {kartu} kartu tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Deck",
          "m_deck-m_deck"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Deck",
      "icon": "database",
      "tb": "deck"
    },
    {
      "nama": "Jumlah Kartu",
      "icon": "struk",
      "tb": "kartu"
    }
  ],
  "kpi2": [
    {
      "nama": "Kartu Baru",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Kartu Belajar",
      "icon": "process",
      "tb": "kartu",
      "saring": {
        "status": "Belajar"
      }
    },
    {
      "nama": "Kartu Hafal",
      "icon": "check",
      "tb": "kartu",
      "saring": {
        "status": "Hafal"
      }
    }
  ],
  "bar": {
    "judul": "Kartu per Deck",
    "tb": "deck",
    "per": "nama",
    "jumlah": "#n_kartu_deck",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "kartu",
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
        "Deck",
        "Data acuan aplikasi."
      ],
      [
        "Kartu",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_deck-m_deck":"m_deck/m_deck/1","m_kartu-m_kartu":"m_kartu/m_kartu/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master deck","ikon":"","nama":"Deck","singkat":"Deck","url":"m_deck-m_deck"},
    {"id":5,"parent_id":0,"deskripsi":"","ikon":"edu","slot":4,"nama":"Kartu","singkat":"Kartu","url":""},
    {"id":6,"parent_id":5,"deskripsi":"Catatan kartu","ikon":"","nama":"Kartu","singkat":"Kartu","url":"m_kartu-m_kartu"},
    {"id":7,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":8,"parent_id":7,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Kartu per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":9,"parent_id":7,"deskripsi":"Jumlah per deck","ikon":"","nama":"Rekap Kartu per Deck","singkat":"Kartu per Deck","url":"lap-rekap"},
    {"id":10,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
