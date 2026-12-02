/* Konfigurasi Marketplace Tutor dan Les Privat (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: marketplace-tutor.data.js. */
var appInfo = {
  "nama": "Marketplace Tutor dan Les Privat",
  "organisasi": "Bimbel Contoh",
  "deskripsi": "Tutor, murid, sesi les berbiaya, dan pembayaran. Pencocokan otomatis belum ada.",
  "prefix": "marketplacetutor",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 21, Bandung",
      "Telp 022-0000-1110 | marketplacetutor@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Bimbel Contoh",
    "email": "marketplacetutor@example.com",
    "telepon": "0812-0000-1110",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_tutor": {"tb":"tutor","judul":"Tutor","sub":"Data master tutor","cols":["kode","nama","kapasitas","tarif","status","#n_sesi_tutor"]},
  "m_murid": {"tb":"murid","judul":"Murid","sub":"Data master murid","cols":["kode","nama","telepon","status","#n_sesi_murid"]},
  "m_sesi": {"tb":"sesi","judul":"Sesi","sub":"Catatan sesi","cols":["nomor","tgl","murid_id","tutor_id","#biaya","status"],"alur":["Dipesan","Checkin","Selesai","Batal"]},
  "m_pembayaran": {"tb":"pembayaran","judul":"Pembayaran","sub":"Catatan pembayaran","cols":["nomor","tgl","nama","sesi_id","nominal","status"],"alur":["Menunggu","Lunas"]}
};

var appHitung = {
  "biaya": {"tb":"sesi","t":"Biaya","kali":["jam","tarif"]},
  "n_sesi_tutor": {"tb":"tutor","t":"Sesi","fmt":"angka","n":"sesi"},
  "n_sesi_murid": {"tb":"murid","t":"Sesi","fmt":"angka","n":"sesi"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Sesi","tb":"sesi","meta":["nama","murid_id","tutor_id"],"catatan":["Dokumen ini dicetak dari aplikasi Marketplace Tutor dan Les Privat."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]},
  "bukti_pembayaran": {"judul":"Bukti Pembayaran","tb":"pembayaran","meta":["nama","sesi_id"],"catatan":["Dokumen ini dicetak dari aplikasi Marketplace Tutor dan Les Privat."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Sesi per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"sesi","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Total","#biaya"]],"chip":"status"},
  "rekap": {"judul":"Rekap Sesi per Murid","sub":"Jumlah per murid","tb":"sesi","per":"murid_id","pJudul":"Murid","kolom":[["Jumlah"],["Total","#biaya"]],"chip":"status"},
  "bulanan_pembayaran": {"judul":"Pembayaran per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"pembayaran","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Nominal","nominal"]],"chip":"status"},
  "rekap_pembayaran": {"judul":"Rekap Pembayaran per Sesi","sub":"Jumlah per sesi","tb":"pembayaran","per":"sesi_id","pJudul":"Sesi","kolom":[["Jumlah"],["Nominal","nominal"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Sesi",
  "tunggu": "Dipesan",
  "tungguTeks": "belum check-in",
  "slides": [
    {
      "kelas": "v0",
      "art": "edu",
      "judul": "Marketplace Tutor dan Les Privat",
      "teks": "Tutor, murid, sesi les berbiaya, dan pembayaran. Pencocokan otomatis belum ada.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Sesi",
          "m_sesi-m_sesi"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Sesi",
      "judul": "Dari dipesan sampai batal",
      "teks": "Catat sesi sekali, pantau di dashboard. Saat ini {tunggu} sesi berstatus dipesan.",
      "tombol": [
        [
          "Sesi",
          "m_sesi-m_sesi"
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
      "teks": "{tutor} data tutor dan {sesi} sesi tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Tutor",
          "m_tutor-m_tutor"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Tutor",
      "icon": "database",
      "tb": "tutor"
    },
    {
      "nama": "Jumlah Murid",
      "icon": "person",
      "tb": "murid"
    },
    {
      "nama": "Jumlah Sesi",
      "icon": "struk",
      "tb": "sesi"
    },
    {
      "nama": "Total Sesi",
      "icon": "koin",
      "tb": "sesi",
      "jumlah": "#biaya"
    }
  ],
  "kpi2": [
    {
      "nama": "Sesi Dipesan",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Sesi Checkin",
      "icon": "process",
      "tb": "sesi",
      "saring": {
        "status": "Checkin"
      }
    },
    {
      "nama": "Sesi Selesai",
      "icon": "check",
      "tb": "sesi",
      "saring": {
        "status": "Selesai"
      }
    },
    {
      "nama": "Sesi Batal",
      "icon": "check",
      "tb": "sesi",
      "saring": {
        "status": "Batal"
      }
    }
  ],
  "bar": {
    "judul": "Sesi per Tutor",
    "tb": "tutor",
    "per": "nama",
    "jumlah": "#n_sesi_tutor",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "sesi",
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
        "Tutor",
        "Data acuan aplikasi."
      ],
      [
        "Sesi",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_tutor-m_tutor":"m_tutor/m_tutor/1","m_murid-m_murid":"m_murid/m_murid/1","m_sesi-m_sesi":"m_sesi/m_sesi/1","m_pembayaran-m_pembayaran":"m_pembayaran/m_pembayaran/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua","lap-bulanan_pembayaran":"lap/bulanan_pembayaran/semua","lap-rekap_pembayaran":"lap/rekap_pembayaran/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master tutor","ikon":"","nama":"Tutor","singkat":"Tutor","url":"m_tutor-m_tutor"},
    {"id":5,"parent_id":3,"deskripsi":"Data master murid","ikon":"","nama":"Murid","singkat":"Murid","url":"m_murid-m_murid"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"edu","slot":4,"nama":"Sesi","singkat":"Sesi","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan sesi","ikon":"","nama":"Sesi","singkat":"Sesi","url":"m_sesi-m_sesi"},
    {"id":8,"parent_id":6,"deskripsi":"Catatan pembayaran","ikon":"","nama":"Pembayaran","singkat":"Pembayaran","url":"m_pembayaran-m_pembayaran"},
    {"id":9,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":10,"parent_id":9,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Sesi per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":11,"parent_id":9,"deskripsi":"Jumlah per murid","ikon":"","nama":"Rekap Sesi per Murid","singkat":"Sesi per Murid","url":"lap-rekap"},
    {"id":12,"parent_id":9,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Pembayaran per Bulan","singkat":"Bulan","url":"lap-bulanan_pembayaran"},
    {"id":13,"parent_id":9,"deskripsi":"Jumlah per sesi","ikon":"","nama":"Rekap Pembayaran per Sesi","singkat":"Pembayaran per","url":"lap-rekap_pembayaran"},
    {"id":14,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
