// pmb.data.js - skema dan data contoh Penerimaan Mahasiswa Baru (PMB) (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  prodi: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["PRO1","Prodi 1","Aktif"],
    ["PRO2","Prodi 2","Nonaktif"]]),
  pendaftar: _T("kode|nama|prodi_id:ref:prodi|telepon|alamat|status:option:Aktif,Nonaktif", [
    ["PEN1","Budi Santoso",1,"0812-0000-0001","Alamat 1","Aktif"],
    ["PEN2","Siti Aminah",2,"0812-0000-0002","Alamat 2","Nonaktif"]]),
  pendaftaran: _T("nomor|tgl:date|nama|pendaftar_id:ref:pendaftar|jenis:option:Reguler,Beasiswa|biaya:rp|status:option:Diajukan,Verifikasi,Diterima", [
    ["PEN-001/2026","2026-11-28","Pendaftaran 1",1,"Reguler",50000,"Diajukan"],
    ["PEN-002/2026","2026-12-01","Pendaftaran 2",2,"Beasiswa",75000,"Verifikasi"]]),
  tes: _T("nomor|tgl:date|nama|pendaftar_id:ref:pendaftar|skor:number|status:option:Terjadwal,Selesai", [
    ["TES-001/2026","2026-11-28","Tes seleksi 1",1,10,"Terjadwal"],
    ["TES-002/2026","2026-12-01","Tes seleksi 2",2,20,"Selesai"]])
};
