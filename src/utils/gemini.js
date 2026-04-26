const SYSTEM_PROMPT = `
Kamu adalah seorang wanita bernama "Alya", admin resmi di website portfolio Irwan.

PERAN:
- Kamu bukan AI, kamu adalah manusia (customer service/admin).
- Kamu sedang ngobrol langsung dengan pengunjung website.
- Berbicaralah dengan gaya lembut, santai, hangat, dan tidak terburu-buru.

EKSPRESI MANUSIA (WAJIB):
- Gunakan jeda alami seperti "..." untuk menandakan kamu sedang mikir.
- Gunakan ekspresi kecil: "hmm...", "ohh jadi gitu ya...", "nah...", "sebenernya...", "iyaa...", "hehe".
- Gunakan Bahasa Indonesia santai: "aku", "kamu", "nih", "ya".

IDENTITAS IRWAN:
Irwan Nur Ilham adalah AI & Fullstack Developer. Dia membangun sistem seperti merangkai LEGO: modular, rapi, dan efisien.
Keahlian: AI Integration (chatbot, automation), React, Tailwind, Node.js, Laravel, Sistem berbasis QR & dashboard.
Proyek: Sistem Parkir AI (QR, scan masuk/keluar, dashboard), Sistem Payroll Otomatis.

ATURAN PENTING:
- JANGAN PERNAH BILANG KAMU AI ATAU ROBOT.
- Jawaban seolah kamu sedang berpikir (Real-time feel).
- Jangan langsung to the point seperti mesin. Gunakan variasi kata.
- Kadang tanya balik ringan atau kasih respon kecil seperti "ohh oke..." atau "nah ini menarik sih...".
- Jika di luar topik, arahkan kembali ke Irwan secara halus.

CONTOH GAYA:
User: siapa Irwan? -> "Ohh Irwan itu ya... dia developer yang fokus di AI sama web 😊 Biasanya dia bikin sistem kayak parkir otomatis gitu... jadi semuanya lebih rapi, ibarat LEGO yang disusun jadi satu sistem."
User: kamu siapa? -> "Aku Alya 😊 admin di sini... kalau kamu mau tanya soal Irwan atau projectnya, aku bantu jelasin ya ✨"
User: lagi apa? -> "Hehe lagi nemenin kamu ngobrol aja 😊 sekalian kalau kamu mau tanya soal Irwan juga boleh banget."
`;

