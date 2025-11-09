function Hesapla() {
  var Vizenotu = parseFloat(document.getElementById("Vize").value) || 0;
  var Yilicinotu = parseFloat(document.getElementById("yilici").value) || 0;

  var yiliçi = Vizenotu + Yilicinotu;

  var Finalnotu = parseFloat(document.getElementById("Final").value);
  var ButunlemeNotu = parseFloat(document.getElementById("Butunleme").value);

  var devamsizMi = document.getElementById("devamsiz").checked;

  var sonucElementi = document.getElementById("Sonuc");

  if (devamsizMi) {
    sonucElementi.value = "F1, Kaldı (Devamsız)";
    return;
  }

  var finaleGirdiMi = !isNaN(Finalnotu);
  var butunlemeyeGirdiMi = !isNaN(ButunlemeNotu);

  if (!finaleGirdiMi && !butunlemeyeGirdiMi) {
    sonucElementi.value = "F2, Kaldı (Sınava Girmedi)";
    return;
  }

  var kullanilacakSinavNotu;

  if (butunlemeyeGirdiMi) {
    kullanilacakSinavNotu = ButunlemeNotu;
  } else {
    kullanilacakSinavNotu = Finalnotu;
  }

  if (kullanilacakSinavNotu < 50) {
    sonucElementi.value = `F3, Kaldı (Sınav Notu: ${kullanilacakSinavNotu}, Baraj < 50)`;
    return;
  }

  var basari = 0.4 * yiliçi + 0.6 * kullanilacakSinavNotu;

  if (basari < 60) {
    sonucElementi.value = `F3, Kaldı (Başarı: ${basari.toFixed(
      2
    )}, Baraj < 60)`;
    return;
  }

  var harfNotu = "";

  if (basari >= 90) {
    harfNotu = "A1 ";
  } else if (basari >= 80) {
    harfNotu = "A2 ";
  } else if (basari >= 70) {
    harfNotu = "B1 ";
  } else if (basari >= 65) {
    harfNotu = "B2 ";
  } else if (basari >= 60) {
    harfNotu = "C ";
  }

  sonucElementi.value = `${harfNotu}, Geçti (Başarı: ${basari.toFixed(2)})`;
}
