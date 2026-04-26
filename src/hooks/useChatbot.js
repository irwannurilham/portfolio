import { useState, useRef, useEffect, useCallback } from "react";
import { getGeminiResponse } from "../utils/gemini";

const MAX_HISTORY = 10;
const MIN_REQUEST_INTERVAL = 3000; // Minimum 3 seconds between requests

export const useChatbot = () => {
  const [messages, setMessages] = useState([
    { id: 1, role: "ai", text: "Halo! Aku Alya, admin di sini 👋 Ada yang bisa aku bantu?" }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);
  const lastRequestTime = useRef(0);

  const scrollToBottom = useCallback(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, scrollToBottom]);

  // 🔊 TEXT TO SPEECH (ElevenLabs via fetch langsung)
  const speak = async (text) => {
    try {
      const API_KEY = import.meta.env.VITE_ELEVENLABS_API_KEY;
      
      if (!API_KEY || API_KEY === 'YOUR_ELEVENLABS_API_KEY_HERE') {
        console.warn("ElevenLabs API Key belum diisi. Suara Alya dinonaktifkan sementara.");
        return;
      }

      const res = await fetch(
        "https://api.elevenlabs.io/v1/text-to-speech/EXAVITQu4vr4xnSDxMaL",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "xi-api-key": API_KEY
          },
          body: JSON.stringify({
            text,
            model_id: "eleven_multilingual_v2"
          })
        }
      );

      if (res.status === 401) {
        console.warn("ElevenLabs API Key invalid. Suara Alya dinonaktifkan sementara.");
        return;
      }

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      audio.play();
    } catch (err) {
      console.log("TTS error:", err);
    }
  };

  // ✨ TYPING EFFECT - Lebih Cepat & Natural
  const typeText = (fullText, callback) => {
    let i = 0;
    let current = "";

    // Mulai request TTS segera, agar audio bisa mulai bersamaan dengan teks
    speak(fullText).catch(() => {
      // ignore TTS error karena typing tetap berjalan
    });

    // Speed yang bervariasi untuk feel lebih natural
    const getTypingSpeed = () => {
      // Lebih cepat untuk karakter umum, lebih lambat untuk tanda baca
      const char = fullText[i];
      if (char === ' ' || char === ',') return 20;  // Sedikit pause di spasi/koma
      if (char === '.' || char === '!' || char === '?') return 150; // Pause lebih lama di akhir kalimat
      if (char === '…' || char === '😊' || char === '😅') return 100; // Pause di emoji
      return 8; // Speed normal yang lebih cepat (dari 15ms jadi 8ms)
    };

    const interval = setInterval(() => {
      current += fullText[i];
      i++;

      callback(current);

      if (i >= fullText.length) {
        clearInterval(interval);
      }
    }, getTypingSpeed());
  };

  const sendMessage = async (text) => {
    if (!text.trim()) return;

    // Throttling: prevent requests too close together
    const now = Date.now();
    const timeSinceLastRequest = now - lastRequestTime.current;
    if (timeSinceLastRequest < MIN_REQUEST_INTERVAL) {
      const remainingTime = MIN_REQUEST_INTERVAL - timeSinceLastRequest;

      // Show throttling message to user
      const throttleMsg = {
        id: Date.now(),
        role: "ai",
        text: `Wah, kamu kirim pesan terlalu cepat ya 😅 Tunggu ${Math.ceil(remainingTime / 1000)} detik lagi ya...`
      };
      setMessages(prev => [...prev, throttleMsg]);

      console.warn(`Request throttled. Waiting ${remainingTime}ms...`);
      await new Promise(resolve => setTimeout(resolve, remainingTime));
    }
    lastRequestTime.current = Date.now();

    const userMsg = { id: Date.now() + 1, role: "user", text };
    const updated = [...messages, userMsg].slice(-MAX_HISTORY);

    setMessages(updated);
    setIsTyping(true);

    // Tambah indikator "thinking" yang lebih engaging
    const thinkingMsg = {
      id: Date.now() + 2,
      role: "ai",
      text: "Hmm... lagi mikir ya 🤔"
    };
    setMessages(prev => [...prev, thinkingMsg]);

    try {
      const aiText = await getGeminiResponse(text, updated);

      // Ganti isi pesan thinking yang sama menjadi response teks
      setMessages(prev => prev.map(msg => {
        if (msg.id === thinkingMsg.id) {
          return { ...msg, text: "" };
        }
        return msg;
      }));

      // ✨ typing effect jalan di sini
      typeText(aiText, (typed) => {
        setMessages(prev => prev.map(msg => {
          if (msg.id === thinkingMsg.id) {
            return { ...msg, text: typed };
          }
          return msg;
        }));
      });

    } catch (err) {
      console.error(err);
      // Hapus pesan thinking dan tambah error message
      setMessages(prev => {
        const filtered = prev.filter(msg => msg.id !== thinkingMsg.id);
        return [...filtered, {
          id: Date.now() + 3,
          role: "ai",
          text: "Maaf ya, ada masalah dengan koneksi 😅 Coba lagi nanti ya!"
        }];
      });
    } finally {
      setIsTyping(false);
    }
  };

  return { messages, isTyping, sendMessage, scrollRef };
};