console.log("AKU JALAN!");
// ===== BIRTHDAY PAGE SCRIPTS =====

// ===== TEKS SURAT YANG AKAN DIKETIK =====
const suratText = `Hai. Aku mau jujur sama kamu.

Waktu kamu tanya, aku bohong. Bukan aku yang ngasih mini gift card dan coklat itu. Tapi aku nggak bisa bilang jujur waktu itu. Maafin aku ya.

Sebenernya... aku suka sama kamu. Udah lama. Dan aku mau sama kamu.

Aku tau kamu hebat. Kamu bisa jalanin OSIS, KAR, EXOTIC, kelas IPA murni, semua bareng. Aku kagum. Aku bangga. Dan aku pengen kamu tau itu.

Ini bukan ucapan ulang tahun. Ini pengakuan.`;

// ===== EFEK MATRIX PINK =====
function startMatrix() {
  const canvas = document.getElementById("matrixCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const chars = "01♥❤LOVEKAMU0123456789ABCDEF".split("");
  const fontSize = 16;
  const columns = canvas.width / fontSize;
  const drops = [];
  for (let i = 0; i < columns; i++) drops[i] = Math.random() * -100;

  function draw() {
    ctx.fillStyle = "rgba(10, 10, 10, 0.05)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.font = fontSize + "px monospace";

    for (let i = 0; i < drops.length; i++) {
      const pinkShades = ["#ff69b4", "#ff1493", "#ffb6c1", "#ffc0cb"];
      ctx.fillStyle = pinkShades[Math.floor(Math.random() * pinkShades.length)];
      const text = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillText(text, i * fontSize, drops[i] * fontSize);

      if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }
  }

  window.matrixInterval = setInterval(draw, 50);

  window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
}

// ===== GALERI FOTO =====
function initGallery() {
  const photos = document.querySelectorAll(".gallery-photo");
  const dots = document.querySelectorAll(".gallery-dot");
  const gallery = document.getElementById("photoGallery");

  if (photos.length === 0) return;

  let currentIndex = 0;

  function showPhoto(index) {
    photos.forEach((p, i) => p.classList.toggle("active", i === index));
    dots.forEach((d, i) => d.classList.toggle("active", i === index));
    currentIndex = index;
  }

  gallery.addEventListener("click", () => {
    const nextIndex = (currentIndex + 1) % photos.length;
    showPhoto(nextIndex);
  });

  // Auto ganti foto tiap 3 detik
  setInterval(() => {
    const nextIndex = (currentIndex + 1) % photos.length;
    showPhoto(nextIndex);
  }, 3000);
}

// ===== EFEK KETIK =====
function typeWriter(element, text, speed = 85, callback) {
  let i = 0;
  element.innerHTML = "";

  function type() {
    if (i < text.length) {
      if (text.charAt(i) === "\n") {
        element.innerHTML += "<br>";
      } else {
        element.innerHTML += text.charAt(i);
      }
      i++;
      setTimeout(type, speed);
    } else if (callback) {
      callback();
    }
  }
  type();
}

// ===== LOAD =====
window.addEventListener("load", () => {
  startMatrix();
  initGallery();

  Swal.fire({
    title: "Mau nyalain lagu di background?",
    icon: "question",
    showCancelButton: true,
    confirmButtonColor: "#ff69b4",
    cancelButtonColor: "#555",
    confirmButtonText: "Iya",
    cancelButtonText: "Nggak",
    background: "#0a0a0a",
    color: "#ff69b4",
  }).then((result) => {
    if (result.isConfirmed) {
      const song = document.querySelector(".song");
      song.volume = 0.5;
      song.play().catch(() => {});
    }
    animationTimeline();
  });
});

// ===== ANIMASI UTAMA =====
const animationTimeline = () => {
  const hbd = document.getElementsByClassName("wish-hbd")[0];
  hbd.innerHTML = `<span>${hbd.innerHTML.split("").join("</span><span>")}</span>`;

  const ideaTextTrans = { opacity: 0, y: -20, rotationX: 5, skewX: "15deg" };
  const ideaTextTransLeave = { opacity: 0, y: 20, rotationY: 5, skewY: "-15deg" };

  const tl = gsap.timeline();

  tl.to(".container", 0.6, { visibility: "visible" })
    .from(".one", 0.7, { opacity: 0, y: 10 })
    .from(".two", 0.4, { opacity: 0, y: 10 })
    .to(".one", 0.7, { opacity: 0, y: 10 }, "+=3.5")
    .to(".two", 0.7, { opacity: 0, y: 10 }, "-=1")
    .from(".three", 0.7, { opacity: 0, y: 10 })
    .to(".three", 0.7, { opacity: 0, y: 10 }, "+=3")

    // ===== KERTAS + EFEK KETIK =====
    .from(".four", 0.7, { scale: 0.8, opacity: 0 })
    .add(() => {
      tl.pause();
      typeWriter(
        document.getElementById("typedText"),
        suratText,
        35,
        () => { tl.resume(); }
      );
    })
    .to(".four", 0.5, { scale: 0.9, opacity: 0, y: -100 }, "+=1")

    // ===== BAGIAN FIVE =====
    .from(".idea-1", 0.7, ideaTextTrans)
    .to(".idea-1", 0.7, ideaTextTransLeave, "+=3.5")
    .from(".idea-2", 0.7, ideaTextTrans)
    .to(".idea-2", 0.7, ideaTextTransLeave, "+=3.5")
    .from(".idea-3", 0.7, ideaTextTrans)
    .to(".idea-3 strong", 0.5, {
      scale: 1.1,
      x: 10,
      backgroundColor: "rgb(255, 105, 180)",
      color: "#fff",
    })
    .to(".idea-3", 0.7, ideaTextTransLeave, "+=3.5")
    .from(".idea-4", 0.7, ideaTextTrans)
    .to(".idea-4", 0.7, ideaTextTransLeave, "+=3.5")
    .from(".idea-5", 0.7, {
      rotationX: 15,
      rotationZ: -10,
      skewY: "-5deg",
      y: 50,
      z: 10,
      opacity: 0,
    }, "+=1.5")
    .to(".idea-5 span", 0.7, { rotation: 90, x: 8 }, "+=1.4")
    .to(".idea-5", 0.7, { scale: 0.2, opacity: 0 }, "+=2")
    .staggerFrom(".idea-6 span", 0.8, {
      scale: 3,
      opacity: 0,
      rotation: 15,
      ease: "expo.out",
    }, 0.2)
    .staggerTo(".idea-6 span", 0.8, {
      scale: 3,
      opacity: 0,
      rotation: -15,
      ease: "expo.out",
    }, 0.2, "+=1.5")

    // ===== BALON =====
    .staggerFromTo(".ballons img", 2.5,
      { opacity: 0.9, y: 1400 },
      { opacity: 1, y: -1000 },
      0.2
    )

    // ===== PROFIL =====
    .from(".profile-picture", 0.5, {
      scale: 3.5,
      opacity: 0,
      x: 25,
      y: -25,
      rotationZ: -45,
    }, "-=2")
    .from(".hat", 0.5, {
      x: -100,
      y: 350,
      rotation: -180,
      opacity: 0,
    })
    .staggerFrom(".wish-hbd span", 0.7, {
      opacity: 0,
      y: -50,
      rotation: 150,
      skewX: "30deg",
      ease: "elastic.out(1, 0.5)",
    }, 0.1)
    .staggerFromTo(".wish-hbd span", 0.7,
      { scale: 1.4, rotationY: 150 },
      { scale: 1, rotationY: 0, color: "#ff69b4", ease: "expo.out" },
      0.1,
      "party"
    )
    .from(".wish h5", 0.5, {
      opacity: 0,
      y: 10,
      skewX: "-15deg",
    }, "party")

    // ===== KONFETI =====
    .staggerTo(".eight svg", 1.5, {
      visibility: "visible",
      opacity: 0,
      scale: 80,
      repeat: 3,
      repeatDelay: 1.4,
    }, 0.3)
    .to(".six", 0.5, { opacity: 0, y: 30, zIndex: "-1" })

    // ===== PENUTUP: QUOTE FILM + BACKSOUND =====
    .from(".final-quote", 1.2, {
      opacity: 0,
      y: 30,
      scale: 0.9,
      onStart: () => {
        const songAudio = document.querySelector(".song");
        const quoteAudio = document.querySelector(".quote-song");

        // Fade out lagu utama
        if (songAudio && !songAudio.paused) {
          let fadeOut = setInterval(() => {
            if (songAudio.volume > 0.05) {
              songAudio.volume -= 0.05;
            } else {
              clearInterval(fadeOut);
              songAudio.pause();
            }
          }, 100);
        }

        // Fade in backsound quote
        if (quoteAudio) {
          quoteAudio.volume = 0;
          quoteAudio.play().catch(() => {});
          let fadeIn = setInterval(() => {
            if (quoteAudio.volume < 0.6) {
              quoteAudio.volume += 0.05;
            } else {
              clearInterval(fadeIn);
            }
          }, 100);
        }
      },
    })
    .from(".quote-source", 0.8, { opacity: 0, y: 10 }, "-=0.5")
    .from(".final-message", 1, {
      opacity: 0,
      scale: 0.5,
      ease: "back.out(1.7)",
    }, "+=1")
    .from(".nine p", 1, ideaTextTrans, 1.2)
    .to(".last-smile", 0.5, { scale: 1.3, rotation: 10 }, "+=1");

  // ===== PESAN SUARA =====
  const voicePrompt = document.getElementById("voicePrompt");
  const songAudio = document.querySelector(".song");
  const quoteAudio = document.querySelector(".quote-song");
  const voiceAudio = document.querySelector(".voice-message");

  gsap.set(voicePrompt, { opacity: 0, y: 20 });

  tl.eventCallback("onComplete", () => {
    gsap.to(voicePrompt, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: "power2.out",
      delay: 0.5,
    });
  });

  voicePrompt.addEventListener("click", () => {
    // Sembunyikan prompt
    gsap.to(voicePrompt, {
      opacity: 0,
      y: -20,
      duration: 0.5,
      onComplete: () => { voicePrompt.style.display = "none"; },
    });

    // Fade out semua audio yang sedang jalan
    [songAudio, quoteAudio].forEach((audio) => {
      if (audio && !audio.paused) {
        let fadeOut = setInterval(() => {
          if (audio.volume > 0.05) {
            audio.volume -= 0.05;
          } else {
            clearInterval(fadeOut);
            audio.pause();
          }
        }, 100);
      }
    });

    // Putar pesan suara
    setTimeout(() => {
      voiceAudio.volume = 0.8;
      voiceAudio.play().catch((err) => console.warn("Gagal memutar:", err));
    }, 1200);
  });

  // Replay
  document.getElementById("replay").addEventListener("click", () => {
    // Reset audio ke kondisi awal
    if (songAudio) {
      songAudio.volume = 0.5;
      songAudio.currentTime = 0;
    }
    if (quoteAudio) {
      quoteAudio.pause();
      quoteAudio.currentTime = 0;
      quoteAudio.volume = 0.6;
    }
    if (voiceAudio) {
      voiceAudio.pause();
      voiceAudio.currentTime = 0;
    }
    if (voicePrompt) {
      voicePrompt.style.display = "block";
    }
    tl.restart();
  });
};