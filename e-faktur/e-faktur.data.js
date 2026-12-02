// e-faktur.data.js - skema dan data contoh e-Faktur dan Pelaporan Pajak (Pencatat) (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  pelanggan: _T("kode|nama|telepon|status:option:Aktif,Nonaktif", [
    ["PEL1","Budi Santoso","0812-0000-0001","Aktif"],
    ["PEL2","Siti Aminah","0812-0000-0002","Nonaktif"]]),
  barang: _T("kode|nama|satuan|harga:rp|status:option:Aktif,Nonaktif", [
    ["BAR1","Barang 1","Satuan 1",25000,"Aktif"],
    ["BAR2","Barang 2","Satuan 2",40000,"Nonaktif"]]),
  faktur: _T("nomor|tgl:date|nama|pelanggan_id:ref:pelanggan|status:option:Draft,Terbit,Dilaporkan", [
    ["FAK-001/2026","2026-11-28","Faktur 1",1,"Draft"],
    ["FAK-002/2026","2026-12-01","Faktur 2",2,"Terbit"]]),
  faktur_item: _T("faktur_id:ref:faktur|barang_id:ref:barang|jumlah:number|harga:rp", [
    [1,1,1,25000],
    [2,2,2,40000]], "Rincian faktur")
};
