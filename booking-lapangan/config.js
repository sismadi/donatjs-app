/* Konfigurasi Booking Lapangan Olahraga (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: booking-lapangan.data.js. */
var appInfo = {
  "nama": "Booking Lapangan Olahraga",
  "organisasi": "Gelanggang Contoh",
  "deskripsi": "Pesan lapangan per jam, check-in, hitung biaya, dan rekap pemakaian.",
  "prefix": "bookinglapangan",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 57, Bandung",
      "Telp 022-0000-1056 | bookinglapangan@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Gelanggang Contoh",
    "email": "bookinglapangan@example.com",
    "telepon": "0812-0000-1056",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_lapangan": {"tb":"lapangan","judul":"Lapangan","sub":"Data master lapangan","cols":["kode","nama","kapasitas","tarif","status","#n_booking_lapangan"]},
  "m_pemesan": {"tb":"pemesan","judul":"Pemesan","sub":"Data master pemesan","cols":["kode","nama","telepon","status","#n_booking_pemesan"]},
  "m_booking": {"tb":"booking","judul":"Booking","sub":"Catatan booking","cols":["nomor","tgl","pemesan_id","lapangan_id","#biaya","status"],"alur":["Dipesan","Checkin","Selesai","Batal"]}
};

var appHitung = {
  "biaya": {"tb":"booking","t":"Biaya","kali":["jam","tarif"]},
  "n_booking_lapangan": {"tb":"lapangan","t":"Booking","fmt":"angka","n":"booking"},
  "n_booking_pemesan": {"tb":"pemesan","t":"Booking","fmt":"angka","n":"booking"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Booking","tb":"booking","meta":["nama","pemesan_id","lapangan_id"],"catatan":["Dokumen ini dicetak dari aplikasi Booking Lapangan Olahraga."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Booking per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"booking","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Total","#biaya"]],"chip":"status"},
  "rekap": {"judul":"Rekap Booking per Pemesan","sub":"Jumlah per pemesan","tb":"booking","per":"pemesan_id","pJudul":"Pemesan","kolom":[["Jumlah"],["Total","#biaya"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Booking",
  "tunggu": "Dipesan",
  "tungguTeks": "belum check-in",
  "slides": [
    {
      "kelas": "v0",
      "art": "calendar",
      "judul": "Booking Lapangan Olahraga",
      "teks": "Pesan lapangan per jam, check-in, hitung biaya, dan rekap pemakaian.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Booking",
          "m_booking-m_booking"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Booking",
      "judul": "Dari dipesan sampai batal",
      "teks": "Catat booking sekali, pantau di dashboard. Saat ini {tunggu} booking berstatus dipesan.",
      "tombol": [
        [
          "Booking",
          "m_booking-m_booking"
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
      "teks": "{lapangan} data lapangan dan {booking} booking tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Lapangan",
          "m_lapangan-m_lapangan"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Lapangan",
      "icon": "database",
      "tb": "lapangan"
    },
    {
      "nama": "Jumlah Pemesan",
      "icon": "person",
      "tb": "pemesan"
    },
    {
      "nama": "Jumlah Booking",
      "icon": "struk",
      "tb": "booking"
    },
    {
      "nama": "Total Booking",
      "icon": "koin",
      "tb": "booking",
      "jumlah": "#biaya"
    }
  ],
  "kpi2": [
    {
      "nama": "Booking Dipesan",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Booking Checkin",
      "icon": "process",
      "tb": "booking",
      "saring": {
        "status": "Checkin"
      }
    },
    {
      "nama": "Booking Selesai",
      "icon": "check",
      "tb": "booking",
      "saring": {
        "status": "Selesai"
      }
    },
    {
      "nama": "Booking Batal",
      "icon": "check",
      "tb": "booking",
      "saring": {
        "status": "Batal"
      }
    }
  ],
  "bar": {
    "judul": "Booking per Lapangan",
    "tb": "lapangan",
    "per": "nama",
    "jumlah": "#n_booking_lapangan",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "booking",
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
        "Lapangan",
        "Data acuan aplikasi."
      ],
      [
        "Booking",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_lapangan-m_lapangan":"m_lapangan/m_lapangan/1","m_pemesan-m_pemesan":"m_pemesan/m_pemesan/1","m_booking-m_booking":"m_booking/m_booking/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master lapangan","ikon":"","nama":"Lapangan","singkat":"Lapangan","url":"m_lapangan-m_lapangan"},
    {"id":5,"parent_id":3,"deskripsi":"Data master pemesan","ikon":"","nama":"Pemesan","singkat":"Pemesan","url":"m_pemesan-m_pemesan"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"calendar","slot":4,"nama":"Booking","singkat":"Booking","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan booking","ikon":"","nama":"Booking","singkat":"Booking","url":"m_booking-m_booking"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Booking per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per pemesan","ikon":"","nama":"Rekap Booking per Pemesan","singkat":"Booking per Pe","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
