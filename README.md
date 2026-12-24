# Ayo Bicara! — PWA latihan bersuara untuk balita

Game sederhana untuk anak usia ±3 tahun yang sedang belajar bicara, dimainkan **bersama orang tua**.
Tanpa server, tanpa akun, tanpa iklan. Semua foto dan rekaman tersimpan di HP sendiri.

## Isi game
| Game | Cara main |
|---|---|
| **Suara Apa Ini?** | Ketuk gambar (kucing, sapi, mobil, bebek, anjing, ayam, kambing, burung, kereta, pesawat), keluar bunyi + nama bendanya. Setiap 5 gambar berbeda → konfeti. |
| **Mau Yang Mana?** | Dua gambar makanan/mainan (apel, pisang, susu, roti, bola, boneka). Anak menunjuk satu, aplikasi bilang "Mau apel!". Melatih anak meminta sesuatu. |
| **Tiup Balon** | Anak bilang "aaaa" ke mikrofon, balon membesar sampai meletus jadi bintang. Kalau mikrofon tidak diizinkan, orang tua mengetuk tombol setiap anak bersuara. |
| **Cilukba!** | Anak mengetuk tirai; setelah "Ciluk…" tirai terbuka, "BA! Kucing!". Hewan kejutan berganti tiap kali. Mendorong anak ikut bilang "ba!". |
| **Gelembung Warna** | Gelembung warna-warni melayang; diketuk → pecah dan menyebut warnanya. Tombol mode: "Cari warna: Merah" dst. untuk latihan mengenal warna. |
| **Keluargaku** | Kartu foto keluarga/benda kesukaan + suara rekaman Mama/Papa. |
| **Mode Orang Tua** | Tekan-tahan ikon gembok **3 detik**. Tambah kartu (foto + rekam/unggah suara), rekam suara sendiri untuk hewan, makanan & mainan, lihat **kemajuan 7 hari**, atur batas waktu main dan kepekaan mikrofon. |

## Cara memasang di HP
PWA harus dibuka lewat **https** (bukan dari file langsung). Cara gratis termudah:

1. **Netlify Drop**: buka https://app.netlify.com/drop, seret folder `ayo-bicara` ke halaman itu → dapat alamat https.
   **Atau GitHub Pages** (repo ini): Settings → Pages → Source: *Deploy from a branch* → Branch `main`, folder `/ (root)` → Save.
   Setelah ±1 menit, game ada di `https://<username>.github.io/ayo-bicara/`.
2. Buka alamat itu di HP:
   - **Android (Chrome)**: menu ⋮ → *Tambahkan ke layar utama / Instal aplikasi*.
   - **iPhone (Safari)**: tombol Bagikan → *Tambah ke Layar Utama*.
3. Buka sekali saat online. Setelah itu game bisa dimainkan **offline**.
4. Izinkan mikrofon saat diminta (untuk Tiup Balon & rekam suara).

## Coba di komputer
```
cd ayo-bicara
python3 -m http.server 8000
```
Lalu buka http://localhost:8000

## File
- `index.html` — semua layar
- `styles.css` — tampilan
- `art.js` — gambar SVG & daftar hewan (tambah hewan baru di `ANIMALS`)
- `app.js` — logika game, suara, mikrofon, penyimpanan
- `sw.js` — service worker untuk mode offline (naikkan `CACHE` versi saat file diubah)
- `manifest.webmanifest`, `icons/` — data instalasi aplikasi

## Catatan
- Suara bawaan memakai suara sintetis HP; jauh lebih baik jika orang tua **merekam suaranya sendiri** di Mode Orang Tua.
- Game ini pendamping, bukan pengganti terapi wicara.
