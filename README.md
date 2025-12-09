## Prasyarat

- Node.js `>= 18`
- Kunci API Google Generative Language (`GEMINI_API_KEY`)

## Instalasi & Menjalankan

1. Instal dependencies:
   ```bash
   npm install
   ```
2. Buat file `.env` di root proyek dan isi variabel berikut:

   ```env
   # Wajib
   GEMINI_API_KEY= AIzaSyD86GhPaYluRq3miI_C3IQavUGBcgou5-I

   GEMINI_MODEL=gemini-2.5-flash

   Atau File `.env copy` ubah menjadi ".env"

   # Opsional (default: 3000)
   PORT=3000
   ```

3. Jalankan server pengembangan:
   ```bash
   npm start
   ```
4. Buka `http://localhost:3000` di browser.

## Konfigurasi

- `GEMINI_API_KEY`: kunci API Google Generative Language (wajib).
- `GEMINI_MODEL`: nama model Gemini, misal `gemini-2.5-flash` (opsional).
- `PORT`: port server Express, default `3000` (opsional).

## Struktur Proyek

- `server.js`: Server Express, routing API, pemanggilan Gemini.
- `public/index.html`: UI chat sederhana dengan HTML/CSS/JS murni.
