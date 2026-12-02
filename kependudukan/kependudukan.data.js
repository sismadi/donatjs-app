// kependudukan.data.js - skema dan data contoh Kependudukan (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  wilayah: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["WIL1","Wilayah 1","Aktif"],
    ["WIL2","Wilayah 2","Nonaktif"]]),
  penduduk: _T("kode|nama|wilayah_id:ref:wilayah|telepon|alamat|status:option:Aktif,Nonaktif", [
    ["PEN1","Budi Santoso",1,"0812-0000-0001","Alamat 1","Aktif"],
    ["PEN2","Siti Aminah",2,"0812-0000-0002","Alamat 2","Nonaktif"]]),
  peristiwa: _T("nomor|tgl:date|nama|penduduk_id:ref:penduduk|jenis:option:Lahir,Pindah,Meninggal|jumlah:number|status:option:Diajukan,Diverifikasi", [
    ["PER-001/2026","2026-11-28","Peristiwa 1",1,"Lahir",1,"Diajukan"],
    ["PER-002/2026","2026-12-01","Peristiwa 2",2,"Pindah",2,"Diverifikasi"]])
};
