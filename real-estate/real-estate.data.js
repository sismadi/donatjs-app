// real-estate.data.js - skema dan data contoh Real Estate dan Listing Properti (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  agen: _T("kode|nama|telepon|status:option:Aktif,Nonaktif", [
    ["AGE1","Hendra","0812-0000-0001","Aktif"],
    ["AGE2","Maya","0812-0000-0002","Nonaktif"]]),
  properti: _T("kode|nama|tipe:option:Rumah,Tanah,Ruko|harga:rp|status:option:Dijual,Terjual", [
    ["PRO1","Rumah Cluster Asri","Rumah",850000000,"Dijual"],
    ["PRO2","Tanah Kavling 120m2","Tanah",400000000,"Terjual"]]),
  inkuiri: _T("nomor|tgl:date|nama|properti_id:ref:properti|agen_id:ref:agen|status:option:Baru,Survei,Deal", [
    ["INK-001/2026","2026-11-28","Inkuiri 1",1,1,"Baru"],
    ["INK-002/2026","2026-12-01","Inkuiri 2",2,2,"Survei"]])
};
