/* Konfigurasi Peer Review dan Manajemen Konferensi (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: peer-review.data.js. */
var appInfo = {
  "nama": "Peer Review dan Manajemen Konferensi",
  "organisasi": "Panitia Konferensi",
  "deskripsi": "Konferensi, penulis, naskah, dan skor review sampai keputusan.",
  "prefix": "peerreview",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 23, Bandung",
      "Telp 022-0000-1112 | peerreview@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Panitia Konferensi",
    "email": "peerreview@example.com",
    "telepon": "0812-0000-1112",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_konferensi": {"tb":"konferensi","judul":"Konferensi","sub":"Data master konferensi","cols":["kode","nama","status"]},
  "m_penulis": {"tb":"penulis","judul":"Penulis","sub":"Data master penulis","cols":["kode","nama","konferensi_id","telepon","alamat","#n_naskah_penulis"]},
  "m_naskah": {"tb":"naskah","judul":"Naskah","sub":"Catatan naskah","cols":["nomor","tgl","nama","penulis_id","jenis","status"],"alur":["Diajukan","Direview","Diterima"]}
};

var appHitung = {
  "n_naskah_penulis": {"tb":"penulis","t":"Naskah","fmt":"angka","n":"naskah"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Naskah","tb":"naskah","meta":["nama","penulis_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Peer Review dan Manajemen Konferensi."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Naskah per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"naskah","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Skor","skor"]],"chip":"status"},
  "rekap": {"judul":"Rekap Naskah per Penulis","sub":"Jumlah per penulis","tb":"naskah","per":"penulis_id","pJudul":"Penulis","kolom":[["Jumlah"],["Skor","skor"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Naskah",
  "tunggu": "Diajukan",
  "tungguTeks": "belum direview",
  "slides": [
    {
      "kelas": "v0",
      "art": "edu",
      "judul": "Peer Review dan Manajemen Konferensi",
      "teks": "Konferensi, penulis, naskah, dan skor review sampai keputusan.",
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
      "judul": "Dari diajukan sampai diterima",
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
      "teks": "{konferensi} data konferensi dan {naskah} naskah tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Konferensi",
          "m_konferensi-m_konferensi"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Konferensi",
      "icon": "database",
      "tb": "konferensi"
    },
    {
      "nama": "Jumlah Penulis",
      "icon": "person",
      "tb": "penulis"
    },
    {
      "nama": "Jumlah Naskah",
      "icon": "struk",
      "tb": "naskah"
    },
    {
      "nama": "Total Skor",
      "icon": "koin",
      "tb": "naskah",
      "jumlah": "skor"
    }
  ],
  "kpi2": [
    {
      "nama": "Naskah Diajukan",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Naskah Direview",
      "icon": "process",
      "tb": "naskah",
      "saring": {
        "status": "Direview"
      }
    },
    {
      "nama": "Naskah Diterima",
      "icon": "check",
      "tb": "naskah",
      "saring": {
        "status": "Diterima"
      }
    }
  ],
  "bar": {
    "judul": "Naskah per Penulis",
    "tb": "penulis",
    "per": "nama",
    "jumlah": "#n_naskah_penulis",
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
        "Konferensi",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_konferensi-m_konferensi":"m_konferensi/m_konferensi/1","m_penulis-m_penulis":"m_penulis/m_penulis/1","m_naskah-m_naskah":"m_naskah/m_naskah/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master konferensi","ikon":"","nama":"Konferensi","singkat":"Konferensi","url":"m_konferensi-m_konferensi"},
    {"id":5,"parent_id":3,"deskripsi":"Data master penulis","ikon":"","nama":"Penulis","singkat":"Penulis","url":"m_penulis-m_penulis"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"edu","slot":4,"nama":"Naskah","singkat":"Naskah","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan naskah","ikon":"","nama":"Naskah","singkat":"Naskah","url":"m_naskah-m_naskah"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Naskah per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per penulis","ikon":"","nama":"Rekap Naskah per Penulis","singkat":"Naskah per Pen","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
