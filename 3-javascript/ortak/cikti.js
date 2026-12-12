// Bu dosya her dersin sayfasında console.log çıktısını ekranda da gösterir.
// Öğrenciler konsolu açmadan sonucu görebilir; konsolda da aynı çıktı durur.
// Ders kodu değildir, sadece yardımcıdır.

(function () {
  const kutu = document.getElementById("cikti");
  if (!kutu) return;

  function yaz(deger) {
    if (typeof deger === "string") return deger;
    if (deger instanceof Error) return `${deger.name}: ${deger.message}`;
    if (typeof deger === "function") return `ƒ ${deger.name || "anonim"}()`;
    if (typeof deger === "bigint") return `${deger}n`;
    if (typeof deger === "symbol") return deger.toString();
    if (deger === undefined) return "undefined";
    if (deger instanceof Set) return `Set(${deger.size}) ${JSON.stringify([...deger])}`;
    if (deger instanceof Date) return deger.toString();
    if (typeof deger === "object" && deger !== null) {
      try {
        return JSON.stringify(deger);
      } catch {
        return String(deger);
      }
    }
    return String(deger);
  }

  function satirEkle(tur, argumanlar) {
    const satir = document.createElement("div");
    satir.className = `satir ${tur}`;
    satir.textContent = argumanlar.map(yaz).join(" ");
    kutu.append(satir);
  }

  const orijinalLog = console.log;
  const orijinalHata = console.error;

  console.log = (...argumanlar) => {
    orijinalLog(...argumanlar);
    satirEkle("log", argumanlar);
  };

  console.error = (...argumanlar) => {
    orijinalHata(...argumanlar);
    satirEkle("hata", argumanlar);
  };

  // Bölüm başlığı: baslik("1) Değişkenler")
  window.baslik = (metin) => {
    orijinalLog(`\n=== ${metin} ===`);
    const h = document.createElement("div");
    h.className = "satir baslik";
    h.textContent = metin;
    kutu.append(h);
  };

  // Yakalanmamış hatalar da ekranda görünsün
  window.addEventListener("error", (olay) => {
    satirEkle("hata", [`Yakalanmamış hata: ${olay.message}`]);
  });
  window.addEventListener("unhandledrejection", (olay) => {
    satirEkle("hata", [`Yakalanmamış Promise hatası: ${yaz(olay.reason)}`]);
  });
})();
