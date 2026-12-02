/* Konfigurasi Asuransi Online (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: asuransi.data.js. */
var appInfo = {
  "nama": "Asuransi Online",
  "organisasi": "Asuransi Contoh",
  "deskripsi": "Produk, nasabah, polis, dan klaim berjenjang. Data contoh fiktif.",
  "prefix": "asuransi",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 7, Bandung",
      "Telp 022-0000-1096 | asuransi@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Asuransi Contoh",
    "email": "asuransi@example.com",
    "telepon": "0812-0000-1096",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_produk": {"tb":"produk","judul":"Produk","sub":"Data master produk","cols":["kode","nama","status"]},
  "m_nasabah": {"tb":"nasabah","judul":"Nasabah","sub":"Data master nasabah","cols":["kode","nama","produk_id","telepon","alamat","#n_klaim_nasabah"]},
  "m_klaim": {"tb":"klaim","judul":"Klaim","sub":"Catatan klaim","cols":["nomor","tgl","nama","nasabah_id","jenis","status"],"alur":["Diajukan","Verifikasi","Dibayar"]},
  "m_polis": {"tb":"polis","judul":"Polis","sub":"Catatan polis","cols":["nomor","tgl","nama","nasabah_id","premi","status"],"alur":["Aktif","Berakhir"]}
};

var appHitung = {
  "n_klaim_nasabah": {"tb":"nasabah","t":"Klaim","fmt":"angka","n":"klaim"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Klaim","tb":"klaim","meta":["nama","nasabah_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Asuransi Online."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]},
  "bukti_polis": {"judul":"Bukti Polis","tb":"polis","meta":["nama","nasabah_id"],"catatan":["Dokumen ini dicetak dari aplikasi Asuransi Online."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Klaim per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"klaim","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Nominal","nominal"]],"chip":"status"},
  "rekap": {"judul":"Rekap Klaim per Nasabah","sub":"Jumlah per nasabah","tb":"klaim","per":"nasabah_id","pJudul":"Nasabah","kolom":[["Jumlah"],["Nominal","nominal"]],"chip":"status"},
  "bulanan_polis": {"judul":"Polis per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"polis","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Premi","premi"]],"chip":"status"},
  "rekap_polis": {"judul":"Rekap Polis per Nasabah","sub":"Jumlah per nasabah","tb":"polis","per":"nasabah_id","pJudul":"Nasabah","kolom":[["Jumlah"],["Premi","premi"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Klaim",
  "tunggu": "Diajukan",
  "tungguTeks": "belum diverifikasi",
  "slides": [
    {
      "kelas": "v0",
      "art": "bank",
      "judul": "Asuransi Online",
      "teks": "Produk, nasabah, polis, dan klaim berjenjang. Data contoh fiktif.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Klaim",
          "m_klaim-m_klaim"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Klaim",
      "judul": "Dari diajukan sampai dibayar",
      "teks": "Catat klaim sekali, pantau di dashboard. Saat ini {tunggu} klaim berstatus diajukan.",
      "tombol": [
        [
          "Klaim",
          "m_klaim-m_klaim"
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
      "teks": "{produk} data produk dan {klaim} klaim tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Produk",
          "m_produk-m_produk"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Produk",
      "icon": "database",
      "tb": "produk"
    },
    {
      "nama": "Jumlah Nasabah",
      "icon": "person",
      "tb": "nasabah"
    },
    {
      "nama": "Jumlah Klaim",
      "icon": "struk",
      "tb": "klaim"
    },
    {
      "nama": "Total Nominal",
      "icon": "koin",
      "tb": "klaim",
      "jumlah": "nominal"
    }
  ],
  "kpi2": [
    {
      "nama": "Klaim Diajukan",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Klaim Verifikasi",
      "icon": "process",
      "tb": "klaim",
      "saring": {
        "status": "Verifikasi"
      }
    },
    {
      "nama": "Klaim Dibayar",
      "icon": "check",
      "tb": "klaim",
      "saring": {
        "status": "Dibayar"
      }
    }
  ],
  "bar": {
    "judul": "Klaim per Nasabah",
    "tb": "nasabah",
    "per": "nama",
    "jumlah": "#n_klaim_nasabah",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "klaim",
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
        "Produk",
        "Data acuan aplikasi."
      ],
      [
        "Klaim",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_produk-m_produk":"m_produk/m_produk/1","m_nasabah-m_nasabah":"m_nasabah/m_nasabah/1","m_klaim-m_klaim":"m_klaim/m_klaim/1","m_polis-m_polis":"m_polis/m_polis/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua","lap-bulanan_polis":"lap/bulanan_polis/semua","lap-rekap_polis":"lap/rekap_polis/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master produk","ikon":"","nama":"Produk","singkat":"Produk","url":"m_produk-m_produk"},
    {"id":5,"parent_id":3,"deskripsi":"Data master nasabah","ikon":"","nama":"Nasabah","singkat":"Nasabah","url":"m_nasabah-m_nasabah"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"bank","slot":4,"nama":"Klaim","singkat":"Klaim","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan klaim","ikon":"","nama":"Klaim","singkat":"Klaim","url":"m_klaim-m_klaim"},
    {"id":8,"parent_id":6,"deskripsi":"Catatan polis","ikon":"","nama":"Polis","singkat":"Polis","url":"m_polis-m_polis"},
    {"id":9,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":10,"parent_id":9,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Klaim per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":11,"parent_id":9,"deskripsi":"Jumlah per nasabah","ikon":"","nama":"Rekap Klaim per Nasabah","singkat":"Klaim per Nasa","url":"lap-rekap"},
    {"id":12,"parent_id":9,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Polis per Bulan","singkat":"Bulan","url":"lap-bulanan_polis"},
    {"id":13,"parent_id":9,"deskripsi":"Jumlah per nasabah","ikon":"","nama":"Rekap Polis per Nasabah","singkat":"Polis per Nasa","url":"lap-rekap_polis"},
    {"id":14,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
