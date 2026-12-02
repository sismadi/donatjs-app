/* Konfigurasi Wisata, Tour dan Travel Booking (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: tour-travel.data.js. */
var appInfo = {
  "nama": "Wisata, Tour dan Travel Booking",
  "organisasi": "Travel Contoh",
  "deskripsi": "Paket wisata, peserta, booking per orang, pembayaran, dan keberangkatan.",
  "prefix": "tourtravel",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 43, Bandung",
      "Telp 022-0000-1132 | tourtravel@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Travel Contoh",
    "email": "tourtravel@example.com",
    "telepon": "0812-0000-1132",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_paket": {"tb":"paket","judul":"Paket","sub":"Data master paket","cols":["kode","nama","kapasitas","tarif","status","#n_booking_paket"]},
  "m_peserta": {"tb":"peserta","judul":"Peserta","sub":"Data master peserta","cols":["kode","nama","telepon","status","#n_booking_peserta"]},
  "m_booking": {"tb":"booking","judul":"Booking","sub":"Catatan booking","cols":["nomor","tgl","peserta_id","paket_id","#biaya","status"],"alur":["Dipesan","Dibayar","Berangkat","Batal"]}
};

var appHitung = {
  "biaya": {"tb":"booking","t":"Biaya","kali":["orang","tarif"]},
  "n_booking_paket": {"tb":"paket","t":"Booking","fmt":"angka","n":"booking"},
  "n_booking_peserta": {"tb":"peserta","t":"Booking","fmt":"angka","n":"booking"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Booking","tb":"booking","meta":["nama","peserta_id","paket_id"],"catatan":["Dokumen ini dicetak dari aplikasi Wisata, Tour dan Travel Booking."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Booking per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"booking","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Total","#biaya"]],"chip":"status"},
  "rekap": {"judul":"Rekap Booking per Peserta","sub":"Jumlah per peserta","tb":"booking","per":"peserta_id","pJudul":"Peserta","kolom":[["Jumlah"],["Total","#biaya"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Booking",
  "tunggu": "Dipesan",
  "tungguTeks": "belum check-in",
  "slides": [
    {
      "kelas": "v0",
      "art": "geo",
      "judul": "Wisata, Tour dan Travel Booking",
      "teks": "Paket wisata, peserta, booking per orang, pembayaran, dan keberangkatan.",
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
      "teks": "{paket} data paket dan {booking} booking tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Paket",
          "m_paket-m_paket"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Paket",
      "icon": "database",
      "tb": "paket"
    },
    {
      "nama": "Jumlah Peserta",
      "icon": "person",
      "tb": "peserta"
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
      "nama": "Booking Dibayar",
      "icon": "process",
      "tb": "booking",
      "saring": {
        "status": "Dibayar"
      }
    },
    {
      "nama": "Booking Berangkat",
      "icon": "check",
      "tb": "booking",
      "saring": {
        "status": "Berangkat"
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
    "judul": "Booking per Paket",
    "tb": "paket",
    "per": "nama",
    "jumlah": "#n_booking_paket",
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
        "Paket",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_paket-m_paket":"m_paket/m_paket/1","m_peserta-m_peserta":"m_peserta/m_peserta/1","m_booking-m_booking":"m_booking/m_booking/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master paket","ikon":"","nama":"Paket","singkat":"Paket","url":"m_paket-m_paket"},
    {"id":5,"parent_id":3,"deskripsi":"Data master peserta","ikon":"","nama":"Peserta","singkat":"Peserta","url":"m_peserta-m_peserta"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"geo","slot":4,"nama":"Booking","singkat":"Booking","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan booking","ikon":"","nama":"Booking","singkat":"Booking","url":"m_booking-m_booking"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Booking per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per peserta","ikon":"","nama":"Rekap Booking per Peserta","singkat":"Booking per Pe","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
