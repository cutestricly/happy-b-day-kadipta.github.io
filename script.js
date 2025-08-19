const cake = document.getElementById("cake");
const candlesContainer = document.getElementById("candles");
const popup = document.getElementById("popup");
const blowBtn = document.getElementById("blowBtn");

let step = 0; // 0 = belum apa2, 1 = lilin, 2 = popup

// Posisi lilin (relatif terhadap gambar kue)
const candlePositions = [
  { left: "45%", top: "58%" },
  { left: "55%", top: "60%" },
  { left: "40%", top: "65%" },
  { left: "59%", top: "65%" },
];

// Klik pada kue
cake.addEventListener("click", () => {
  if (step === 0) {
    // Klik pertama → Tambahin lilin
    candlePositions.forEach(pos => {
      let candle = document.createElement("div");
      candle.classList.add("candle");
      candle.style.left = pos.left;
      candle.style.top = pos.top;

      let flame = document.createElement("div");
      flame.classList.add("flame");
      candle.appendChild(flame);

      candlesContainer.appendChild(candle);
    });
    step = 1;
  } else if (step === 1) {
    // Klik kedua → munculin popup + aktifin blur
    popup.style.display = "flex";
    document.body.classList.add("popup-active");
    step = 2;
  }
});

// Klik tombol "Tiup Lilin"
blowBtn.addEventListener("click", () => {
  blowOutCandles();

  // Popup hilang
  popup.style.display = "none";

  // Blur ilangin dulu biar smooth
  document.body.classList.remove("popup-active");

  // Delay dikit → lalu konfeti keluar
  setTimeout(() => {
    launchConfetti();
  }, 300);
});

function blowOutCandles() {
  const flames = document.querySelectorAll(".flame");
  flames.forEach(flame => {
    flame.style.animation = "none";
    flame.style.opacity = "0";
  });
}

// Buat confetti sederhana
function launchConfetti() {
  for (let i = 0; i < 50; i++) {
    let confetti = document.createElement("div");
    confetti.classList.add("confetti");

    // random warna
    const colors = ["#ff0", "#0f0", "#0ff", "#f0f", "#ff6600", "#66ccff"];
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

    // random posisi horizontal
    confetti.style.left = Math.random() * 100 + "vw";

    // random durasi
    confetti.style.animationDuration = 2 + Math.random() * 3 + "s";

    document.body.appendChild(confetti);

    // hapus setelah jatuh
    setTimeout(() => {
      confetti.remove();
    }, 5000);
  }
}

// Efek mengetik untuk surat
const text = "Happy b'day, kakak dipta.\nsemoga kamu selalu sehat, panjang umur, dimudahkan rezekinya, dan dikelilingi banyak banyak orang yang baik sama kamu, and remember kalo ada orang jahat sama kamu, kalau ada orang jahat sama kamu, i’ll always be your protector, bebee i’m so grateful for you, and i want you to remember that i love you soooooo muchhh, always.";
let i = 0;
const speed = 50; 
const letterText = document.getElementById("letter-text");

function typeWriter() {
  if (i < text.length) {
    letterText.innerHTML += text.charAt(i);
    i++;
    setTimeout(typeWriter, speed);
  }
}
typeWriter();

// Polaroid muncul setelah surat kelihatan di-scroll
const polaroids = document.querySelectorAll('.polaroid');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      polaroids.forEach(p => p.classList.add("show"));
    }
  });
}, { threshold: 0.2 });

observer.observe(document.querySelector('.polaroid-section'));