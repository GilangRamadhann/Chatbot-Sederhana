const express = require("express");
const router = express.Router();

// halaman utama
router.get("/", (req, res) => {
  res.render("index", { title: "Gemini Chatbot" });
});

// panggil Gemini
async function callGemini(userMessage, apiKey, model) {
  const endpoint = `https://generativelanguage.googleapis.com/v1/models/${model}:generateContent?key=${apiKey}`;

  const body = {
    contents: [
      {
        role: "user",
        parts: [{ text: userMessage }],
      },
    ],
  };

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Gemini API error: ${errorText}`);
  }

  const data = await response.json();
  const candidates = data.candidates || [];
  const content =
    candidates[0]?.content?.parts?.[0]?.text ||
    "(tidak ada jawaban dari Gemini)";
  return content.trim();
}

// API chat
router.post("/api/chat", async (req, res) => {
  const userMessage =
    req.body && req.body.message ? String(req.body.message) : "";

  if (!userMessage.trim()) {
    return res.status(400).json({ error: "Pesan tidak boleh kosong" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL || "gemini-1.5-flash-latest";

  if (!apiKey) {
    const demoReply = [
      "Saat ini GEMINI_API_KEY belum diisi, jadi chatbot sedang berjalan dalam mode demo.",
      "",
      "Kamu barusan kirim:",
      `"${userMessage}"`,
      "",
      "Silakan isi GEMINI_API_KEY di file .env untuk mengaktifkan jawaban dari Gemini.",
    ].join("\n");

    return res.json({ reply: demoReply });
  }

  try {
    const reply = await callGemini(userMessage, apiKey, model);
    return res.json({ reply });
  } catch (err) {
    console.error(err);
    const fallback = [
      "Maaf, saat ini server AI (Gemini) lagi bermasalah atau quota habis.",
      "",
      "Detail teknis (internal log, boleh kamu tampilkan atau tidak):",
      err.message,
      "",
      "Sebagai fallback, aku cuma bisa bilang:",
      `"${userMessage}" -> untuk sementara aku belum bisa menjawab dengan AI. Coba lagi nanti, ya."`,
    ].join("\n");

    return res.json({ reply: fallback });
  }
});

module.exports = router;
