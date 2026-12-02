/* Konfigurasi Kalender dan Penjadwalan (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: kalender-penjadwalan.data.js. */
var appInfo = {
  "nama": "Kalender dan Penjadwalan",
  "organisasi": "Pribadi",
  "deskripsi": "Beberapa kalender, agenda berdurasi, dan status terjadwal sampai selesai.",
  "prefix": "kalenderpenjadwalan",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 83, Bandung",
      "Telp 022-0000-1082 | kalenderpenjadwalan@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Pribadi",
    "email": "kalenderpenjadwalan@example.com",
    "telepon": "0812-0000-1082",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_kalender": {"tb":"kalender","judul":"Kalender","sub":"Data master kalender","cols":["kode","nama","status","#n_agenda_kalender"]},
  "m_agenda": {"tb":"agenda","judul":"Agenda","sub":"Catatan agenda","cols":["nomor","tgl","nama","kalender_id","lokasi","status"],"alur":["Terjadwal","Selesai","Batal"]}
};

var appHitung = {
  "n_agenda_kalender": {"tb":"kalender","t":"Agenda","fmt":"angka","n":"agenda"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Agenda","tb":"agenda","meta":["nama","kalender_id","lokasi"],"catatan":["Dokumen ini dicetak dari aplikasi Kalender dan Penjadwalan."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Agenda per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"agenda","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Durasi","durasi"]],"chip":"status"},
  "rekap": {"judul":"Rekap Agenda per Kalender","sub":"Jumlah per kalender","tb":"agenda","per":"kalender_id","pJudul":"Kalender","kolom":[["Jumlah"],["Durasi","durasi"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Agenda",
  "tunggu": "Terjadwal",
  "tungguTeks": "belum berlangsung",
  "slides": [
    {
      "kelas": "v0",
      "art": "calendar",
      "judul": "Kalender dan Penjadwalan",
      "teks": "Beberapa kalender, agenda berdurasi, dan status terjadwal sampai selesai.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Agenda",
          "m_agenda-m_agenda"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Agenda",
      "judul": "Dari terjadwal sampai batal",
      "teks": "Catat agenda sekali, pantau di dashboard. Saat ini {tunggu} agenda berstatus terjadwal.",
      "tombol": [
        [
          "Agenda",
          "m_agenda-m_agenda"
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
      "teks": "{kalender} data kalender dan {agenda} agenda tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Kalender",
          "m_kalender-m_kalender"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Kalender",
      "icon": "database",
      "tb": "kalender"
    },
    {
      "nama": "Jumlah Agenda",
      "icon": "struk",
      "tb": "agenda"
    },
    {
      "nama": "Total Durasi",
      "icon": "koin",
      "tb": "agenda",
      "jumlah": "durasi"
    }
  ],
  "kpi2": [
    {
      "nama": "Agenda Terjadwal",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Agenda Selesai",
      "icon": "process",
      "tb": "agenda",
      "saring": {
        "status": "Selesai"
      }
    },
    {
      "nama": "Agenda Batal",
      "icon": "check",
      "tb": "agenda",
      "saring": {
        "status": "Batal"
      }
    }
  ],
  "bar": {
    "judul": "Agenda per Kalender",
    "tb": "kalender",
    "per": "nama",
    "jumlah": "#n_agenda_kalender",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "agenda",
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
        "Kalender",
        "Data acuan aplikasi."
      ],
      [
        "Agenda",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_kalender-m_kalender":"m_kalender/m_kalender/1","m_agenda-m_agenda":"m_agenda/m_agenda/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master kalender","ikon":"","nama":"Kalender","singkat":"Kalender","url":"m_kalender-m_kalender"},
    {"id":5,"parent_id":0,"deskripsi":"","ikon":"calendar","slot":4,"nama":"Kalender","singkat":"Kalender","url":""},
    {"id":6,"parent_id":5,"deskripsi":"Catatan agenda","ikon":"","nama":"Agenda","singkat":"Agenda","url":"m_agenda-m_agenda"},
    {"id":7,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":8,"parent_id":7,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Agenda per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":9,"parent_id":7,"deskripsi":"Jumlah per kalender","ikon":"","nama":"Rekap Agenda per Kalender","singkat":"Agenda per Kal","url":"lap-rekap"},
    {"id":10,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
