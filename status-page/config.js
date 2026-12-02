/* Konfigurasi Status Page dan Incident Management (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: status-page.data.js. */
var appInfo = {
  "nama": "Status Page dan Incident Management",
  "organisasi": "Tim Platform",
  "deskripsi": "Status layanan dan insiden berdampak. Pemantauan dan pembaruan terjadwal otomatis belum ada.",
  "prefix": "statuspage",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 60, Bandung",
      "Telp 022-0000-1149 | statuspage@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Tim Platform",
    "email": "statuspage@example.com",
    "telepon": "0812-0000-1149",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_layanan": {"tb":"layanan","judul":"Layanan","sub":"Data master layanan","cols":["kode","nama","status","#n_insiden_layanan"]},
  "m_insiden": {"tb":"insiden","judul":"Insiden","sub":"Catatan insiden","cols":["nomor","tgl","nama","layanan_id","dampak","status"],"alur":["Investigasi","Perbaikan","Selesai"]}
};

var appHitung = {
  "n_insiden_layanan": {"tb":"layanan","t":"Insiden","fmt":"angka","n":"insiden"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Insiden","tb":"insiden","meta":["nama","layanan_id","dampak"],"catatan":["Dokumen ini dicetak dari aplikasi Status Page dan Incident Management."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Insiden per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"insiden","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"]],"chip":"status"},
  "rekap": {"judul":"Rekap Insiden per Layanan","sub":"Jumlah per layanan","tb":"insiden","per":"layanan_id","pJudul":"Layanan","kolom":[["Jumlah"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Insiden",
  "tunggu": "Investigasi",
  "tungguTeks": "masih diselidiki",
  "slides": [
    {
      "kelas": "v0",
      "art": "bel",
      "judul": "Status Page dan Incident Management",
      "teks": "Status layanan dan insiden berdampak. Pemantauan dan pembaruan terjadwal otomatis belum ada.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Insiden",
          "m_insiden-m_insiden"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Insiden",
      "judul": "Dari investigasi sampai selesai",
      "teks": "Catat insiden sekali, pantau di dashboard. Saat ini {tunggu} insiden berstatus investigasi.",
      "tombol": [
        [
          "Insiden",
          "m_insiden-m_insiden"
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
      "teks": "{layanan} data layanan dan {insiden} insiden tercatat. Rekap dibaca dari data yang sama.",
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
      "nama": "Jumlah Insiden",
      "icon": "struk",
      "tb": "insiden"
    }
  ],
  "kpi2": [
    {
      "nama": "Insiden Investigasi",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Insiden Perbaikan",
      "icon": "process",
      "tb": "insiden",
      "saring": {
        "status": "Perbaikan"
      }
    },
    {
      "nama": "Insiden Selesai",
      "icon": "check",
      "tb": "insiden",
      "saring": {
        "status": "Selesai"
      }
    }
  ],
  "bar": {
    "judul": "Insiden per Layanan",
    "tb": "layanan",
    "per": "nama",
    "jumlah": "#n_insiden_layanan",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "insiden",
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
        "Insiden",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_layanan-m_layanan":"m_layanan/m_layanan/1","m_insiden-m_insiden":"m_insiden/m_insiden/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master layanan","ikon":"","nama":"Layanan","singkat":"Layanan","url":"m_layanan-m_layanan"},
    {"id":5,"parent_id":0,"deskripsi":"","ikon":"bel","slot":4,"nama":"Status","singkat":"Status","url":""},
    {"id":6,"parent_id":5,"deskripsi":"Catatan insiden","ikon":"","nama":"Insiden","singkat":"Insiden","url":"m_insiden-m_insiden"},
    {"id":7,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":8,"parent_id":7,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Insiden per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":9,"parent_id":7,"deskripsi":"Jumlah per layanan","ikon":"","nama":"Rekap Insiden per Layanan","singkat":"Insiden per La","url":"lap-rekap"},
    {"id":10,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
