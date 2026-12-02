/* Konfigurasi Wedding dan Event Planner (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: wedding-planner.data.js. */
var appInfo = {
  "nama": "Wedding dan Event Planner",
  "organisasi": "Planner Contoh",
  "deskripsi": "Rencanakan acara, pilih vendor, dan hitung total biaya rencana.",
  "prefix": "weddingplanner",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 70, Bandung",
      "Telp 022-0000-1069 | weddingplanner@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Planner Contoh",
    "email": "weddingplanner@example.com",
    "telepon": "0812-0000-1069",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_vendor": {"tb":"vendor","judul":"Vendor","sub":"Data master vendor","cols":["kode","nama","jenis","telepon","status","#n_rencana_vendor"]},
  "m_acara": {"tb":"acara","judul":"Acara","sub":"Catatan acara","cols":["nomor","tgl","nama","klien","lokasi","#total_acara","status"],"alur":["Perencanaan","Persiapan","Selesai"],"anak":[{"tb":"rencana","cols":["vendor_id","jumlah","harga","#jml_rencana"]}]}
};

var appHitung = {
  "jml_rencana": {"tb":"rencana","t":"Subtotal","kali":["jumlah","harga"]},
  "total_acara": {"tb":"acara","t":"Total","jumlah":{"tb":"rencana","kol":"#jml_rencana"}},
  "n_rencana_vendor": {"tb":"vendor","t":"Rencana vendor","fmt":"angka","n":"rencana"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Acara","tb":"acara","meta":["nama","klien","lokasi"],"catatan":["Dokumen ini dicetak dari aplikasi Wedding dan Event Planner."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"rencana","cols":["vendor_id","jumlah","harga","#jml_rencana"]},"ringkas":["#total_acara"],"terbilang":"#total_acara","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Acara per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"acara","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Total","#total_acara"]],"chip":"status"},
  "rekap": {"judul":"Rekap Acara per Status","sub":"Jumlah per status","tb":"acara","per":"status","pJudul":"Status","kolom":[["Jumlah"],["Total","#total_acara"]]}
};

var appBeranda = {
  "istilah": "Acara",
  "tunggu": "Perencanaan",
  "tungguTeks": "masih perencanaan",
  "slides": [
    {
      "kelas": "v0",
      "art": "calendar",
      "judul": "Wedding dan Event Planner",
      "teks": "Rencanakan acara, pilih vendor, dan hitung total biaya rencana.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Acara",
          "m_acara-m_acara"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Acara",
      "judul": "Dari perencanaan sampai selesai",
      "teks": "Catat acara sekali, pantau di dashboard. Saat ini {tunggu} acara berstatus perencanaan.",
      "tombol": [
        [
          "Acara",
          "m_acara-m_acara"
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
      "teks": "{vendor} data vendor dan {acara} acara tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Vendor",
          "m_vendor-m_vendor"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Vendor",
      "icon": "database",
      "tb": "vendor"
    },
    {
      "nama": "Jumlah Acara",
      "icon": "struk",
      "tb": "acara"
    },
    {
      "nama": "Total Acara",
      "icon": "koin",
      "tb": "acara",
      "jumlah": "#total_acara"
    }
  ],
  "kpi2": [
    {
      "nama": "Acara Perencanaan",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Acara Persiapan",
      "icon": "process",
      "tb": "acara",
      "saring": {
        "status": "Persiapan"
      }
    },
    {
      "nama": "Acara Selesai",
      "icon": "check",
      "tb": "acara",
      "saring": {
        "status": "Selesai"
      }
    }
  ],
  "bar": {
    "judul": "Rencana vendor per Vendor",
    "tb": "vendor",
    "per": "nama",
    "jumlah": "#n_rencana_vendor",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "acara",
    "tgl": "tgl",
    "kolom": [
      "nomor",
      "tgl",
      "nama",
      "#total_acara"
    ]
  },
  "alur": {
    "judul": "Satu alur dari data ke laporan",
    "teks": "Setiap catatan dibuat sekali, lalu dipakai oleh cetak, laporan, dan dashboard.",
    "langkah": [
      [
        "Vendor",
        "Data acuan aplikasi."
      ],
      [
        "Acara",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_vendor-m_vendor":"m_vendor/m_vendor/1","m_acara-m_acara":"m_acara/m_acara/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/1"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master vendor","ikon":"","nama":"Vendor","singkat":"Vendor","url":"m_vendor-m_vendor"},
    {"id":5,"parent_id":0,"deskripsi":"","ikon":"calendar","slot":4,"nama":"Acara","singkat":"Acara","url":""},
    {"id":6,"parent_id":5,"deskripsi":"Catatan acara","ikon":"","nama":"Acara","singkat":"Acara","url":"m_acara-m_acara"},
    {"id":7,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":8,"parent_id":7,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Acara per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":9,"parent_id":7,"deskripsi":"Jumlah per status","ikon":"","nama":"Rekap Acara per Status","singkat":"Acara per Stat","url":"lap-rekap"},
    {"id":10,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
