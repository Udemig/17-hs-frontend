// 01 · Temeller: değişkenler, veri tipleri, tip dönüşümü, operatörler
// Slaytlar: 4-10

//! 1) Değişkenler: let, const, var
baslik("1) Değişkenler");

const kullaniciAdi = "Ayşe"; // değeri sabit
let sepettekiUrun = 2; //değeri değişecek

sepettekiUrun = 3; // sorun yok
// kullaniciAdi = "Ali"; --- HATA

// var eski yöntem: yeni kodda kullanmıyoruz, sadece tanıyalım
var eskiYontem = "eski kodlarda görürsünüz";
eskiYontem = "yeni değer atadım";
console.log(eskiYontem);

//! 2) Veri Tipleri
baslik("2) Veri Tipleri");

const metin = "Merhaba"; // string
const sayi = 99.9; // number
const girisYaptiMi = false; // boolean
let adres; // undefined: tanımlandı, değer verilmedi
const secilenUrun = null; // null: bilinçli olarak boş
const cokBuyuk = 903945034578349875n; // bigint
const kimlik = Symbol("id"); // symbol

console.log(typeof metin); // "string"
console.log(typeof sayi); // "number"
console.log(typeof girisYaptiMi); // "boolean"
console.log(typeof adres); // undefined
console.log(typeof secilenUrun); // "object" ← dilin eski bir hatası
console.log(typeof cokBuyuk); // "bigint"
console.log(typeof kimlik); // "symbol"

//! 3) Tip Dönüşümü
baslik("3) Tip Dönüşümü");

console.log(Number("25")); // 25
console.log(Number("ayşe")); // NaN
console.log(String(100)); // "100"
console.log(Boolean(0)); // false
console.log(Boolean(1)); // true
console.log(Boolean(undefined)); // false
console.log(Boolean("ali")); // true

//! 4) Aritmetik ve atama operatörleri
baslik("4) Operatörler");

console.log(10 + 3);
console.log(10 - 3);
console.log(10 * 3);
console.log(10 / 4);
console.log(10 % 3);
console.log(2 ** 10);
console.log((2 + 3) * 4);
console.log("10" + "10");

let puan = 50; // atama
puan += 10; // puan = puan + 10
puan -= 5; // puan = puan - 5
puan++; // 1 arttırır
puan--; // 1 azaltır

console.log("Puan:", puan);

//! 5) Karşılaştırma Operatörleri
baslik("5) Karşılaştırma Operatörleri");

console.log(5 == "5"); // true  → tipi çevirip karşılaştırır
console.log(5 === "5"); // false → tip de aynı olmalı

console.log(0 == false); // true
console.log(0 === false); // false

console.log(null == undefined); // true
console.log(null === undefined); // false

console.log(50 > 40); // true
console.log(50 >= 40); // true
console.log(10 < 20); // true
console.log(10 <= 20); // true
console.log(1 !== 2); // true

//! 6) Mantıksal Operatörler
baslik("6) Mantıksal Operatörler");

const yas = 20;
const biletiVar = true;

// && bütübn koşulların true olmasını bekler
console.log(yas >= 18 && biletiVar);

// || en az bir koşulun true olmasını bekler
console.log(yas >= 65 || biletiVar);

// ! tersini alır
console.log(!biletiVar);
