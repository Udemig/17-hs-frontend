// 02 · Akış: koşullar, ternary, switch, diziler, döngüler
// Slaytlar: 11-15

//! 1) if / else if / else
baslik("1) if / else if / else");

const not = 35;

if (not >= 85) {
  console.log("Çok İyi");
} else if (not >= 70) {
  console.log("İyi");
} else if (not >= 50) {
  console.log("Geçti");
} else {
  console.log("Geliştirilmeli");
}

// Gerçek hayat: konser bileti
const kullanicininYasi = 27;

if (kullanicininYasi >= 18) {
  console.log("Bilet alma sayfasına ilerleyebilirsiniz");
} else {
  console.log("18 yaş altı konser alanına alınmıyor");
}

// 2) Ternary Operatörü
baslik("2) Ternary");

const stok = 0;

// v1) if else
let durum1;

if (stok > 0) {
  durum1 = "Stokta";
} else {
  durum1 = "Tükendi";
}

console.log(durum1);

// v2) ternary
let durum2 = stok > 0 ? "Stokta" : "Tükendi";
console.log(durum2);

// Basitse ternary, karmaşıklaşıyorsa if-else daha okunur

// 3) switch-case
baslik("3) switch-case");

const stock = 80;

switch (stock) {
  case 100:
    console.log("Stokta var");
    break;

  case 50:
    console.log("Stoğu arttırmanızı tavsiye ederiz");
    break;

  case 10:
    console.log("Tükenmek Üzere");
    break;

  default:
    console.log("Varsayılan çıktı");
}

// 4) Diziler: index ve length
baslik("4) Diziler");

const meyveler = ["elma", "armut", "kiraz"];

console.log(meyveler[0]);
console.log(meyveler[1]);
console.log(meyveler[2]);
console.log(meyveler[3]);
console.log(meyveler.length);
console.log(meyveler[meyveler.length - 1]);

const yapilacaklar = ["kitap oku", "spor yap", "ders çalış"];

const notlar = [90, 70, 23, 56, 78];

const yasliMi = [true, false, true, true, false];

// 5) for döngüsü
baslik("5) for");

// for (başlangıç; koşul; her tur sonu değişimi)
for (let i = 1; i <= 10; i++) {
  console.log(i + ". tur");
}

// for ile dizi gezmek
const kullanicilar = ["Ali", "Ayşe", "Fatma", "Murat", "Sadık"];

// klasik for kullanımı
for (let i = 0; i < kullanicilar.length; i++) {
  console.log(kullanicilar[i] + " kişisine mail gönderildi");
}

// for of kullanımı
for (const kullanici of kullanicilar) {
  console.log(kullanici + " kişisine mail gönderildi");
}

// 6) while
baslik("6) while");

// kaç tur döneceğini bilmediğimzide:
let bakiye = 120;
let ay = 0;

while (bakiye > 0) {
  bakiye -= 30; // her ay 30 TL harca
  console.log(ay + ".ay haracandı, kalan:" + bakiye);
  ay++; // her  döngü sonunda ay sayısını arttır
}

// 7) confirm alert prompt
baslik("7) confirm alert prompt ");

// alert("Hesabın askıya alındı");

// const kullaniciYaniti = confirm("Sİlmek istediğinizden emin misiniz?");
// console.log(kullaniciYaniti);

// const kullaniciGirdisi = prompt("Yaşınız kaç?");
// console.log(kullaniciGirdisi);

// 8) do....while: en az bir kez çalışır
baslik("9) do.....while");

let sayi = 0;
do {
  console.log("döngü çalıştı");
  sayi++;
} while (sayi < 5);
