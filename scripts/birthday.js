// ============================================================
// BIRTHDAY PAGE — semua logika
// ============================================================
document.addEventListener('DOMContentLoaded', () => {

  // ---------- 0. ELEMEN ----------
  const matrixCanvas = document.getElementById('matrixCanvas');
  const mainSong     = document.getElementById('mainSong');
  const quoteSong    = document.getElementById('quoteSong');
  const voiceMessage = document.getElementById('voiceMessage');
  const musicToggle  = document.getElementById('musicToggle');

  const typedText    = document.getElementById('typedText');
  const finalQuote   = document.getElementById('finalQuote');
  const quoteSource  = document.getElementById('quoteSource');
  const replayBtn    = document.getElementById('replay');
  const voicePrompt  = document.getElementById('voicePrompt');

  const gallery      = document.getElementById('photoGallery');
  const galleryPhotos = gallery ? gallery.querySelectorAll('.gallery-photo') : [];
  const galleryDots   = gallery ? gallery.querySelectorAll('.gallery-dot') : [];

  // ---------- 1. MATRIX BACKGROUND ----------
  (function initMatrix() {
    if (!matrixCanvas) return;
    const ctx = matrixCanvas.getContext('2d');
    let w, h, cols, drops;
    const chars = '01アイウエオカキクケコサシスセソタチツテト💖';
    const fontSize = 16;

    function resize() {
      w = matrixCanvas.width  = window.innerWidth;
      h = matrixCanvas.height = window.innerHeight;
      cols  = Math.floor(w / fontSize);
      drops = Array(cols).fill(1);
    }
    resize();
    window.addEventListener('resize', resize);

    function draw() {
      ctx.fillStyle = 'rgba(10, 0, 20, 0.08)';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#ff4d8d';
      ctx.font = fontSize + 'px monospace';
      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > h && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      }
    }
    setInterval(draw, 60);
  })();

  // ---------- 2. AUTO-PLAY MUSIK (dengan fallback user gesture) ----------
  let mainSongStarted = false;
  function startMainSong() {
    if (!mainSong || mainSongStarted) return;
    mainSong.volume = 0.5;
    mainSong.play().then(() => {
      mainSongStarted = true;
      musicToggle.classList.add('playing');
    }).catch(() => {
      // autoplay diblok — tunggu gesture
    });
  }

  // Coba langsung, kalau gagal tunggu interaksi user pertama
  startMainSong();
  document.body.addEventListener('pointerdown', () => {
    startMainSong();
    // Sinkronkan tombol kalau sedang playing
    if (mainSong && !mainSong.paused) musicToggle.classList.add('playing');
  }, { once: true });

  musicToggle.addEventListener('click', () => {
    if (!mainSong) return;
    if (mainSong.paused) {
      mainSong.play().then(() => musicToggle.classList.add('playing')).catch(() => {});
    } else {
      mainSong.pause();
      musicToggle.classList.remove('playing');
    }
  });

  // ---------- 3. TYPING EFFECT SURAT ----------
  const letterText = `Hai kamu...

Aku nggak tau harus mulai dari mana.
Tapi yang jelas, aku pengen kamu tau:
kamu itu luar biasa.

Bukan karena kamu sempurna,
tapi karena kamu tetap jalan
walau kadang capek sendiri.

Terima kasih sudah jadi kamu. 💖`;

  let typingIndex = 0;
  let typingTimer = null;

  function typeLetter() {
    if (!typedText) return;
    if (typingIndex <= letterText.length) {
      typedText.textContent = letterText.slice(0, typingIndex);
      typingIndex++;
      typingTimer = setTimeout(typeLetter, 40);
    }
  }

  // Mulai mengetik saat section surat masuk viewport
  const paperSection = document.querySelector('.four');
  if (paperSection && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          typeLetter();
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.3 });
    io.observe(paperSection);
  } else {
    typeLetter(); // fallback
  }

  // ---------- 4. QUOTE FILM + BACKSOUND (FIX UTAMA) ----------
  // Fungsi ini dipanggil saat section .nine masuk viewport.
  // Kita: (a) tampilkan quote, (b) fade mainSong, (c) play quoteSong.
  let quoteActivated = false;

  function activateQuoteSection() {
    if (quoteActivated) return;
    quoteActivated = true;

    // (a) Pastikan quote terlihat
    if (finalQuote)  finalQuote.classList.add('visible');
    if (quoteSource) quoteSource.classList.add('visible');

    // (b) Fade out main song, play quote song
    if (mainSong) {
      const fadeOut = setInterval(() => {
        if (mainSong.volume > 0.05) {
          mainSong.volume = Math.max(0, mainSong.volume - 0.05);
        } else {
          clearInterval(fadeOut);
          mainSong.pause();
        }
      }, 100);
    }

    if (quoteSong) {
      quoteSong.volume = 0;
      quoteSong.currentTime = 0;
      quoteSong.play().then(() => {
        // Fade in
        const fadeIn = setInterval(() => {
          if (quoteSong.volume < 0.6) {
            quoteSong.volume = Math.min(0.6, quoteSong.volume + 0.05);
          } else {
            clearInterval(fadeIn);
          }
        }, 100);
      }).catch(err => {
        console.warn('[quoteSong] autoplay diblok, tunggu gesture:', err.name);
        // Fallback: play setelah gesture berikutnya
        const retry = () => {
          quoteSong.play().catch(() => {});
          document.body.removeEventListener('pointerdown', retry);
        };
        document.body.addEventListener('pointerdown', retry, { once: true });
      });
    }
  }

  const nineSection = document.querySelector('.nine');
  if (nineSection && 'IntersectionObserver' in window) {
    const ioQuote = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          activateQuoteSection();
          ioQuote.unobserve(e.target);
        }
      });
    }, { threshold: 0.4 });
    ioQuote.observe(nineSection);
  } else if (nineSection) {
    // fallback: langsung aktifkan kalau tidak ada IO
    activateQuoteSection();
  }

  // ---------- 5. VOICE MESSAGE ----------
  if (voicePrompt) {
    voicePrompt.addEventListener('click', () => {
      if (!voiceMessage) return;
      // Pause musik lain dulu
      if (mainSong && !mainSong.paused) mainSong.pause();
      if (quoteSong && !quoteSong.paused) quoteSong.pause();

      voiceMessage.currentTime = 0;
      voiceMessage.play().then(() => {
        Swal.fire({
          icon: 'info',
          title: '🎧 Pesan spesial',
          text: 'Dengarkan ya...',
          timer: 2000,
          showConfirmButton: false
        });
      }).catch(err => {
        Swal.fire({
          icon: 'warning',
          title: 'Audio tidak bisa diputar',
          text: 'File pesan-spesial.mp3 mungkin belum ada, atau browser memblokir. Coba klik sekali lagi.',
          confirmButtonColor: '#ff4d8d'
        });
        console.warn(err);
      });

      voiceMessage.onended = () => {
        // Setelah voice selesai, main song balik (opsional)
        // mainSong.play().catch(() => {});
      };
    });
  }

  // ---------- 6. REPLAY ----------
  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      // Reset typed letter
      typingIndex = 0;
      if (typingTimer) clearTimeout(typingTimer);
      if (typedText) typedText.textContent = '';
      typeLetter();

      // Reset quote section
      quoteActivated = false;
      if (finalQuote)  finalQuote.classList.remove('visible');
      if (quoteSource) quoteSource.classList.remove('visible');

      // Scroll ke atas
      window.scrollTo({ top: 0, behavior: 'smooth' });

      // Restart main song
      if (mainSong) {
        mainSong.volume = 0.5;
        mainSong.play().catch(() => {});
      }
      if (quoteSong) {
        quoteSong.pause();
        quoteSong.currentTime = 0;
      }
    });
  }

  // ---------- 7. GALERI FOTO ----------
  let currentPhoto = 0;
  function showPhoto(idx) {
    if (!galleryPhotos.length) return;
    currentPhoto = (idx + galleryPhotos.length) % galleryPhotos.length;
    galleryPhotos.forEach((p, i) => p.classList.toggle('active', i === currentPhoto));
    galleryDots.forEach((d, i) => d.classList.toggle('active', i === currentPhoto));
  }
  galleryPhotos.forEach((photo, idx) => {
    photo.addEventListener('click', () => showPhoto(idx + 1));
  });
  // Auto slide tiap 4 detik
  if (galleryPhotos.length > 1) {
    setInterval(() => showPhoto(currentPhoto + 1), 4000);
  }

  // ---------- 8. BALON & KONFETI (generate dinamis) ----------
  const ballonsWrap = document.getElementById('ballons');
  if (ballonsWrap) {
    for (let i = 0; i < 30; i++) {
      const img = document.createElement('img');
      const n = (i % 3) + 1;
      img.src = `./img/ballon${n}.svg`;
      img.alt = '';
      img.style.animationDelay = (Math.random() * 5) + 's';
      img.style.left = (Math.random() * 100) + '%';
      ballonsWrap.appendChild(img);
    }
  }

  const confettiWrap = document.getElementById('confetti');
  if (confettiWrap) {
    for (let i = 0; i < 20; i++) {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 40 40');
      svg.innerHTML = '<circle cx="20" cy="20" r="20"/>';
      svg.style.left = (Math.random() * 100) + '%';
      svg.style.animationDelay = (Math.random() * 3) + 's';
      svg.style.fill = ['#ff4d8d', '#ffd166', '#06d6a0', '#118ab2'][i % 4];
      confettiWrap.appendChild(svg);
    }
  }

  console.log('✅ birthday.js loaded — quote section ready');
});
