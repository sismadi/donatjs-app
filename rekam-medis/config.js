/* Konfigurasi Rekam Medis Elektronik (Pencatat) (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: rekam-medis.data.js. */
var appInfo = {
  "nama": "Rekam Medis Elektronik (Pencatat)",
  "organisasi": "Klinik Contoh",
  "deskripsi": "Pasien per poli, kunjungan, dan tindakan berbiaya. Privasi dan regulasi data kesehatan belum diterapkan: tanpa login atau enkripsi, jangan isi data nyata. Data contoh fiktif.",
  "prefix": "rekammedis",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 36, Bandung",
      "Telp 022-0000-1035 | rekammedis@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Klinik Contoh",
    "email": "rekammedis@example.com",
    "telepon": "0812-0000-1035",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_poli": {"tb":"poli","judul":"Poli","sub":"Data master poli","cols":["kode","nama","status"]},
  "m_pasien": {"tb":"pasien","judul":"Pasien","sub":"Data master pasien","cols":["kode","nama","poli_id","telepon","alamat","#n_kunjungan_pasien"]},
  "m_kunjungan": {"tb":"kunjungan","judul":"Kunjungan","sub":"Catatan kunjungan","cols":["nomor","tgl","nama","pasien_id","jenis","#total_kunjungan","status"],"alur":["Dicatat","Dibayar"],"anak":[{"tb":"tindakan","cols":["nama","jumlah","harga","#jml_tindakan"]}]}
};

var appHitung = {
  "jml_tindakan": {"tb":"tindakan","t":"Subtotal","kali":["jumlah","harga"]},
  "total_kunjungan": {"tb":"kunjungan","t":"Total","jumlah":{"tb":"tindakan","kol":"#jml_tindakan"}},
  "n_kunjungan_pasien": {"tb":"pasien","t":"Kunjungan","fmt":"angka","n":"kunjungan"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Kunjungan","tb":"kunjungan","meta":["nama","pasien_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Rekam Medis Elektronik (Pencatat)."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"tindakan","cols":["nama","jumlah","harga","#jml_tindakan"]},"ringkas":["#total_kunjungan"],"terbilang":"#total_kunjungan","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Kunjungan per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"kunjungan","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Total","#total_kunjungan"]],"chip":"status"},
  "rekap": {"judul":"Rekap Kunjungan per Pasien","sub":"Jumlah per pasien","tb":"kunjungan","per":"pasien_id","pJudul":"Pasien","kolom":[["Jumlah"],["Total","#total_kunjungan"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Kunjungan",
  "tunggu": "Dicatat",
  "tungguTeks": "belum dibayar",
  "slides": [
    {
      "kelas": "v0",
      "art": "process",
      "judul": "Rekam Medis Elektronik (Pencatat)",
      "teks": "Pasien per poli, kunjungan, dan tindakan berbiaya. Privasi dan regulasi data kesehatan belum diterapkan: tanpa login atau enkripsi, jangan isi data nyata. Data contoh fiktif.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Kunjungan",
          "m_kunjungan-m_kunjungan"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Kunjungan",
      "judul": "Dari dicatat sampai dibayar",
      "teks": "Catat kunjungan sekali, pantau di dashboard. Saat ini {tunggu} kunjungan berstatus dicatat.",
      "tombol": [
        [
          "Kunjungan",
          "m_kunjungan-m_kunjungan"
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
      "teks": "{poli} data poli dan {kunjungan} kunjungan tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Poli",
          "m_poli-m_poli"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Poli",
      "icon": "database",
      "tb": "poli"
    },
    {
      "nama": "Jumlah Pasien",
      "icon": "person",
      "tb": "pasien"
    },
    {
      "nama": "Jumlah Kunjungan",
      "icon": "struk",
      "tb": "kunjungan"
    },
    {
      "nama": "Total Kunjungan",
      "icon": "koin",
      "tb": "kunjungan",
      "jumlah": "#total_kunjungan"
    }
  ],
  "kpi2": [
    {
      "nama": "Kunjungan Dicatat",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Kunjungan Dibayar",
      "icon": "process",
      "tb": "kunjungan",
      "saring": {
        "status": "Dibayar"
      }
    }
  ],
  "bar": {
    "judul": "Kunjungan per Pasien",
    "tb": "pasien",
    "per": "nama",
    "jumlah": "#n_kunjungan_pasien",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "kunjungan",
    "tgl": "tgl",
    "kolom": [
      "nomor",
      "tgl",
      "nama",
      "#total_kunjungan"
    ]
  },
  "alur": {
    "judul": "Satu alur dari data ke laporan",
    "teks": "Setiap catatan dibuat sekali, lalu dipakai oleh cetak, laporan, dan dashboard.",
    "langkah": [
      [
        "Poli",
        "Data acuan aplikasi."
      ],
      [
        "Kunjungan",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_poli-m_poli":"m_poli/m_poli/1","m_pasien-m_pasien":"m_pasien/m_pasien/1","m_kunjungan-m_kunjungan":"m_kunjungan/m_kunjungan/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master poli","ikon":"","nama":"Poli","singkat":"Poli","url":"m_poli-m_poli"},
    {"id":5,"parent_id":3,"deskripsi":"Data master pasien","ikon":"","nama":"Pasien","singkat":"Pasien","url":"m_pasien-m_pasien"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"process","slot":4,"nama":"Kunjungan","singkat":"Kunjungan","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan kunjungan","ikon":"","nama":"Kunjungan","singkat":"Kunjungan","url":"m_kunjungan-m_kunjungan"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Kunjungan per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per pasien","ikon":"","nama":"Rekap Kunjungan per Pasien","singkat":"Kunjungan per ","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
