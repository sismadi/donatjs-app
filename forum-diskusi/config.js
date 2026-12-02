/* Konfigurasi Forum Diskusi (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: forum-diskusi.data.js. */
var appInfo = {
  "nama": "Forum Diskusi",
  "organisasi": "Komunitas Contoh",
  "deskripsi": "Topik, utas diskusi, balasan, dan moderasi sebelum tayang.",
  "prefix": "forumdiskusi",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 62, Bandung",
      "Telp 022-0000-1061 | forumdiskusi@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Komunitas Contoh",
    "email": "forumdiskusi@example.com",
    "telepon": "0812-0000-1061",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_topik": {"tb":"topik","judul":"Topik","sub":"Data master topik","cols":["kode","nama","status","#n_utas_topik"]},
  "m_utas": {"tb":"utas","judul":"Utas","sub":"Catatan utas","cols":["nomor","tgl","nama","penulis","topik_id","status"],"alur":["Draf","Moderasi","Tayang"],"anak":[{"tb":"balasan","cols":["tgl","oleh","isi"]}]}
};

var appHitung = {
  "n_utas_topik": {"tb":"topik","t":"Utas","fmt":"angka","n":"utas"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Utas","tb":"utas","meta":["nama","penulis","topik_id"],"catatan":["Dokumen ini dicetak dari aplikasi Forum Diskusi."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"balasan","cols":["tgl","oleh","isi"]},"ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Utas per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"utas","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"]],"chip":"status"},
  "rekap": {"judul":"Rekap Utas per Topik","sub":"Jumlah per topik","tb":"utas","per":"topik_id","pJudul":"Topik","kolom":[["Jumlah"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Utas",
  "tunggu": "Draf",
  "tungguTeks": "belum tayang",
  "slides": [
    {
      "kelas": "v0",
      "art": "envelope",
      "judul": "Forum Diskusi",
      "teks": "Topik, utas diskusi, balasan, dan moderasi sebelum tayang.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Utas",
          "m_utas-m_utas"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Utas",
      "judul": "Dari draf sampai tayang",
      "teks": "Catat utas sekali, pantau di dashboard. Saat ini {tunggu} utas berstatus draf.",
      "tombol": [
        [
          "Utas",
          "m_utas-m_utas"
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
      "teks": "{topik} data topik dan {utas} utas tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Topik",
          "m_topik-m_topik"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Topik",
      "icon": "database",
      "tb": "topik"
    },
    {
      "nama": "Jumlah Utas",
      "icon": "struk",
      "tb": "utas"
    }
  ],
  "kpi2": [
    {
      "nama": "Utas Draf",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Utas Moderasi",
      "icon": "process",
      "tb": "utas",
      "saring": {
        "status": "Moderasi"
      }
    },
    {
      "nama": "Utas Tayang",
      "icon": "check",
      "tb": "utas",
      "saring": {
        "status": "Tayang"
      }
    }
  ],
  "bar": {
    "judul": "Utas per Topik",
    "tb": "topik",
    "per": "nama",
    "jumlah": "#n_utas_topik",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "utas",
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
        "Topik",
        "Data acuan aplikasi."
      ],
      [
        "Utas",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_topik-m_topik":"m_topik/m_topik/1","m_utas-m_utas":"m_utas/m_utas/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master topik","ikon":"","nama":"Topik","singkat":"Topik","url":"m_topik-m_topik"},
    {"id":5,"parent_id":0,"deskripsi":"","ikon":"envelope","slot":4,"nama":"Diskusi","singkat":"Diskusi","url":""},
    {"id":6,"parent_id":5,"deskripsi":"Catatan utas","ikon":"","nama":"Utas","singkat":"Utas","url":"m_utas-m_utas"},
    {"id":7,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":8,"parent_id":7,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Utas per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":9,"parent_id":7,"deskripsi":"Jumlah per topik","ikon":"","nama":"Rekap Utas per Topik","singkat":"Utas per Topik","url":"lap-rekap"},
    {"id":10,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
