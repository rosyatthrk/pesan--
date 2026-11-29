// ============================================================
// LOGIN PAGE
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  const form   = document.getElementById('loginForm');
  const userEl = document.getElementById('username');
  const passEl = document.getElementById('password');
  const btn    = document.getElementById('loginBtn');
  const song   = document.getElementById('loginSong');

  // Coba play lagu login setelah interaksi pertama
  const tryPlayLoginSong = () => {
    if (!song || !song.querySelector('source')) return;
    song.play().catch(() => { /* abaikan kalau file tidak ada / autoplay diblok */ });
  };
  document.body.addEventListener('pointerdown', tryPlayLoginSong, { once: true });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const username = userEl.value.trim();
    const password = passEl.value.trim();

    // Validasi kosong
    if (!username || !password) {
      Swal.fire({
        icon: 'warning',
        title: 'Lengkapi dulu',
        text: 'Username dan password tidak boleh kosong.',
        confirmButtonColor: '#ff4d8d'
      });
      return;
    }

    btn.disabled = true;
    btn.textContent = '> CHECKING_';

    // Animasi delay biar terasa "hacking"
    setTimeout(() => {
      if (username === 'user' && password === 'user') {
        // Simpan flag login supaya birthday.html bisa skip login
        sessionStorage.setItem('loggedIn', 'true');

        // Hentikan lagu login sebelum pindah halaman
        if (song) {
          song.pause();
          song.currentTime = 0;
        }

        Swal.fire({
          icon: 'success',
          title: 'ACCESS GRANTED',
          text: 'Membuka pesan rahasia...',
          timer: 1200,
          showConfirmButton: false,
          allowOutsideClick: false
        }).then(() => {
          window.location.href = './birthday.html';
        });
      } else {
        btn.disabled = false;
        btn.textContent = '> LOGIN_';

        Swal.fire({
          icon: 'error',
          title: 'ACCESS DENIED',
          text: 'Username atau password salah.',
          confirmButtonColor: '#ff4d8d'
        });
      }
    }, 600);
  });
});
