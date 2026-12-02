/* Konfigurasi Pajak Online (Pencatat) (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: pajak-online.data.js. */
var appInfo = {
  "nama": "Pajak Online (Pencatat)",
  "organisasi": "Wajib Pajak Contoh",
  "deskripsi": "Jenis pajak, wajib pajak, dan setoran tercatat. Perhitungan, e-filing, dan regulasi pajak tidak dimodelkan.",
  "prefix": "pajakonline",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 46, Bandung",
      "Telp 022-0000-1045 | pajakonline@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Wajib Pajak Contoh",
    "email": "pajakonline@example.com",
    "telepon": "0812-0000-1045",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_jenis": {"tb":"jenis","judul":"Jenis","sub":"Data master jenis","cols":["kode","nama","status"]},
  "m_wajib": {"tb":"wajib","judul":"Wajib","sub":"Data master wajib","cols":["kode","nama","jenis_id","telepon","alamat","#n_setoran_wajib"]},
  "m_setoran": {"tb":"setoran","judul":"Setoran","sub":"Catatan setoran","cols":["nomor","tgl","nama","wajib_id","jenis","status"],"alur":["Dicatat","Disetor"]}
};

var appHitung = {
  "n_setoran_wajib": {"tb":"wajib","t":"Setoran","fmt":"angka","n":"setoran"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Setoran","tb":"setoran","meta":["nama","wajib_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Pajak Online (Pencatat)."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Setoran per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"setoran","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Nominal","nominal"]],"chip":"status"},
  "rekap": {"judul":"Rekap Setoran per Wajib","sub":"Jumlah per wajib","tb":"setoran","per":"wajib_id","pJudul":"Wajib","kolom":[["Jumlah"],["Nominal","nominal"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Setoran",
  "tunggu": "Dicatat",
  "tungguTeks": "belum disetor",
  "slides": [
    {
      "kelas": "v0",
      "art": "persen",
      "judul": "Pajak Online (Pencatat)",
      "teks": "Jenis pajak, wajib pajak, dan setoran tercatat. Perhitungan, e-filing, dan regulasi pajak tidak dimodelkan.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Setoran",
          "m_setoran-m_setoran"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Setoran",
      "judul": "Dari dicatat sampai disetor",
      "teks": "Catat setoran sekali, pantau di dashboard. Saat ini {tunggu} setoran berstatus dicatat.",
      "tombol": [
        [
          "Setoran",
          "m_setoran-m_setoran"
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
      "teks": "{jenis} data jenis dan {setoran} setoran tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Jenis",
          "m_jenis-m_jenis"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Jenis",
      "icon": "database",
      "tb": "jenis"
    },
    {
      "nama": "Jumlah Wajib",
      "icon": "person",
      "tb": "wajib"
    },
    {
      "nama": "Jumlah Setoran",
      "icon": "struk",
      "tb": "setoran"
    },
    {
      "nama": "Total Nominal",
      "icon": "koin",
      "tb": "setoran",
      "jumlah": "nominal"
    }
  ],
  "kpi2": [
    {
      "nama": "Setoran Dicatat",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Setoran Disetor",
      "icon": "process",
      "tb": "setoran",
      "saring": {
        "status": "Disetor"
      }
    }
  ],
  "bar": {
    "judul": "Setoran per Wajib",
    "tb": "wajib",
    "per": "nama",
    "jumlah": "#n_setoran_wajib",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "setoran",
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
        "Jenis",
        "Data acuan aplikasi."
      ],
      [
        "Setoran",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_jenis-m_jenis":"m_jenis/m_jenis/1","m_wajib-m_wajib":"m_wajib/m_wajib/1","m_setoran-m_setoran":"m_setoran/m_setoran/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master jenis","ikon":"","nama":"Jenis","singkat":"Jenis","url":"m_jenis-m_jenis"},
    {"id":5,"parent_id":3,"deskripsi":"Data master wajib","ikon":"","nama":"Wajib","singkat":"Wajib","url":"m_wajib-m_wajib"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"persen","slot":4,"nama":"Setoran","singkat":"Setoran","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan setoran","ikon":"","nama":"Setoran","singkat":"Setoran","url":"m_setoran-m_setoran"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Setoran per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per wajib","ikon":"","nama":"Rekap Setoran per Wajib","singkat":"Setoran per Wa","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
