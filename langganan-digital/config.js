/* Konfigurasi Langganan Digital (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: langganan-digital.data.js. */
var appInfo = {
  "nama": "Langganan Digital",
  "organisasi": "Layanan Contoh",
  "deskripsi": "Paket, pelanggan, dan tagihan berulang. Penagihan otomatis belum ada; tagihan dibuat manual.",
  "prefix": "langganandigital",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 21, Bandung",
      "Telp 022-0000-1020 | langganandigital@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Layanan Contoh",
    "email": "langganandigital@example.com",
    "telepon": "0812-0000-1020",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_paket": {"tb":"paket","judul":"Paket","sub":"Data master paket","cols":["kode","nama","status"]},
  "m_pelanggan": {"tb":"pelanggan","judul":"Pelanggan","sub":"Data master pelanggan","cols":["kode","nama","paket_id","telepon","alamat","#n_tagihan_pelanggan"]},
  "m_tagihan": {"tb":"tagihan","judul":"Tagihan","sub":"Catatan tagihan","cols":["nomor","tgl","nama","pelanggan_id","jenis","status"],"alur":["Menunggu","Lunas"]}
};

var appHitung = {
  "n_tagihan_pelanggan": {"tb":"pelanggan","t":"Tagihan","fmt":"angka","n":"tagihan"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Tagihan","tb":"tagihan","meta":["nama","pelanggan_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Langganan Digital."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Tagihan per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"tagihan","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Nominal","nominal"]],"chip":"status"},
  "rekap": {"judul":"Rekap Tagihan per Pelanggan","sub":"Jumlah per pelanggan","tb":"tagihan","per":"pelanggan_id","pJudul":"Pelanggan","kolom":[["Jumlah"],["Nominal","nominal"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Tagihan",
  "tunggu": "Menunggu",
  "tungguTeks": "belum dibayar",
  "slides": [
    {
      "kelas": "v0",
      "art": "card",
      "judul": "Langganan Digital",
      "teks": "Paket, pelanggan, dan tagihan berulang. Penagihan otomatis belum ada; tagihan dibuat manual.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Tagihan",
          "m_tagihan-m_tagihan"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Tagihan",
      "judul": "Dari menunggu sampai lunas",
      "teks": "Catat tagihan sekali, pantau di dashboard. Saat ini {tunggu} tagihan berstatus menunggu.",
      "tombol": [
        [
          "Tagihan",
          "m_tagihan-m_tagihan"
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
      "teks": "{paket} data paket dan {tagihan} tagihan tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Paket",
          "m_paket-m_paket"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Paket",
      "icon": "database",
      "tb": "paket"
    },
    {
      "nama": "Jumlah Pelanggan",
      "icon": "person",
      "tb": "pelanggan"
    },
    {
      "nama": "Jumlah Tagihan",
      "icon": "struk",
      "tb": "tagihan"
    },
    {
      "nama": "Total Nominal",
      "icon": "koin",
      "tb": "tagihan",
      "jumlah": "nominal"
    }
  ],
  "kpi2": [
    {
      "nama": "Tagihan Menunggu",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Tagihan Lunas",
      "icon": "process",
      "tb": "tagihan",
      "saring": {
        "status": "Lunas"
      }
    }
  ],
  "bar": {
    "judul": "Tagihan per Pelanggan",
    "tb": "pelanggan",
    "per": "nama",
    "jumlah": "#n_tagihan_pelanggan",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "tagihan",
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
        "Paket",
        "Data acuan aplikasi."
      ],
      [
        "Tagihan",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_paket-m_paket":"m_paket/m_paket/1","m_pelanggan-m_pelanggan":"m_pelanggan/m_pelanggan/1","m_tagihan-m_tagihan":"m_tagihan/m_tagihan/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master paket","ikon":"","nama":"Paket","singkat":"Paket","url":"m_paket-m_paket"},
    {"id":5,"parent_id":3,"deskripsi":"Data master pelanggan","ikon":"","nama":"Pelanggan","singkat":"Pelanggan","url":"m_pelanggan-m_pelanggan"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"card","slot":4,"nama":"Tagihan","singkat":"Tagihan","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan tagihan","ikon":"","nama":"Tagihan","singkat":"Tagihan","url":"m_tagihan-m_tagihan"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Tagihan per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per pelanggan","ikon":"","nama":"Rekap Tagihan per Pelanggan","singkat":"Tagihan per Pe","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
