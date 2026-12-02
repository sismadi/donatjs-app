/* Konfigurasi Donasi dan Crowdfunding (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: donasi-crowdfunding.data.js. */
var appInfo = {
  "nama": "Donasi dan Crowdfunding",
  "organisasi": "Yayasan Contoh",
  "deskripsi": "Kampanye, donatur, dan donasi masuk. Pembayaran online belum ada; donasi dicatat manual.",
  "prefix": "donasicrowdfunding",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 22, Bandung",
      "Telp 022-0000-1021 | donasicrowdfunding@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Yayasan Contoh",
    "email": "donasicrowdfunding@example.com",
    "telepon": "0812-0000-1021",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_kampanye": {"tb":"kampanye","judul":"Kampanye","sub":"Data master kampanye","cols":["kode","nama","status"]},
  "m_donatur": {"tb":"donatur","judul":"Donatur","sub":"Data master donatur","cols":["kode","nama","kampanye_id","telepon","alamat","#n_donasi_donatur"]},
  "m_donasi": {"tb":"donasi","judul":"Donasi","sub":"Catatan donasi","cols":["nomor","tgl","nama","donatur_id","jenis","status"],"alur":["Menunggu","Diterima"]}
};

var appHitung = {
  "n_donasi_donatur": {"tb":"donatur","t":"Donasi","fmt":"angka","n":"donasi"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Donasi","tb":"donasi","meta":["nama","donatur_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Donasi dan Crowdfunding."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Donasi per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"donasi","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Nominal","nominal"]],"chip":"status"},
  "rekap": {"judul":"Rekap Donasi per Donatur","sub":"Jumlah per donatur","tb":"donasi","per":"donatur_id","pJudul":"Donatur","kolom":[["Jumlah"],["Nominal","nominal"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Donasi",
  "tunggu": "Menunggu",
  "tungguTeks": "belum dikonfirmasi",
  "slides": [
    {
      "kelas": "v0",
      "art": "dompet",
      "judul": "Donasi dan Crowdfunding",
      "teks": "Kampanye, donatur, dan donasi masuk. Pembayaran online belum ada; donasi dicatat manual.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Donasi",
          "m_donasi-m_donasi"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Donasi",
      "judul": "Dari menunggu sampai diterima",
      "teks": "Catat donasi sekali, pantau di dashboard. Saat ini {tunggu} donasi berstatus menunggu.",
      "tombol": [
        [
          "Donasi",
          "m_donasi-m_donasi"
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
      "teks": "{kampanye} data kampanye dan {donasi} donasi tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Kampanye",
          "m_kampanye-m_kampanye"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Kampanye",
      "icon": "database",
      "tb": "kampanye"
    },
    {
      "nama": "Jumlah Donatur",
      "icon": "person",
      "tb": "donatur"
    },
    {
      "nama": "Jumlah Donasi",
      "icon": "struk",
      "tb": "donasi"
    },
    {
      "nama": "Total Nominal",
      "icon": "koin",
      "tb": "donasi",
      "jumlah": "nominal"
    }
  ],
  "kpi2": [
    {
      "nama": "Donasi Menunggu",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Donasi Diterima",
      "icon": "process",
      "tb": "donasi",
      "saring": {
        "status": "Diterima"
      }
    }
  ],
  "bar": {
    "judul": "Donasi per Donatur",
    "tb": "donatur",
    "per": "nama",
    "jumlah": "#n_donasi_donatur",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "donasi",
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
        "Kampanye",
        "Data acuan aplikasi."
      ],
      [
        "Donasi",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_kampanye-m_kampanye":"m_kampanye/m_kampanye/1","m_donatur-m_donatur":"m_donatur/m_donatur/1","m_donasi-m_donasi":"m_donasi/m_donasi/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master kampanye","ikon":"","nama":"Kampanye","singkat":"Kampanye","url":"m_kampanye-m_kampanye"},
    {"id":5,"parent_id":3,"deskripsi":"Data master donatur","ikon":"","nama":"Donatur","singkat":"Donatur","url":"m_donatur-m_donatur"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"dompet","slot":4,"nama":"Donasi","singkat":"Donasi","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan donasi","ikon":"","nama":"Donasi","singkat":"Donasi","url":"m_donasi-m_donasi"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Donasi per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per donatur","ikon":"","nama":"Rekap Donasi per Donatur","singkat":"Donasi per Don","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
