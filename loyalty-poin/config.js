/* Konfigurasi Loyalty, Poin dan Kupon (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: loyalty-poin.data.js. */
var appInfo = {
  "nama": "Loyalty, Poin dan Kupon",
  "organisasi": "Toko Contoh",
  "deskripsi": "Member per level, transaksi poin tambah dan tukar, serta rekap per bulan.",
  "prefix": "loyaltypoin",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 29, Bandung",
      "Telp 022-0000-1118 | loyaltypoin@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Toko Contoh",
    "email": "loyaltypoin@example.com",
    "telepon": "0812-0000-1118",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_level": {"tb":"level","judul":"Level","sub":"Data master level","cols":["kode","nama","status"]},
  "m_member": {"tb":"member","judul":"Member","sub":"Data master member","cols":["kode","nama","level_id","telepon","alamat","#n_transaksi_member"]},
  "m_transaksi": {"tb":"transaksi","judul":"Transaksi","sub":"Catatan transaksi","cols":["nomor","tgl","nama","member_id","jenis","status"],"alur":["Dicatat","Valid"]}
};

var appHitung = {
  "n_transaksi_member": {"tb":"member","t":"Transaksi","fmt":"angka","n":"transaksi"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Transaksi","tb":"transaksi","meta":["nama","member_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Loyalty, Poin dan Kupon."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Transaksi per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"transaksi","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Poin","poin"]],"chip":"status"},
  "rekap": {"judul":"Rekap Transaksi per Member","sub":"Jumlah per member","tb":"transaksi","per":"member_id","pJudul":"Member","kolom":[["Jumlah"],["Poin","poin"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Transaksi",
  "tunggu": "Dicatat",
  "tungguTeks": "belum diverifikasi",
  "slides": [
    {
      "kelas": "v0",
      "art": "koin",
      "judul": "Loyalty, Poin dan Kupon",
      "teks": "Member per level, transaksi poin tambah dan tukar, serta rekap per bulan.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Transaksi",
          "m_transaksi-m_transaksi"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Transaksi",
      "judul": "Dari dicatat sampai valid",
      "teks": "Catat transaksi sekali, pantau di dashboard. Saat ini {tunggu} transaksi berstatus dicatat.",
      "tombol": [
        [
          "Transaksi",
          "m_transaksi-m_transaksi"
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
      "teks": "{level} data level dan {transaksi} transaksi tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Level",
          "m_level-m_level"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Level",
      "icon": "database",
      "tb": "level"
    },
    {
      "nama": "Jumlah Member",
      "icon": "person",
      "tb": "member"
    },
    {
      "nama": "Jumlah Transaksi",
      "icon": "struk",
      "tb": "transaksi"
    },
    {
      "nama": "Total Poin",
      "icon": "koin",
      "tb": "transaksi",
      "jumlah": "poin"
    }
  ],
  "kpi2": [
    {
      "nama": "Transaksi Dicatat",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Transaksi Valid",
      "icon": "process",
      "tb": "transaksi",
      "saring": {
        "status": "Valid"
      }
    }
  ],
  "bar": {
    "judul": "Transaksi per Member",
    "tb": "member",
    "per": "nama",
    "jumlah": "#n_transaksi_member",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "transaksi",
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
        "Level",
        "Data acuan aplikasi."
      ],
      [
        "Transaksi",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_level-m_level":"m_level/m_level/1","m_member-m_member":"m_member/m_member/1","m_transaksi-m_transaksi":"m_transaksi/m_transaksi/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master level","ikon":"","nama":"Level","singkat":"Level","url":"m_level-m_level"},
    {"id":5,"parent_id":3,"deskripsi":"Data master member","ikon":"","nama":"Member","singkat":"Member","url":"m_member-m_member"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"koin","slot":4,"nama":"Poin","singkat":"Poin","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan transaksi","ikon":"","nama":"Transaksi","singkat":"Transaksi","url":"m_transaksi-m_transaksi"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Transaksi per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per member","ikon":"","nama":"Rekap Transaksi per Member","singkat":"Transaksi per ","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
