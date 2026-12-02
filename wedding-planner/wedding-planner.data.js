// wedding-planner.data.js - skema dan data contoh Wedding dan Event Planner (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  vendor: _T("kode|nama|jenis:option:Katering,Dekorasi,Musik|telepon|status:option:Aktif,Nonaktif", [
    ["VEN1","Katering Lestari","Katering","0812-0000-0001","Aktif"],
    ["VEN2","Dekor Cantika","Dekorasi","0812-0000-0002","Nonaktif"]]),
  acara: _T("nomor|tgl:date|nama|klien|lokasi|status:option:Perencanaan,Persiapan,Selesai", [
    ["ACA-001/2026","2026-11-28","Pernikahan Andi dan Sari","Klien 1","Lokasi 1","Perencanaan"],
    ["ACA-002/2026","2026-12-01","Lamaran Rudi","Klien 2","Lokasi 2","Persiapan"]]),
  rencana: _T("acara_id:ref:acara|vendor_id:ref:vendor|jumlah:number|harga:rp", [
    [1,1,1,25000],
    [2,2,2,40000]], "Rencana vendor")
};
