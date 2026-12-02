/* Konfigurasi Email Marketing dan Newsletter (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: email-marketing.data.js. */
var appInfo = {
  "nama": "Email Marketing dan Newsletter",
  "organisasi": "Tim Pemasaran",
  "deskripsi": "Daftar kontak, kampanye, dan penerima. Pengiriman email butuh layanan eksternal; di sini hanya perencanaan.",
  "prefix": "emailmarketing",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 27, Bandung",
      "Telp 022-0000-1116 | emailmarketing@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Tim Pemasaran",
    "email": "emailmarketing@example.com",
    "telepon": "0812-0000-1116",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_daftar": {"tb":"daftar","judul":"Daftar","sub":"Data master daftar","cols":["kode","nama","status","#n_kampanye_daftar"]},
  "m_kampanye": {"tb":"kampanye","judul":"Kampanye","sub":"Catatan kampanye","cols":["nomor","tgl","nama","penulis","daftar_id","status"],"alur":["Draf","Terjadwal","Terkirim"],"anak":[{"tb":"penerima","cols":["tgl","oleh","isi"]}]}
};

var appHitung = {
  "n_kampanye_daftar": {"tb":"daftar","t":"Kampanye","fmt":"angka","n":"kampanye"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Kampanye","tb":"kampanye","meta":["nama","penulis","daftar_id"],"catatan":["Dokumen ini dicetak dari aplikasi Email Marketing dan Newsletter."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"penerima","cols":["tgl","oleh","isi"]},"ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Kampanye per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"kampanye","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"]],"chip":"status"},
  "rekap": {"judul":"Rekap Kampanye per Daftar","sub":"Jumlah per daftar","tb":"kampanye","per":"daftar_id","pJudul":"Daftar","kolom":[["Jumlah"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Kampanye",
  "tunggu": "Draf",
  "tungguTeks": "belum terjadwal",
  "slides": [
    {
      "kelas": "v0",
      "art": "envelope",
      "judul": "Email Marketing dan Newsletter",
      "teks": "Daftar kontak, kampanye, dan penerima. Pengiriman email butuh layanan eksternal; di sini hanya perencanaan.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Kampanye",
          "m_kampanye-m_kampanye"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Kampanye",
      "judul": "Dari draf sampai terkirim",
      "teks": "Catat kampanye sekali, pantau di dashboard. Saat ini {tunggu} kampanye berstatus draf.",
      "tombol": [
        [
          "Kampanye",
          "m_kampanye-m_kampanye"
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
      "teks": "{daftar} data daftar dan {kampanye} kampanye tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Daftar",
          "m_daftar-m_daftar"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Daftar",
      "icon": "database",
      "tb": "daftar"
    },
    {
      "nama": "Jumlah Kampanye",
      "icon": "struk",
      "tb": "kampanye"
    }
  ],
  "kpi2": [
    {
      "nama": "Kampanye Draf",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Kampanye Terjadwal",
      "icon": "process",
      "tb": "kampanye",
      "saring": {
        "status": "Terjadwal"
      }
    },
    {
      "nama": "Kampanye Terkirim",
      "icon": "check",
      "tb": "kampanye",
      "saring": {
        "status": "Terkirim"
      }
    }
  ],
  "bar": {
    "judul": "Kampanye per Daftar",
    "tb": "daftar",
    "per": "nama",
    "jumlah": "#n_kampanye_daftar",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "kampanye",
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
        "Daftar",
        "Data acuan aplikasi."
      ],
      [
        "Kampanye",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_daftar-m_daftar":"m_daftar/m_daftar/1","m_kampanye-m_kampanye":"m_kampanye/m_kampanye/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master daftar","ikon":"","nama":"Daftar","singkat":"Daftar","url":"m_daftar-m_daftar"},
    {"id":5,"parent_id":0,"deskripsi":"","ikon":"envelope","slot":4,"nama":"Kampanye","singkat":"Kampanye","url":""},
    {"id":6,"parent_id":5,"deskripsi":"Catatan kampanye","ikon":"","nama":"Kampanye","singkat":"Kampanye","url":"m_kampanye-m_kampanye"},
    {"id":7,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":8,"parent_id":7,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Kampanye per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":9,"parent_id":7,"deskripsi":"Jumlah per daftar","ikon":"","nama":"Rekap Kampanye per Daftar","singkat":"Kampanye per D","url":"lap-rekap"},
    {"id":10,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
