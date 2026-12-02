// flashcards.data.js - skema dan data contoh Language Learning dan Flashcards (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  deck: _T("kode|nama|bahasa|status:option:Aktif,Nonaktif", [
    ["DEC1","Inggris Dasar","Bahasa 1","Aktif"],
    ["DEC2","Jepang N5","Bahasa 2","Nonaktif"]]),
  kartu: _T("nomor|tgl:date|nama|jawaban|deck_id:ref:deck|status:option:Baru,Belajar,Hafal", [
    ["KAR-001/2026","2026-11-28","Apple","Apel",1,"Baru"],
    ["KAR-002/2026","2026-12-01","Water","Air",2,"Belajar"]])
};
