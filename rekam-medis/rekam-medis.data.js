// rekam-medis.data.js - skema dan data contoh Rekam Medis Elektronik (Pencatat) (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  poli: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["POL1","Poli 1","Aktif"],
    ["POL2","Poli 2","Nonaktif"]]),
  pasien: _T("kode|nama|poli_id:ref:poli|telepon|alamat|status:option:Aktif,Nonaktif", [
    ["PAS1","Budi Santoso",1,"0812-0000-0001","Alamat 1","Aktif"],
    ["PAS2","Siti Aminah",2,"0812-0000-0002","Alamat 2","Nonaktif"]]),
  kunjungan: _T("nomor|tgl:date|nama|pasien_id:ref:pasien|jenis:option:Baru,Kontrol|biaya:rp|status:option:Dicatat,Dibayar", [
    ["KUN-001/2026","2026-11-28","Kunjungan 1",1,"Baru",50000,"Dicatat"],
    ["KUN-002/2026","2026-12-01","Kunjungan 2",2,"Kontrol",75000,"Dibayar"]]),
  tindakan: _T("kunjungan_id:ref:kunjungan|nama|jumlah:number|harga:rp", [
    [1,"Pemeriksaan umum",1,25000],
    [2,"Suntik",2,40000]], "Tindakan")
};
