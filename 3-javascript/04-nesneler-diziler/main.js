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

// Nesnelerde Fonksiyonlar ve This
baslik("2) this");

const ogrenci = {
  ad: "Zeynep",
  notlar: [80, 95, 70],

  // normal fonksiyon: this = bu nesne
  ortalama() {
    let toplam = 0;

    for (not of this.notlar) toplam += not;

    return toplam / this.notlar.length;
  },

  // arrow fonksiyon kendi this'i yoktur
  deneme: () => {
    return this.ad;
  },
};

console.log(ogrenci.ortalama());
console.log(ogrenci.deneme());

// 3) for....in: nesnenin anahtarlarında gez
baslik("3) for....in");

for (const anahtar in urun) {
  console.log(anahtar + " -> " + urun[anahtar]);
}

// 4) dizi methodları
baslik("4) Dizi Methodları (Diziyi Değiştirenler)");

const kuyruk = ["Ali", "Ece"];
kuyruk.push("Can"); // sona ekle
kuyruk.unshift("Deniz"); // başına ekle
console.log(kuyruk);

const sonGiden = kuyruk.pop(); // sondan çıkar, çıkanı döndür
const ilkGiden = kuyruk.shift(); // baştan çıkar, çıkanı döndür
console.log(sonGiden, ilkGiden, kuyruk);

const harfler = ["a", "b", "c", "d", "e"];
console.log(harfler);
harfler.splice(1, 2); // index'den 2 eleman sil
console.log(harfler);
harfler.splice(1, 0, "X", "Y"); // index 1'e iki eleman ekle, hiç silme
console.log(harfler);

// 4.1) join, concat, reverse
baslik("4.1) join, concat, reverse");

const meyveler = ["elma", "armut", "elma", "kiraz"];

// join: diziyi metne çevirir
console.log(meyveler.join(",")); // elma,armut,elma,kiraz

// concat: iki diziyi birleştirir
console.log([1, 2].concat([3, 4])); // [1,2,3,4]

// reverse: diziyi terine çevirir
const sirali = [1, 2, 3, 4];
sirali.reverse();
console.log(sirali);

// 4.2) Diziyi Değiştirmeyen Methodlar
baslik("4.2) slice, includes, indexOf, lastIndexOf");

const sayilar = [10, 20, 30, 40, 50, 40];
console.log(sayilar);

// slice: dizideki belirli aralığı al
console.log(sayilar.slice(1, 3)); // [20,30] -> bitiş dahil değil

// includes: dizi bu elemanı içeriyor mu: evet/hayır
console.log(sayilar.includes(30)); // true

// indexOf: dizideki elemanın sırasını verir
console.log(sayilar.indexOf(40)); // 3 -> index
console.log(sayilar.indexOf(99)); // -1 -> yok

// lastIndexOf: dizideki elemanın sırasını verir (birden fazla varsa sonunucunun sırasını verir)
console.log(sayilar.lastIndexOf(40)); // 5

//! 4.3) Callback alan metotlar (iterasyon): forEach, map, filter, find...
baslik("4.3) forEach, map, filter, find");

const sepet = [
  { ad: "Kalem", fiyat: 25, adet: 4 },
  { ad: "Defter", fiyat: 60, adet: 2 },
  { ad: "Çanta", fiyat: 850, adet: 1 },
  { ad: "Silgi", fiyat: 10, adet: 3 },
];

// forEach: her eleman için iş yap, bir şey döndürmez
sepet.forEach((urun) => console.log(urun.adet + " x " + urun.ad));

// map: her elemanı dönüştür -> aynı uzunlukta YENİ dizi döndürür
const adlar = sepet.map((urun) => urun.ad);
console.log(adlar);

const yeniFiyatlar = sepet.map((urun) => urun.fiyat * 2);
console.log(yeniFiyatlar);

// filter: şarta uyanlardan -> YENİ dizi
const pahalilar = sepet.filter((urun) => urun.fiyat > 50);
console.log(pahalilar);

const isimler = sepet.filter((urun) => urun.ad.includes("a"));
console.log(isimler);

// find: şarta uyan İLK eleman (yoksa undefined)
console.log(sepet.find((urun) => urun.ad == "Kalem"));

// findIndex:  şarta uyan İLK elemanın index'i (yoksa -1)
console.log(sepet.findIndex((urun) => urun.ad === "Defter"));

//! 4.4) some, every, reduce, sort...
baslik("4.4) some, every, reduce, sort");

// some: elemanlardan en az biri koşula uyuyor mu: true/false
console.log(sepet.some((urun) => urun.fiyat > 500)); // true

// every: elemanalrdan tamamı koşula uyuyor mu: true/false
console.log(sepet.every((urun) => urun.fiyat > 15)); // false

// reduce: diziyi TEK değere indir (toplam, sayı, nesne..)
const toplamTutar = sepet.reduce((toplam, urun) => toplam + urun.fiyat * urun.adet, 0);
console.log("Sepet Toplamı: ", toplamTutar);

// sort: diziyi sıralar
const fiyatlar = [100, 25, 3, 1000];
console.log(fiyatlar.sort((a, b) => a - b));
console.log(fiyatlar.sort((a, b) => b - a));

// Zincirleme: ucuz ürünlerin toplam tutarı
const ucuzToplam = sepet
  .filter((u) => u.fiyat < 100)
  .map((u) => u.fiyat * u.adet)
  .reduce((t, u) => t + u, 0);

console.log("100 TL altı ürünlerin toplamı:", ucuzToplam);
