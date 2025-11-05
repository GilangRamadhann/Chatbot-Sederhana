# Gemini Chatbot

Chatbot web sederhana dengan UI mirip aplikasi chat yang terhubung ke
Google Gemini API (via Google AI Studio). Jika `GEMINI_API_KEY` belum diisi,
bot akan berjalan dalam mode demo (jawaban dummy).

## Cara Menjalankan

1. Install dependency:

   ```bash
   npm install
   ```

2. Salin file `.env.example` menjadi `.env` dan isi `GEMINI_API_KEY`
   dari Google AI Studio:

   ```env
   GEMINI_API_KEY=AIza...
   GEMINI_MODEL=gemini-1.5-flash
   ```

3. Jalankan server:

   ```bash
   npm run dev
   ```

4. Buka browser:

   ```
   http://localhost:4000
   ```

## Catatan

- Jika API key belum diisi atau quota habis / error, backend akan
  memberikan jawaban fallback yang menjelaskan kondisi tersebut,
  sehingga UI tetap ramah dan tidak error 500 di user.
