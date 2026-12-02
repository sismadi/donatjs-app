/* Konfigurasi aplikasi Perpustakaan (data saja; tanpa kode). Semua modul bersama di ../kit/ membaca berkas ini:
   appInfo = identitas, awalan localStorage, warna status, kop cetak, profil bawaan (script.js, beranda.js, cetak/).
   appModul = halaman daftar (crud.js): tb, judul, sub, cols ("#nama" = appHitung), alur (tombol Lanjut), anak (tab rincian).
   appHitung = kolom hitung (hitung.js): kali | kurang | jumlah | n.
   appCetak = dokumen cetak (cetak/cetak.js). appLaporan = laporan (laporan.js). appBeranda = landing dan dashboard (beranda.js, notif.js).
   menuData = menu dan rute (menu.js). Skema tabel ada di perpustakaan.data.js. */
var appInfo = {
  "nama": "Perpustakaan",
  "organisasi": "Perpustakaan Contoh",
  "deskripsi": "Aplikasi perpustakaan sederhana: koleksi buku, anggota, peminjaman beralur status, laporan, dan dashboard dari satu dataset.",
  "prefix": "perpus",
  "warna": {"Dipinjam":"#e0a100","Dikembalikan":"#2e9e5b"},
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": ["Jl. Contoh No. 2, Bandung", "Telp 022-0000-0001 | perpustakaan@example.com"]
  },
  "profil": {
    "nama": "Nama Pustakawan",
    "jabatan": "Pustakawan",
    "peran": "Administrator",
    "unit": "Perpustakaan Contoh",
    "email": "perpustakaan@example.com",
    "telepon": "0812-0000-0001",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_kategori": {"tb":"kategori","judul":"Kategori","sub":"Kelompok koleksi buku"},
  "m_buku": {"tb":"buku","judul":"Buku","sub":"Koleksi buku dan stok eksemplar","cols":["kode","nama","pengarang","kategori_id","tahun","stok","status"]},
  "m_anggota": {"tb":"anggota","judul":"Anggota","sub":"Anggota perpustakaan"},
  "m_peminjaman": {"tb":"peminjaman","judul":"Peminjaman","sub":"Sirkulasi buku; daftar buku ada di tab","cols":["nomor","tgl","anggota_id","jatuh_tempo","#buku","denda","status"],"alur":["Dipinjam","Dikembalikan"],"anak":[{"tb":"peminjaman_item","cols":["buku_id","jumlah"]}]}
};

var appHitung = {
  "buku": {"tb":"peminjaman","t":"Buku","fmt":"angka","jumlah":{"tb":"peminjaman_item","kol":"jumlah"}}
};

var appCetak = {
  "bukti": {"judul":"Bukti Peminjaman","tb":"peminjaman","nomor":"nomor","tanggal":"tgl","meta":["anggota_id","jatuh_tempo"],"anak":{"tb":"peminjaman_item","cols":["buku_id","jumlah"]},"ringkas":["#buku","denda"],"ttd":[["Peminjam"],["Petugas Perpustakaan"]],"catatan":["Kembalikan buku paling lambat pada tanggal jatuh tempo.","Keterlambatan dan kerusakan buku dikenakan denda."]}
};

