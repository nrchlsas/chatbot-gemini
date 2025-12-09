require("dotenv").config();
const express = require("express");
const path = require("path");
const { fetch: undiciFetch } = require("undici");
globalThis.fetch = globalThis.fetch || undiciFetch;

const app = express();
app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/chat", async (req, res) => {
  try {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      res.status(400).json({ error: "GEMINI_API_KEY tidak ditemukan" });
      return;
    }
    const { messages } = req.body || {};
    if (!Array.isArray(messages) || messages.length === 0) {
      res.status(400).json({ error: "Payload messages tidak valid" });
      return;
    }
    const model = process.env.GEMINI_MODEL;

    const contents = messages.map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: String(m.content || "") }],
    }));

    const url = `https://generativelanguage.googleapis.com/v1/models/${model}:generateContent?key=${key}`;

    const send = async () => {
      const r = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents }),
      });
      const bodyText = await r.text();
      let data = {};
      try {
        data = bodyText ? JSON.parse(bodyText) : {};
      } catch (_) {
        data = { error: { message: "Invalid JSON", body: bodyText } };
      }
      return { r, data };
    };

    let { r, data } = await send();
    if (r.status === 429) {
      await new Promise((resolve) => setTimeout(resolve, 800));
      ({ r, data } = await send());
    }

    if (!r.ok || data?.error) {
      const msg = data?.error?.message || "Gagal memproses";
      res.status(r.status || 500).json({ error: msg });
      return;
    }

    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    res.json({ content: text });
  } catch (e) {
    console.error("Error:", e);
    res.status(500).json({ error: "Terjadi kesalahan", detail: String(e) });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});
