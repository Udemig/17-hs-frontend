// 05 · String ve Number: metin metotları, sayı dönüşümü, Math
// Slaytlar: 34-36

//! 1) String tanımlama ve template literal
baslik("1) String");

// Çift Tırnak
const ad = "Furkan";

// Tek Tırnak
const tek = "tek tırnak";

// Backtick (`) ile değişken ve ifade gömebiliriz: ${}
const mesaj = `Merhaba ${ad}`;
console.log(mesaj);
console.log(typeof mesaj);

// Metin uzunluğu
console.log(ad.length);

// Metin indexi
console.log(ad[4]);

//! 2) Temel string metotları
baslik("2) String metotları");

const eposta = "Ayse.Yilmaz@Ornek.com";

// .trim: baş ve sonundaki boşluk gider
console.log(eposta.trim());

// .toLowerCase: küçük harfe çevirir
console.log(eposta.toLowerCase());

// .toUpperCase: büyük harfe çevirir
console.log(eposta.toUpperCase());

// .toLocaleUpperCase():
console.log("istanbul".toUpperCase()); // ISTANBUL
console.log("istanbul".toLocaleUpperCase("tr"));

const cumle = "Javascript öğrenmek istiyorum";

// .includes(): bu kelimeyi içeriyor mu
console.log(cumle.includes("öğren")); // true

// .startsWith(): bu kelimeyle başlıyor mu
console.log(cumle.startsWith("Java")); // true

// .endsWith(): bu kelimeyle bitiyor mu
console.log(cumle.endsWith("!")); // false

// .indexOf(): bu kelimenin index'i nedir
console.log(cumle.indexOf("öğren"));

// .lastIndexOf(): bu metinin son index'i nedir
console.log(cumle.lastIndexOf("a"));

// .slice(): belirli aralıktaki metni getir
console.log(cumle.slice(0, 10));

// .replace(): ilk bulduğu eşleşmeyi değiştirir
console.log(cumle.replace("öğrenmek", "anlamak"));

// .replaceAll(): bütün eşeleşmeleri değiştirir
console.log(cumle.replaceAll(" ", " + "));

// .split(): metni diziye böler
console.log("elma,armut,kiraz".split(","));
