// laboratorium.data.js - skema dan data contoh Laboratorium dan Radiologi (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  layanan: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["LAY1","Layanan 1","Aktif"],
    ["LAY2","Layanan 2","Nonaktif"]]),
  pasien: _T("kode|nama|layanan_id:ref:layanan|telepon|alamat|status:option:Aktif,Nonaktif", [
    ["PAS1","Budi Santoso",1,"0812-0000-0001","Alamat 1","Aktif"],
    ["PAS2","Siti Aminah",2,"0812-0000-0002","Alamat 2","Nonaktif"]]),
  order: _T("nomor|tgl:date|nama|pasien_id:ref:pasien|jenis:option:Darah,Radiologi|biaya:rp|status:option:Diterima,Dikerjakan,Selesai", [
    ["ORD-001/2026","2026-11-28","Order 1",1,"Darah",50000,"Diterima"],
    ["ORD-002/2026","2026-12-01","Order 2",2,"Radiologi",75000,"Dikerjakan"]])
};
