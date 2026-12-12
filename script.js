
// ===================================
// UBAH PESAN HADIAH DI SINI
// ===================================

const pesanHadiah =
  "Selamat ulang tahun Zaskia! Semoga semua impianmu menjadi kenyataan. I love you! ❤️";


// ===================================
// FUNGSI PINDAH HALAMAN
// ===================================

function showPage(id) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  document.getElementById(id).classList.add("active");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}


// ===================================
// MEMBUKA AMPLOP
// ===================================

const envelope = document.getElementById("openEnvelope");

envelope.addEventListener("click", function() {
  envelope.classList.add("open");

  setTimeout(function() {
    showPage("birthday");
  }, 1000);
});


// ===================================
// TOMBOL MENU
// ===================================

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", function() {
    showPage(this.dataset.go);
  });
});


// ===================================
// MUSIK
// ===================================

const song = document.getElementById("song");
const musicButton = document.getElementById("musicToggle");
const vinyl = document.getElementById("vinyl");

musicButton.addEventListener("click", async function() {

  if (song.paused) {
    try {
      await song.play();

      musicButton.textContent = "Ⅱ Pause Music";
      vinyl.classList.add("playing");

    } catch (error) {
      alert("Periksa file musik lagu.mp3!");
    }

  } else {
    song.pause();

    musicButton.textContent = "▶ Play Music";
    vinyl.classList.remove("playing");
  }

});


// ===================================
// HADIAH KEJUTAN
// ===================================

document.getElementById("giftButton")
.addEventListener("click", function() {

  document.getElementById("giftMessage")
  .textContent = pesanHadiah;

  this.textContent = "💝";

});


// ===================================
// ANIMASI HATI
// ===================================

setInterval(function() {

  const heart = document.createElement("span");

  heart.textContent = "♡";

  heart.style.position = "fixed";
  heart.style.top = "-20px";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.color = "#d77fa0";
  heart.style.fontSize = "22px";
  heart.style.pointerEvents = "none";
  heart.style.animation = "fall 8s linear";

  document.body.appendChild(heart);

  setTimeout(function() {
    heart.remove();
  }, 8000);

}, 1000);
