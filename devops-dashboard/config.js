/* Konfigurasi DevOps Dashboard (Pencatat) (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: devops-dashboard.data.js. */
var appInfo = {
  "nama": "DevOps Dashboard (Pencatat)",
  "organisasi": "Tim Platform",
  "deskripsi": "Layanan dan riwayat deploy yang dicatat manual. Integrasi API CI/CD eksternal belum ada.",
  "prefix": "devopsdashboard",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 78, Bandung",
      "Telp 022-0000-1077 | devopsdashboard@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Tim Platform",
    "email": "devopsdashboard@example.com",
    "telepon": "0812-0000-1077",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_layanan": {"tb":"layanan","judul":"Layanan","sub":"Data master layanan","cols":["kode","nama","lingkungan","status","#n_deploy_layanan"]},
  "m_deploy": {"tb":"deploy","judul":"Deploy","sub":"Catatan deploy","cols":["nomor","tgl","nama","layanan_id","versi","status"],"alur":["Antre","Berjalan","Sukses","Gagal"]}
};

var appHitung = {
  "n_deploy_layanan": {"tb":"layanan","t":"Deploy","fmt":"angka","n":"deploy"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Deploy","tb":"deploy","meta":["nama","layanan_id","versi"],"catatan":["Dokumen ini dicetak dari aplikasi DevOps Dashboard (Pencatat)."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Deploy per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"deploy","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"]],"chip":"status"},
  "rekap": {"judul":"Rekap Deploy per Layanan","sub":"Jumlah per layanan","tb":"deploy","per":"layanan_id","pJudul":"Layanan","kolom":[["Jumlah"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Deploy",
  "tunggu": "Antre",
  "tungguTeks": "belum berjalan",
  "slides": [
    {
      "kelas": "v0",
      "art": "terminal",
      "judul": "DevOps Dashboard (Pencatat)",
      "teks": "Layanan dan riwayat deploy yang dicatat manual. Integrasi API CI/CD eksternal belum ada.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Deploy",
          "m_deploy-m_deploy"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Deploy",
      "judul": "Dari antre sampai gagal",
      "teks": "Catat deploy sekali, pantau di dashboard. Saat ini {tunggu} deploy berstatus antre.",
      "tombol": [
        [
          "Deploy",
          "m_deploy-m_deploy"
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
      "teks": "{layanan} data layanan dan {deploy} deploy tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Layanan",
          "m_layanan-m_layanan"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Layanan",
      "icon": "database",
      "tb": "layanan"
    },
    {
      "nama": "Jumlah Deploy",
      "icon": "struk",
      "tb": "deploy"
    }
  ],
  "kpi2": [
    {
      "nama": "Deploy Antre",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Deploy Berjalan",
      "icon": "process",
      "tb": "deploy",
      "saring": {
        "status": "Berjalan"
      }
    },
    {
      "nama": "Deploy Sukses",
      "icon": "check",
      "tb": "deploy",
      "saring": {
        "status": "Sukses"
      }
    },
    {
      "nama": "Deploy Gagal",
      "icon": "check",
      "tb": "deploy",
      "saring": {
        "status": "Gagal"
      }
    }
  ],
  "bar": {
    "judul": "Deploy per Layanan",
    "tb": "layanan",
    "per": "nama",
    "jumlah": "#n_deploy_layanan",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "deploy",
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
        "Layanan",
        "Data acuan aplikasi."
      ],
      [
        "Deploy",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_layanan-m_layanan":"m_layanan/m_layanan/1","m_deploy-m_deploy":"m_deploy/m_deploy/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master layanan","ikon":"","nama":"Layanan","singkat":"Layanan","url":"m_layanan-m_layanan"},
    {"id":5,"parent_id":0,"deskripsi":"","ikon":"terminal","slot":4,"nama":"Deploy","singkat":"Deploy","url":""},
    {"id":6,"parent_id":5,"deskripsi":"Catatan deploy","ikon":"","nama":"Deploy","singkat":"Deploy","url":"m_deploy-m_deploy"},
    {"id":7,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":8,"parent_id":7,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Deploy per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":9,"parent_id":7,"deskripsi":"Jumlah per layanan","ikon":"","nama":"Rekap Deploy per Layanan","singkat":"Deploy per Lay","url":"lap-rekap"},
    {"id":10,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
