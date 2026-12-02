/* Konfigurasi CRM (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: crm.data.js. */
var appInfo = {
  "nama": "CRM",
  "organisasi": "Tim Penjualan",
  "deskripsi": "Peluang penjualan per segmen dengan prioritas, tahap negosiasi, dan tindak lanjut.",
  "prefix": "crm",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 8, Bandung",
      "Telp 022-0000-1007 | crm@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Tim Penjualan",
    "email": "crm@example.com",
    "telepon": "0812-0000-1007",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_segmen": {"tb":"segmen","judul":"Segmen","sub":"Data master segmen","cols":["kode","nama","status","#n_peluang_segmen"]},
  "m_peluang": {"tb":"peluang","judul":"Peluang","sub":"Catatan peluang","cols":["nomor","tgl","nama","pengaju","segmen_id","status"],"alur":["Prospek","Negosiasi","Menang"],"anak":[{"tb":"tindak_peluang","cols":["tgl","nama","petugas"]}]}
};

var appHitung = {
  "n_peluang_segmen": {"tb":"segmen","t":"Peluang","fmt":"angka","n":"peluang"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Peluang","tb":"peluang","meta":["nama","pengaju","segmen_id"],"catatan":["Dokumen ini dicetak dari aplikasi CRM."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"tindak_peluang","cols":["tgl","nama","petugas"]},"ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Peluang per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"peluang","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"]],"chip":"status"},
  "rekap": {"judul":"Rekap Peluang per Segmen","sub":"Jumlah per segmen","tb":"peluang","per":"segmen_id","pJudul":"Segmen","kolom":[["Jumlah"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Peluang",
  "tunggu": "Prospek",
  "tungguTeks": "masih prospek",
  "slides": [
    {
      "kelas": "v0",
      "art": "person",
      "judul": "CRM",
      "teks": "Peluang penjualan per segmen dengan prioritas, tahap negosiasi, dan tindak lanjut.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Peluang",
          "m_peluang-m_peluang"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Peluang",
      "judul": "Dari prospek sampai menang",
      "teks": "Catat peluang sekali, pantau di dashboard. Saat ini {tunggu} peluang berstatus prospek.",
      "tombol": [
        [
          "Peluang",
          "m_peluang-m_peluang"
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
      "teks": "{segmen} data segmen dan {peluang} peluang tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Segmen",
          "m_segmen-m_segmen"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Segmen",
      "icon": "database",
      "tb": "segmen"
    },
    {
      "nama": "Jumlah Peluang",
      "icon": "struk",
      "tb": "peluang"
    }
  ],
  "kpi2": [
    {
      "nama": "Peluang Prospek",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Peluang Negosiasi",
      "icon": "process",
      "tb": "peluang",
      "saring": {
        "status": "Negosiasi"
      }
    },
    {
      "nama": "Peluang Menang",
      "icon": "check",
      "tb": "peluang",
      "saring": {
        "status": "Menang"
      }
    }
  ],
  "bar": {
    "judul": "Peluang per Segmen",
    "tb": "segmen",
    "per": "nama",
    "jumlah": "#n_peluang_segmen",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "peluang",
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
        "Segmen",
        "Data acuan aplikasi."
      ],
      [
        "Peluang",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_segmen-m_segmen":"m_segmen/m_segmen/1","m_peluang-m_peluang":"m_peluang/m_peluang/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master segmen","ikon":"","nama":"Segmen","singkat":"Segmen","url":"m_segmen-m_segmen"},
    {"id":5,"parent_id":0,"deskripsi":"","ikon":"person","slot":4,"nama":"Peluang","singkat":"Peluang","url":""},
    {"id":6,"parent_id":5,"deskripsi":"Catatan peluang","ikon":"","nama":"Peluang","singkat":"Peluang","url":"m_peluang-m_peluang"},
    {"id":7,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":8,"parent_id":7,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Peluang per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":9,"parent_id":7,"deskripsi":"Jumlah per segmen","ikon":"","nama":"Rekap Peluang per Segmen","singkat":"Peluang per Se","url":"lap-rekap"},
    {"id":10,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
