/* Konfigurasi LIMS (Laboratorium Penelitian) (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: lims.data.js. */
var appInfo = {
  "nama": "LIMS (Laboratorium Penelitian)",
  "organisasi": "Lab Penelitian Contoh",
  "deskripsi": "Proyek, sampel, dan pengujian dari diterima sampai selesai.",
  "prefix": "lims",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 50, Bandung",
      "Telp 022-0000-1139 | lims@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Lab Penelitian Contoh",
    "email": "lims@example.com",
    "telepon": "0812-0000-1139",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_proyek": {"tb":"proyek","judul":"Proyek","sub":"Data master proyek","cols":["kode","nama","status"]},
  "m_sampel": {"tb":"sampel","judul":"Sampel","sub":"Data master sampel","cols":["kode","nama","proyek_id","telepon","alamat","#n_pengujian_sampel"]},
  "m_pengujian": {"tb":"pengujian","judul":"Pengujian","sub":"Catatan pengujian","cols":["nomor","tgl","nama","sampel_id","jenis","status"],"alur":["Diterima","Diuji","Selesai"]}
};

var appHitung = {
  "n_pengujian_sampel": {"tb":"sampel","t":"Pengujian","fmt":"angka","n":"pengujian"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Pengujian","tb":"pengujian","meta":["nama","sampel_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi LIMS (Laboratorium Penelitian)."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Pengujian per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"pengujian","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Hasil","hasil"]],"chip":"status"},
  "rekap": {"judul":"Rekap Pengujian per Sampel","sub":"Jumlah per sampel","tb":"pengujian","per":"sampel_id","pJudul":"Sampel","kolom":[["Jumlah"],["Hasil","hasil"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Pengujian",
  "tunggu": "Diterima",
  "tungguTeks": "belum diuji",
  "slides": [
    {
      "kelas": "v0",
      "art": "process",
      "judul": "LIMS (Laboratorium Penelitian)",
      "teks": "Proyek, sampel, dan pengujian dari diterima sampai selesai.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Pengujian",
          "m_pengujian-m_pengujian"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Pengujian",
      "judul": "Dari diterima sampai selesai",
      "teks": "Catat pengujian sekali, pantau di dashboard. Saat ini {tunggu} pengujian berstatus diterima.",
      "tombol": [
        [
          "Pengujian",
          "m_pengujian-m_pengujian"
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
      "teks": "{proyek} data proyek dan {pengujian} pengujian tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Proyek",
          "m_proyek-m_proyek"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Proyek",
      "icon": "database",
      "tb": "proyek"
    },
    {
      "nama": "Jumlah Sampel",
      "icon": "person",
      "tb": "sampel"
    },
    {
      "nama": "Jumlah Pengujian",
      "icon": "struk",
      "tb": "pengujian"
    },
    {
      "nama": "Total Hasil",
      "icon": "koin",
      "tb": "pengujian",
      "jumlah": "hasil"
    }
  ],
  "kpi2": [
    {
      "nama": "Pengujian Diterima",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Pengujian Diuji",
      "icon": "process",
      "tb": "pengujian",
      "saring": {
        "status": "Diuji"
      }
    },
    {
      "nama": "Pengujian Selesai",
      "icon": "check",
      "tb": "pengujian",
      "saring": {
        "status": "Selesai"
      }
    }
  ],
  "bar": {
    "judul": "Pengujian per Sampel",
    "tb": "sampel",
    "per": "nama",
    "jumlah": "#n_pengujian_sampel",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "pengujian",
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
        "Proyek",
        "Data acuan aplikasi."
      ],
      [
        "Pengujian",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_proyek-m_proyek":"m_proyek/m_proyek/1","m_sampel-m_sampel":"m_sampel/m_sampel/1","m_pengujian-m_pengujian":"m_pengujian/m_pengujian/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master proyek","ikon":"","nama":"Proyek","singkat":"Proyek","url":"m_proyek-m_proyek"},
    {"id":5,"parent_id":3,"deskripsi":"Data master sampel","ikon":"","nama":"Sampel","singkat":"Sampel","url":"m_sampel-m_sampel"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"process","slot":4,"nama":"Pengujian","singkat":"Pengujian","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan pengujian","ikon":"","nama":"Pengujian","singkat":"Pengujian","url":"m_pengujian-m_pengujian"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Pengujian per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per sampel","ikon":"","nama":"Rekap Pengujian per Sampel","singkat":"Pengujian per ","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
