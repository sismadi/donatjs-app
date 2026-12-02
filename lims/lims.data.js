// lims.data.js - skema dan data contoh LIMS (Laboratorium Penelitian) (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  proyek: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["PRO1","Proyek 1","Aktif"],
    ["PRO2","Proyek 2","Nonaktif"]]),
  sampel: _T("kode|nama|proyek_id:ref:proyek|telepon|alamat|status:option:Aktif,Nonaktif", [
    ["SAM1","Budi Santoso",1,"0812-0000-0001","Alamat 1","Aktif"],
    ["SAM2","Siti Aminah",2,"0812-0000-0002","Alamat 2","Nonaktif"]]),
  pengujian: _T("nomor|tgl:date|nama|sampel_id:ref:sampel|jenis:option:Kimia,Biologi|hasil:number|status:option:Diterima,Diuji,Selesai", [
    ["PEN-001/2026","2026-11-28","Pengujian 1",1,"Kimia",10,"Diterima"],
    ["PEN-002/2026","2026-12-01","Pengujian 2",2,"Biologi",20,"Diuji"]])
};
