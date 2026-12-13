// 04 · Nesneler ve diziler: nesne, this, diziyi değiştiren metotlar, map/filter/reduce
// Slaytlar: 27-32

//! 1) Nesne: anahtar-değer çiftleri
baslik("1) Nesne");

// İlk Örnek
const urun = {
  ad: "Mouse",
  fiyat: 4500,
  marka: "Razer",
  stokta: true,
  renkler: ["beyaz", "siyah"],
  "indirim-orani": 15,
};

console.log(urun.ad); // dot notation
console.log(urun["indirim-orani"]); // özel-karakter: bracket notation

const alan = "renkler";
console.log(urun[alan]); // dinamik anahtar: bracket notation

urun.fiyat = 5500; // const olsada içi değişebilir
urun.model = "Deathadder"; // sonradan ekleme
delete urun.ad; // silme

console.log(urun);
console.log(urun.garanti); // undefined -> olmayan özellik

// İkinci Örnek
const siparis = {
  siparisNo: "TR-84920",
  tarih: "2026-12-14",
  odendiMi: true,
  musteri: {
    id: 402,
    adSoyad: "Ahmet Yılmaz",
    sehir: "İzmir",
  },
  urunler: [
    { ad: "Klavye", adet: 1, birimFiyat: 1250 },
    { ad: "Mouse", adet: 1, birimFiyat: 7000 },
  ],
  kargoUcreti: 50,
};
