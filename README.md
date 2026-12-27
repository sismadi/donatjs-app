# DonatJS App

127 template aplikasi web siap pakai (kasir, antrian, laundry, perpustakaan, klinik, sekolah, desa, dan lainnya), dibuat dengan [DonatJS Kit](https://github.com/sismadi/donatjs-kit). Tanpa server, tanpa proses build: cukup hosting statis.

**Gratis dipakai dengan [lisensi MIT](LICENSE).**

- Demo: `https://app.donat.id/<slug>`, mis. <https://app.donat.id/kasir>
- Daftar semua aplikasi dan kelompoknya: [`katalog.data.js`](katalog.data.js) atau <https://app.donat.id/>

## Jasa pemasangan (opsional)

Aplikasi gratis dan bisa dipasang sendiri. Bila ingin dibantu, tersedia jasa pemasangan dan dukungan berbayar: lihat <https://app.donat.id/#harga>.

## Struktur

```
katalog.data.js     daftar aplikasi: [slug, nama, kelompok, deskripsi]
index.html          halaman katalog
preview.html        pratinjau dan unduh aplikasi
cert/               pendaftaran jasa dan cek sertifikat
<slug>/
  index.html        kerangka halaman, memuat kit dari kit.donat.id
  config.js         identitas, menu, halaman, hitungan, laporan, dokumen cetak
  <slug>.data.js    skema tabel dan data contoh
  sw.js             PWA (satu baris)
```

## Menjalankan

```
git clone https://github.com/sismadi/donatjs-app
cd donatjs-app
python3 -m http.server 8000      # http://localhost:8000/kasir/
```

Perlu koneksi internet karena CSS dan JS dimuat dari `https://kit.donat.id/`.

Untuk memakai satu aplikasi saja, salin foldernya (4 berkas) ke hosting statis. Ganti `appInfo` di `config.js` dengan identitas Anda.

## Menambah aplikasi

1. Salin satu folder, ganti nama folder dan `<slug>.data.js`.
2. Di `index.html`, ganti judul, deskripsi, dan nama berkas data.
3. Di `config.js`, isi `appInfo`. `prefix` wajib unik.
4. Di `<slug>.data.js`, isi tabel dan naikkan `datasetVersi` setiap skema berubah.
5. Tambahkan satu baris di `katalog.data.js`.

Referensi lengkap `config.js`: [README DonatJS Kit](https://github.com/sismadi/donatjs-kit#readme).

## Fitur opsional: login dan SSO

Aplikasi di repo ini **tidak memakai login secara bawaan**: semua halaman langsung terbuka. Aktifkan per aplikasi bila diperlukan.

> **Hanya untuk demo dan prototipe.** Akun dan sesi disimpan di peramban, pembatasan hanya di antarmuka, dan token SSO tidak bertanda tangan sehingga bisa dipalsukan. Jangan dipakai untuk melindungi data sungguhan.

### Login lokal

1. Di `<slug>/index.html`, sebelum `menu.js`:

```html
<script src="https://kit.donat.id/auth.js?v=2026-12-25b" defer></script>
```

2. Di `config.js`, tambahkan di dalam `appInfo`:

```js
"login": true,
```

Pengguna membuat akun lewat halaman Daftar. Akun tersimpan di peramban masing-masing.

### SSO

Satu kali masuk untuk beberapa aplikasi. Server SSO tersedia di [`donatjs-sso`](https://github.com/sismadi/donatjs-sso); pasang salinan Anda sendiri.

**Di aplikasi**, lakukan langkah login lokal, lalu tambahkan di `config.js`:

```js
var appAkses = { "tb": "pengguna", "email": "email", "peran": "peran", "bawaan": "pengguna" };
var appSso = { "server": "https://sso.contoh.id/", "slug": "kasir", "app": "KASIR" };
```

dan di `<slug>.data.js`, setelah `var dataset` (naikkan juga `datasetVersi`):

```js
dataset.pengguna = _T("nama|email|peran:option:admin,pengguna|status:option:Aktif,Nonaktif", [
  ["Admin Utama", "admin@contoh.id", "admin", "Aktif"]
]);
```

Jangan menambahkan `appAkses.admin` tanpa `appAkses.aturan`: halaman akan error. Pengaturan hak akses per peran dijelaskan di README DonatJS Kit.

**Di server SSO:**

1. Di `config.js`, daftarkan aplikasi: `appSso.klien.kasir = {"app": "KASIR", "url": "https://kasir.contoh.id/"}`.
2. Di `sso.data.js`, tambahkan baris di tabel `aplikasi` dengan kode `KASIR` dan status `Aktif`, lalu naikkan `datasetVersi`.
3. Beri pengguna akses lewat tabel `akses` (admin tidak perlu).

Di aplikasi klien, `?auth/login/lokal` membuka login lokal tanpa dialihkan.

## Batasan

- Data disimpan di `localStorage` peramban (sekitar 5 MB per alamat situs) dan tidak disinkronkan antar perangkat. Cadangkan lewat Ekspor CSV.
- Semua aplikasi demo di `app.donat.id` berbagi kuota itu. Untuk pemakaian nyata, gunakan domain atau subdomain sendiri.
- Tidak ada backend. Data contoh bersifat fiktif, dan kepatuhan terhadap regulasi bidang tertentu (mis. kesehatan atau keuangan) tidak dimodelkan.

## Lisensi

[MIT](LICENSE). Boleh dipakai, diubah, dan disebarkan, termasuk untuk keperluan komersial, dengan tetap menyertakan pemberitahuan lisensi.
