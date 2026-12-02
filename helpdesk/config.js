/* Konfigurasi Helpdesk dan Ticketing (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: helpdesk.data.js. */
var appInfo = {
  "nama": "Helpdesk dan Ticketing",
  "organisasi": "Layanan TI",
  "deskripsi": "Terima keluhan, tetapkan prioritas, catat tindak lanjut, dan pantau tiket sampai selesai.",
  "prefix": "helpdesk",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 13, Bandung",
      "Telp 022-0000-1012 | helpdesk@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Layanan TI",
    "email": "helpdesk@example.com",
    "telepon": "0812-0000-1012",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_kategori": {"tb":"kategori","judul":"Kategori","sub":"Data master kategori","cols":["kode","nama","status","#n_tiket_kategori"]},
  "m_tiket": {"tb":"tiket","judul":"Tiket","sub":"Catatan tiket","cols":["nomor","tgl","nama","pengaju","kategori_id","status"],"alur":["Baru","Diproses","Selesai"],"anak":[{"tb":"tindak_tiket","cols":["tgl","nama","petugas"]}]}
};

var appHitung = {
  "n_tiket_kategori": {"tb":"kategori","t":"Tiket","fmt":"angka","n":"tiket"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Tiket","tb":"tiket","meta":["nama","pengaju","kategori_id"],"catatan":["Dokumen ini dicetak dari aplikasi Helpdesk dan Ticketing."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"tindak_tiket","cols":["tgl","nama","petugas"]},"ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Tiket per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"tiket","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"]],"chip":"status"},
  "rekap": {"judul":"Rekap Tiket per Kategori","sub":"Jumlah per kategori","tb":"tiket","per":"kategori_id","pJudul":"Kategori","kolom":[["Jumlah"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Tiket",
  "tunggu": "Baru",
  "tungguTeks": "belum ditangani",
  "slides": [
    {
      "kelas": "v0",
      "art": "bel",
      "judul": "Helpdesk dan Ticketing",
      "teks": "Terima keluhan, tetapkan prioritas, catat tindak lanjut, dan pantau tiket sampai selesai.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Tiket",
          "m_tiket-m_tiket"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Tiket",
      "judul": "Dari baru sampai selesai",
      "teks": "Catat tiket sekali, pantau di dashboard. Saat ini {tunggu} tiket berstatus baru.",
      "tombol": [
        [
          "Tiket",
          "m_tiket-m_tiket"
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
      "teks": "{kategori} data kategori dan {tiket} tiket tercatat. Rekap dibaca dari data yang sama.",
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
      "nama": "Jumlah Tiket",
      "icon": "struk",
      "tb": "tiket"
    }
  ],
  "kpi2": [
    {
      "nama": "Tiket Baru",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Tiket Diproses",
      "icon": "process",
      "tb": "tiket",
      "saring": {
        "status": "Diproses"
      }
    },
    {
      "nama": "Tiket Selesai",
      "icon": "check",
      "tb": "tiket",
      "saring": {
        "status": "Selesai"
      }
    }
  ],
  "bar": {
    "judul": "Tiket per Kategori",
    "tb": "kategori",
    "per": "nama",
    "jumlah": "#n_tiket_kategori",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "tiket",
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
        "Tiket",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_kategori-m_kategori":"m_kategori/m_kategori/1","m_tiket-m_tiket":"m_tiket/m_tiket/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master kategori","ikon":"","nama":"Kategori","singkat":"Kategori","url":"m_kategori-m_kategori"},
    {"id":5,"parent_id":0,"deskripsi":"","ikon":"bel","slot":4,"nama":"Tiket","singkat":"Tiket","url":""},
    {"id":6,"parent_id":5,"deskripsi":"Catatan tiket","ikon":"","nama":"Tiket","singkat":"Tiket","url":"m_tiket-m_tiket"},
    {"id":7,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":8,"parent_id":7,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Tiket per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":9,"parent_id":7,"deskripsi":"Jumlah per kategori","ikon":"","nama":"Rekap Tiket per Kategori","singkat":"Tiket per Kate","url":"lap-rekap"},
    {"id":10,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
