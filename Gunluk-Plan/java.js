let sekmeler = document.querySelectorAll(".sekme");
let gercekKatil = "";

function sekmeAc(no){
  sekmeler.forEach(s => s.classList.remove("aktif"));
  sekmeler[no].classList.add("aktif");
}

function baslat(){
  let kisiler = ["Cerrah", "Siyah Gül", "Kuzgun"];
  gercekKatil = kisiler[Math.floor(Math.random() * kisiler.length)];
  alert("Soruşturma başlıyor...");
  sekmeAc(1);
}

function kontrolEt(){
  let secim = document.getElementById("secim").value;
  let final = document.getElementById("finalYazi");

  if(secim === gercekKatil){
    final.innerText = "🎉 Tebrikler! Gerçek suçluyu buldun.";
  } else {
    final.innerText = "❌ Yanlış karar. Gerçek suçlu kaçtı.";
  }

  sekmeAc(5);
}