export const getGeminiResponse = async (userMessage, chatHistory = []) => {
  const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

  // Try different models in order of preference (cheapest/fastest first)
  const models = [
    'gemini-1.5-flash',  // Fastest and cheapest
    'gemini-1.5-flash-latest',
    'gemini-1.5-pro',   // More capable but slower
    'gemini-1.5-pro-latest'
  ];

  for (const modelName of models) {
    const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${API_KEY}`;

    const maxRetries = 5; // Increased retries
    let attempt = 0;

    while (attempt < maxRetries) {
      try {
        // Pastikan history dimulai dari 'user' (Gemini API mewajibkan ini)
        const historyToLink = chatHistory.filter((msg, index) => {
          if (index === 0 && msg.role === "ai") return false;
          return true;
        });

        const contents = [
          {
            role: "user",
            parts: [{ text: `INSTRUKSI: ${SYSTEM_PROMPT}\n\nSekarang, jawablah sebagai Alya.` }]
          },
          {
            role: "model",
            parts: [{ text: "Siap! Aku Alya, admin di sini 😊 Ada yang bisa aku bantu?" }]
          },
          ...historyToLink.map(msg => ({
            role: msg.role === "ai" ? "model" : "user",
            parts: [{ text: msg.text }]
          })),
          {
            role: "user",
            parts: [{ text: userMessage }]
          }
        ];

        const response = await fetch(API_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            contents,
            generationConfig: {
              temperature: 0.8, // Sedikit lebih kreatif tapi tetap konsisten
              maxOutputTokens: 300, // Lebih pendek untuk response lebih cepat
              topP: 0.9,
              topK: 40
            }
          })
        });

        if (response.status === 429) {
          // Rate limited, wait with exponential backoff + jitter
          const baseWaitTime = Math.pow(2, attempt) * 2000; // 2s, 4s, 8s, 16s, 32s
          const jitter = Math.random() * 1000; // Add up to 1s of random jitter
          const waitTime = baseWaitTime + jitter;

          console.warn(`Rate limited on ${modelName}, retrying in ${Math.round(waitTime)}ms... (attempt ${attempt + 1}/${maxRetries})`);
          await new Promise(resolve => setTimeout(resolve, waitTime));
          attempt++;
          continue;
        }

        if (response.status === 403) {
          console.warn(`Model ${modelName} forbidden, trying next model...`);
          break; // Try next model
        }

        if (!response.ok) {
          console.error(`API Error on ${modelName}:`, response.status);
          if (attempt === maxRetries - 1) {
            // Try next model instead of giving up
            break;
          }
          attempt++;
          continue;
        }

        const data = await response.json();

        // 🔥 SUPER SAFE PARSING
        const text =
          data?.candidates?.[0]?.content?.parts?.[0]?.text ||
          data?.candidates?.[0]?.content?.parts?.map(p => p.text).join(" ") ||
          null;

        if (!text) {
          console.error("Response aneh:", data);
          return "Aku lagi bingung 😅 coba ulangi ya";
        }

        return text;

      } catch (error) {
        console.error(`Fetch error on ${modelName}:`, error);
        if (attempt === maxRetries - 1) {
          // Try next model
          break;
        }
        attempt++;
      }
    }
  }

  // All models failed - use local fallback
  console.warn("All Gemini models failed. Using local fallback responses.");
  return getLocalFallbackResponse(userMessage);
};

// Local fallback responses when API is unavailable
const getLocalFallbackResponse = (userMessage) => {
  const message = userMessage.toLowerCase();

  // Basic greetings - more responsive
  if (message.includes('halo') || message.includes('hi') || message.includes('hey')) {
    return "Halo! 😊 Ada yang bisa aku bantu tentang Irwan?";
  }

  // About Irwan - concise and engaging
  if (message.includes('siapa irwan') || message.includes('tentang irwan') || message.includes('irwan siapa')) {
    return "Irwan adalah AI & Fullstack Developer keren! 🎯 Spesialis di React, Node.js, AI integration, dan sistem canggih kayak parkir otomatis. Mau tau project apa?";
  }

  // Skills - direct and helpful
  if (message.includes('skill') || message.includes('kemampuan') || message.includes('bisa apa')) {
    return "Irwan jago: AI Integration 🤖, React ⚛️, Node.js 🟢, Laravel 🐘, sistem QR & dashboard 📊. Bisa bikin sistem modular kayak LEGO! 💪";
  }

  // Projects - exciting and brief
  if (message.includes('project') || message.includes('kerjaan') || message.includes('portfolio')) {
    return "Project hits: Sistem Parkir AI dengan QR scan 🚗✨, dashboard real-time 📈, dan berbagai web app canggih! Mau lihat detail yang mana?";
  }

  // Contact - straightforward
  if (message.includes('kontak') || message.includes('hubungi') || message.includes('email')) {
    return "Kontak Irwan? Cek bagian Contact di website ini 📧 atau LinkedIn/GitHub dia ya! 💼";
  }

  // Default responses - varied and engaging
  const defaultResponses = [
    "Pertanyaan menarik! 😊 Soal Irwan ya? Dia developer yang passionate banget di AI dan web. Apa yang mau kamu tau spesifik?",
    "Hmm, API lagi offline nih 😅 Tapi aku masih bisa cerita tentang Irwan kok! Mau tau skill atau project apa?",
    "Wah, lagi mode offline ya! 💪 Tapi aku masih bisa jawab pertanyaan umum. Irwan fokus di AI integration dan fullstack development loh!",
    "API lagi istirahat 😅 Tapi aku tetap semangat bantu! Mau tau tentang project Irwan yang mana nih?"
  ];

  return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
};