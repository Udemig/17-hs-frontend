// 03 · Fonksiyonlar: parametre, return, yazım biçimleri, scope, hata mesajları
// Slaytlar: 22-26

// 1) Tanımlama ve Çağırma
baslik("1) Fonksiyon");

// Tanımlama (declaration)
function selamla() {
  console.log("Merhaba");
}

// Çağırma (call): istediğimiz kadar
selamla();
selamla();
selamla();

// 2) Parametre ve argüman
baslik("2) Parametre ve argüman");

// ad → parametre (fonksiyonun girdisi)
function selamVer(ad, saat = 10) {
  console.log((saat < 12 ? "Günaydın" : "İyi Günler") + ", " + ad);
}

// "Ali" → argüman
selamVer();
selamVer("Ali");
selamVer("Veli", 18);

//! 3) return: değer döndürür ve fonksiyonu bitirir
baslik("3) return");

function kdvEkle(fiyat) {
  return fiyat * 1.2;
}

const sonuc = kdvEkle(100);
console.log(sonuc); // 120
console.log(kdvEkle(50) + kdvEkle(25)); // 90

// return çalıştığı an fonksiyon biter
function paraCek(bakiye, miktar) {
  if (miktar <= 0) return "Geçersiz miktar";
  if (miktar > bakiye) return "Yetersiz bakiye";
  return bakiye - miktar;
}

console.log(paraCek(500, -20));
console.log(paraCek(500, 600));
console.log(paraCek(500, 100));

// return'un fonksiyonu durduran kullanım örneği
function haraketEt(can) {
  if (can <= 0) return;

  console.log("karakter hareket ediyor...");
}

haraketEt(100);
haraketEt(0);

//! 4) Fonksiyon yazım biçimleri
baslik("4) Yazım biçimleri");

// A) Declaration: hoisting sayesinde tanımdan önce de çağrılabilir
console.log(kareAl(4));
function kareAl(x) {
  return x * x;
}

// B) Expression: bir değişkene atanan isimsiz (anonymous) fonksiyon
const kupAl = function (x) {
  return x ** 3;
};
console.log(kupAl(3));

// C) Arrow function: modern JS'te en çok kullanılan
const topla = (a, b) => {
  return a + b;
};
console.log(topla(10, 20));

// D) Tek satır arrow: süslü parantez yoksa otomatik return
const ikiKati = (x) => x * 2;
console.log(ikiKati(7));

// E) Hemen çalışan fonksiyon (IIFE): sadece bir kez
(() => {
  console.log("Sayfa açılırken bir kez açılır");
})();

//! 5) Scope: Değişken nerde yaşar?
baslik("5) Scope");

const okulAdi = "Frontend Akademi"; // global: her yerde erişilir

function sinifBilgisi() {
  const sinif = "17-hs";
  console.log(okulAdi, sinif);
}
sinifBilgisi();

// 6) Challange'lar
baslik("6) Challange'lar");

// Soru-1: Aşağıdaki iki değişkenin değerlerini değiştir (a=9,b=5 istiyoruz)
let a = 5;
let b = 9;

let gecici = a;
a = b;
b = gecici;

console.log("a", a);
console.log("b", b);

// Soru-2: Aşağıdaki sınıfın not listesini kullanıp sınıfta kaç kişinin dersi geçtiğini hesaplayan bir fonksiyon yaz

function gecenleriSay(notlar, gecmeNotu = 50) {
  let gecen = 0;
  for (const not of notlar) {
    if (not >= gecmeNotu) {
      gecen += 1;
    }
  }
  return gecen;
}

const notlar = [45, 78, 90, 32, 66, 50, 100];
console.log("gecenlerin sayisi :", gecenleriSay(notlar));

// Soru-3: Bir sayıyı parametre alıp asalsa true, değilse false döndüren asalMi(n) fonksiyonunu yaz.

// Çözüm-1:
function asalMi(sayi) {
  // 2 den küçükse false döndür
  if (sayi < 2) return false;

  // 2 den o sayıya kadar olan bütün sayılarla modunu al ve 0sa false döndür
  for (let i = 2; i < sayi; i++) {
    if (sayi % i === 0) return false;
  }

  // yukarıdaki koşullardan geçtiyse kesinlikle asaldır true döndür
  return true;
}
console.log("asalMi:", asalMi(11));

// Çözüm-2:
function asalkontrol(sayi) {
  let asallik = true;

  if (sayi < 2) return false;

  for (let i = 2; i < sayi; i++) {
    if (sayi % i === 0) {
      asallik = false;
    }
  }

  if (asallik == true) {
    console.log("sayi asal");
  } else {
    console.log("asal degil");
  }
}

asalkontrol(3);

// Soru-4: Kullanıcıdan bir sayı al, 1'den o sayıya kadar olan çift sayıları topla.

const kullaniciSayi = Number(prompt("Bir sayı giriniz?"));
let toplam = 0;

for (let i = 1; i <= kullaniciSayi; i++) {
  if (i % 2 === 0) toplam += i;
}

alert("1 ile " + kullaniciSayi + " arasındaki çitlerin toplamı: " + toplam);
