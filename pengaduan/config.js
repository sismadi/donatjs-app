/* Konfigurasi Pengaduan Masyarakat (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: pengaduan.data.js. */
var appInfo = {
  "nama": "Pengaduan Masyarakat",
  "organisasi": "Pemerintah Desa Contoh",
  "deskripsi": "Terima pengaduan warga, tindak lanjut petugas, dan rekap per kategori.",
  "prefix": "pengaduan",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 43, Bandung",
      "Telp 022-0000-1042 | pengaduan@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Pemerintah Desa Contoh",
    "email": "pengaduan@example.com",
    "telepon": "0812-0000-1042",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_kategori": {"tb":"kategori","judul":"Kategori","sub":"Data master kategori","cols":["kode","nama","status","#n_pengaduan_kategori"]},
  "m_pengaduan": {"tb":"pengaduan","judul":"Pengaduan","sub":"Catatan pengaduan","cols":["nomor","tgl","nama","pengaju","kategori_id","status"],"alur":["Masuk","Diproses","Selesai"],"anak":[{"tb":"tindak_pengaduan","cols":["tgl","nama","petugas"]}]}
};

var appHitung = {
  "n_pengaduan_kategori": {"tb":"kategori","t":"Pengaduan","fmt":"angka","n":"pengaduan"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Pengaduan","tb":"pengaduan","meta":["nama","pengaju","kategori_id"],"catatan":["Dokumen ini dicetak dari aplikasi Pengaduan Masyarakat."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"tindak_pengaduan","cols":["tgl","nama","petugas"]},"ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Pengaduan per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"pengaduan","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"]],"chip":"status"},
  "rekap": {"judul":"Rekap Pengaduan per Kategori","sub":"Jumlah per kategori","tb":"pengaduan","per":"kategori_id","pJudul":"Kategori","kolom":[["Jumlah"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Pengaduan",
  "tunggu": "Masuk",
  "tungguTeks": "belum ditangani",
  "slides": [
    {
      "kelas": "v0",
      "art": "bel",
      "judul": "Pengaduan Masyarakat",
      "teks": "Terima pengaduan warga, tindak lanjut petugas, dan rekap per kategori.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Pengaduan",
          "m_pengaduan-m_pengaduan"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Pengaduan",
      "judul": "Dari masuk sampai selesai",
      "teks": "Catat pengaduan sekali, pantau di dashboard. Saat ini {tunggu} pengaduan berstatus masuk.",
      "tombol": [
        [
          "Pengaduan",
          "m_pengaduan-m_pengaduan"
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
      "teks": "{kategori} data kategori dan {pengaduan} pengaduan tercatat. Rekap dibaca dari data yang sama.",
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
      "nama": "Jumlah Pengaduan",
      "icon": "struk",
      "tb": "pengaduan"
    }
  ],
  "kpi2": [
    {
      "nama": "Pengaduan Masuk",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Pengaduan Diproses",
      "icon": "process",
      "tb": "pengaduan",
      "saring": {
        "status": "Diproses"
      }
    },
    {
      "nama": "Pengaduan Selesai",
      "icon": "check",
      "tb": "pengaduan",
      "saring": {
        "status": "Selesai"
      }
    }
  ],
  "bar": {
    "judul": "Pengaduan per Kategori",
    "tb": "kategori",
    "per": "nama",
    "jumlah": "#n_pengaduan_kategori",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "pengaduan",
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
        "Pengaduan",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_kategori-m_kategori":"m_kategori/m_kategori/1","m_pengaduan-m_pengaduan":"m_pengaduan/m_pengaduan/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master kategori","ikon":"","nama":"Kategori","singkat":"Kategori","url":"m_kategori-m_kategori"},
    {"id":5,"parent_id":0,"deskripsi":"","ikon":"bel","slot":4,"nama":"Pengaduan","singkat":"Pengaduan","url":""},
    {"id":6,"parent_id":5,"deskripsi":"Catatan pengaduan","ikon":"","nama":"Pengaduan","singkat":"Pengaduan","url":"m_pengaduan-m_pengaduan"},
    {"id":7,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":8,"parent_id":7,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Pengaduan per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":9,"parent_id":7,"deskripsi":"Jumlah per kategori","ikon":"","nama":"Rekap Pengaduan per Kategori","singkat":"Pengaduan per ","url":"lap-rekap"},
    {"id":10,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
