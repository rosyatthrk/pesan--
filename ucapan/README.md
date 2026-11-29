# 💖 Pesan Rahasia untuk Kamu

Website interaktif bertema **Hacker Cinta** (pink & hitam) untuk menyampaikan pesan personal.

## 🚀 Cara Menjalankan

1. **Clone atau download** folder project ini.
2. Buka di text editor (VS Code, dll).
3. Jalankan dengan **Live Server** (klik kanan `index.html` → Open with Live Server).
4. Login dengan:
   - Username: `user`
   - Password: `user`

## 📁 Struktur Folder

## 🎵 File Audio yang Dibutuhkan

Taruh di folder `music/`:
- `lagu-login.mp3` — lagu di halaman login
- `lagu-utama.mp3` — lagu di halaman cerita
- `terbuang-dalam-waktu.mp3` — backsound saat quote film muncul
- `pesan-spesial.mp3` — rekaman suara kamu

## 🖼️ File Gambar yang Dibutuhkan

Taruh di folder `img/`:
- `favicon.png` — icon tab browser
- `ayang.png` — foto profil utama
- `hat.svg` — gambar topi
- `ballon1.svg`, `ballon2.svg`, `ballon3.svg` — gambar balon
- `foto1.jpg` s/d `foto5.jpg` — foto untuk galeri Instagram story

## ⚙️ Kustomisasi

### Ganti Username & Password
Edit `scripts/index.js`:
```javascript
if (username === "user" && password === "user") {