var appLaporan = {
  "rekap": {"judul":"Rekap Buku","sub":"Judul dan stok eksemplar per kategori","tb":"buku","per":"kategori_id","kolom":[["Judul"],["Stok","stok"]]},
  "bulanan": {"judul":"Peminjaman per Bulan","sub":"Peminjaman, buku, dan denda per bulan; chip memilih status","tb":"peminjaman","per":"tgl","pJudul":"Bulan","kolom":[["Peminjaman"],["Buku","#buku"],["Denda","denda"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Peminjaman",
  "tunggu": "Dipinjam",
  "tungguTeks": "belum kembali",
  "slides": [
    {"kelas":"v0","art":"buku","judul":"Perpustakaan","teks":"Kelola koleksi buku, anggota, dan peminjaman dari satu aplikasi.","tombol":[["Buka Dashboard","dashboard"],["Daftar Buku","m_buku-m_buku"]]},
    {"kelas":"v1","art":"calendar","pill":"Peminjaman","judul":"Dari dipinjam sampai kembali","teks":"Catat peminjaman dan pengembalian buku. Saat ini {tunggu} peminjaman belum kembali.","tombol":[["Peminjaman","m_peminjaman-m_peminjaman"],["Peminjaman per Bulan","lap-bulanan"]]},
    {"kelas":"v2","art":"laporan","pill":"Laporan","judul":"Laporan siap cetak","teks":"{buku} judul buku dalam {kategori} kategori, dengan {anggota} anggota terdaftar.","tombol":[["Rekap Buku","lap-rekap"],["Anggota","m_anggota-m_anggota"]]}
  ],
  "kpi": [
    {"nama":"Jumlah Judul","icon":"buku","tb":"buku"},
    {"nama":"Jumlah Anggota","icon":"person","tb":"anggota"},
    {"nama":"Jumlah Kategori","icon":"check","tb":"kategori"},
    {"nama":"Jumlah Peminjaman","icon":"calendar","tb":"peminjaman"}
  ],
  "kpi2": [
    {"nama":"Belum Kembali","icon":"bel","tunggu":1},
    {"nama":"Sudah Kembali","icon":"check","tb":"peminjaman","saring":{"status":"Dikembalikan"}},
    {"nama":"Buku Sedang Dipinjam","icon":"download","tb":"peminjaman","jumlah":"#buku","saring":{"status":"Dipinjam"}},
    {"nama":"Total Denda","icon":"koin","tb":"peminjaman","jumlah":"denda"}
  ],
  "bar": {"judul":"Stok Buku per Kategori (eksemplar)","tb":"buku","per":"kategori_id","jumlah":"stok","bagi":1,"satuan":"eksemplar"},
  "terbaru": {"tb":"peminjaman","tgl":"tgl","kolom":["tgl","nomor","anggota_id","#buku"]},
  "alur": {"judul":"Satu alur dari koleksi ke laporan","teks":"Setiap peminjaman dicatat sekali, lalu dipakai oleh bukti pinjam, laporan, dan dashboard.","langkah":[["Kategori dan Buku","Koleksi buku dan stok eksemplar."],["Anggota","Data anggota yang boleh meminjam."],["Peminjaman","Dipinjam lalu dikembalikan; buku ada di tab."],["Laporan","Rekap koleksi dan peminjaman per bulan."]]}
};

var menuData = {
  "rute": { "beranda": "beranda/beranda/1", "dashboard": "beranda/dashboard/1", "profil": "beranda/profil/1", "m_kategori-m_kategori": "m_kategori/m_kategori/1", "m_buku-m_buku": "m_buku/m_buku/1", "m_anggota-m_anggota": "m_anggota/m_anggota/1", "m_peminjaman-m_peminjaman": "m_peminjaman/m_peminjaman/1", "lap-rekap": "lap/rekap/1", "lap-bulanan": "lap/bulanan/semua" },
  "nav": [
    {"id":1,"parent_id":0,"slot":1,"nama":"Beranda","singkat":"Beranda","deskripsi":"","url":"beranda","ikon":"house"},
    {"id":2,"parent_id":0,"slot":3,"nama":"Dashboard","singkat":"Dashboard","deskripsi":"Ringkasan data","url":"dashboard","ikon":"menu"},
    {"id":3,"parent_id":0,"slot":2,"nama":"Data Master","singkat":"Master","deskripsi":"","url":"","ikon":"database"},
    {"id":4,"parent_id":3,"nama":"Kategori","singkat":"Kategori","deskripsi":"Kelompok koleksi","url":"m_kategori-m_kategori","ikon":""},
    {"id":5,"parent_id":3,"nama":"Buku","singkat":"Buku","deskripsi":"Koleksi dan stok","url":"m_buku-m_buku","ikon":""},
    {"id":6,"parent_id":3,"nama":"Anggota","singkat":"Anggota","deskripsi":"Anggota perpustakaan","url":"m_anggota-m_anggota","ikon":""},
    {"id":7,"parent_id":0,"slot":4,"nama":"Sirkulasi","singkat":"Sirkulasi","deskripsi":"","url":"","ikon":"calendar"},
    {"id":8,"parent_id":7,"nama":"Peminjaman","singkat":"Peminjaman","deskripsi":"Pinjam, kembali, dan bukti pinjam","url":"m_peminjaman-m_peminjaman","ikon":""},
    {"id":9,"parent_id":0,"slot":4,"nama":"Laporan","singkat":"Laporan","deskripsi":"","url":"","ikon":"chart"},
    {"id":10,"parent_id":9,"nama":"Rekap Buku","singkat":"Rekap Buku","deskripsi":"Judul dan stok per kategori","url":"lap-rekap","ikon":""},
    {"id":11,"parent_id":9,"nama":"Peminjaman per Bulan","singkat":"Per Bulan","deskripsi":"Peminjaman per bulan, chip status","url":"lap-bulanan","ikon":""},
    {"id":12,"parent_id":0,"slot":5,"nama":"Profil","singkat":"Profil","deskripsi":"Akun dan hak akses","url":"profil","ikon":"person"}
  ]
};
