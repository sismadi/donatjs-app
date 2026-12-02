/* Konfigurasi Cloud Storage dan Drive (Katalog) (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: cloud-storage.data.js. */
var appInfo = {
  "nama": "Cloud Storage dan Drive (Katalog)",
  "organisasi": "Tim Contoh",
  "deskripsi": "Katalog metadata berkas per folder dan pengaturan akses. Penyimpanan objek dan tautan berbagi belum ada; upload di luar lingkup kit.",
  "prefix": "cloudstorage",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 80, Bandung",
      "Telp 022-0000-1079 | cloudstorage@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Tim Contoh",
    "email": "cloudstorage@example.com",
    "telepon": "0812-0000-1079",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_folder": {"tb":"folder","judul":"Folder","sub":"Data master folder","cols":["kode","nama","status","#n_berkas_folder"]},
  "m_berkas": {"tb":"berkas","judul":"Berkas","sub":"Catatan berkas","cols":["nomor","tgl","nama","folder_id","ukuran","status"],"alur":["Aktif","Arsip"]}
};

var appHitung = {
  "n_berkas_folder": {"tb":"folder","t":"Berkas","fmt":"angka","n":"berkas"}
};

var appCetak = {

};

var appLaporan = {
  "bulanan": {"judul":"Berkas per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"berkas","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Ukuran","ukuran"]],"chip":"status"},
  "rekap": {"judul":"Rekap Berkas per Folder","sub":"Jumlah per folder","tb":"berkas","per":"folder_id","pJudul":"Folder","kolom":[["Jumlah"],["Ukuran","ukuran"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Berkas",
  "tunggu": "Aktif",
  "tungguTeks": "masih aktif",
  "slides": [
    {
      "kelas": "v0",
      "art": "upload",
      "judul": "Cloud Storage dan Drive (Katalog)",
      "teks": "Katalog metadata berkas per folder dan pengaturan akses. Penyimpanan objek dan tautan berbagi belum ada; upload di luar lingkup kit.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Berkas",
          "m_berkas-m_berkas"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Berkas",
      "judul": "Dari aktif sampai arsip",
      "teks": "Catat berkas sekali, pantau di dashboard. Saat ini {tunggu} berkas berstatus aktif.",
      "tombol": [
        [
          "Berkas",
          "m_berkas-m_berkas"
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
      "teks": "{folder} data folder dan {berkas} berkas tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Folder",
          "m_folder-m_folder"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Folder",
      "icon": "database",
      "tb": "folder"
    },
    {
      "nama": "Jumlah Berkas",
      "icon": "struk",
      "tb": "berkas"
    },
    {
      "nama": "Total Ukuran",
      "icon": "koin",
      "tb": "berkas",
      "jumlah": "ukuran"
    }
  ],
  "kpi2": [
    {
      "nama": "Berkas Aktif",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Berkas Arsip",
      "icon": "process",
      "tb": "berkas",
      "saring": {
        "status": "Arsip"
      }
    }
  ],
  "bar": {
    "judul": "Berkas per Folder",
    "tb": "folder",
    "per": "nama",
    "jumlah": "#n_berkas_folder",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "berkas",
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
        "Folder",
        "Data acuan aplikasi."
      ],
      [
        "Berkas",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_folder-m_folder":"m_folder/m_folder/1","m_berkas-m_berkas":"m_berkas/m_berkas/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master folder","ikon":"","nama":"Folder","singkat":"Folder","url":"m_folder-m_folder"},
    {"id":5,"parent_id":0,"deskripsi":"","ikon":"upload","slot":4,"nama":"Berkas","singkat":"Berkas","url":""},
    {"id":6,"parent_id":5,"deskripsi":"Catatan berkas","ikon":"","nama":"Berkas","singkat":"Berkas","url":"m_berkas-m_berkas"},
    {"id":7,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":8,"parent_id":7,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Berkas per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":9,"parent_id":7,"deskripsi":"Jumlah per folder","ikon":"","nama":"Rekap Berkas per Folder","singkat":"Berkas per Fol","url":"lap-rekap"},
    {"id":10,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
