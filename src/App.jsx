import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import DashboardPreview from './sections/DashboardPreview';
import Contact from './sections/Contact';
import AIChatbot from './components/AIChatbot';
import { Sparkles, Play } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ELEVENLABS_VOICE_ID = import.meta.env.VITE_ELEVENLABS_VOICE_ID || 'EXAVITQu4vr4xnSDxMaL';
const ELEVENLABS_API_KEY = import.meta.env.VITE_ELEVENLABS_API_KEY;

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [hasStarted, setHasStarted] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    if (!showSplash) {
      ScrollTrigger.refresh();
    }
  }, [showSplash]);

  // 🔊 ELEVENLABS PREMIUM VOICE LOGIC
  const playGreeting = useCallback(async () => {
    const text = 'HAI MY FRIEND...... aku asisten Irwan. Senang banget kamu datang ke website ini. Yuk kita jelajahi bersama.';
    setIsSpeaking(true);

    try {
      if (!ELEVENLABS_API_KEY) {
        throw new Error('ElevenLabs API key belum diatur.');
      }

      const response = await fetch(
        `https://api.elevenlabs.io/v1/text-to-speech/${ELEVENLABS_VOICE_ID}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'xi-api-key': ELEVENLABS_API_KEY,
          },
          body: JSON.stringify({
            text,
            model_id: 'eleven_multilingual_v2',
            voice_settings: {
              stability: 0.5,
              similarity_boost: 0.75,
            },
          }),
        }
      );

      if (!response.ok) {
        throw new Error('ElevenLabs API Error');
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);

      await audio.play();
      audio.onended = () => {
        setIsSpeaking(false);
        setTimeout(() => {
          setShowSplash(false);
          ScrollTrigger.refresh();
        }, 800);
      };
    } catch (err) {
      console.warn('ElevenLabs gagal, menggunakan fallback browser...', err);
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'id-ID';
      utterance.rate = 0.9;
      utterance.pitch = 1.1;

      utterance.onend = () => {
        setIsSpeaking(false);
        setTimeout(() => {
          setShowSplash(false);
          ScrollTrigger.refresh();
        }, 800);
      };

      window.speechSynthesis.speak(utterance);
    }
  }, []);

  const handleStart = () => {
    setHasStarted(true);
    playGreeting();
  };

  return (
    <div className="relative min-h-screen bg-white text-dark selection:bg-legoYellow/30 scroll-smooth lego-pattern">

      {/* PREMIUM SPLASH SCREEN */}
      <AnimatePresence>
        {showSplash && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1000] bg-legoYellow flex flex-col items-center justify-center p-6 text-center"
          >
            {!hasStarted ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="space-y-8"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleStart}
                  className="bg-white p-16 rounded-[60px] shadow-[0_25px_0_#d9b500] border-4 border-white flex flex-col items-center gap-6 group"
                >
                  <div className="w-28 h-28 bg-legoRed rounded-[32px] flex items-center justify-center text-white shadow-2xl group-hover:scale-110 transition-transform">
                    <Play fill="white" size={56} className="ml-2" />
                  </div>
                  <div className="space-y-3">
                    <h2 className="text-4xl font-black uppercase italic tracking-tighter text-dark">Masuk Galeri</h2>
                    <p className="text-dark/40 font-bold uppercase tracking-widest text-xs">Aktifkan Suara ElevenLabs AI</p>
                  </div>
                </motion.button>
              </motion.div>
            ) : (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-white p-14 rounded-[56px] shadow-[0_25px_0_#d9b500] border-4 border-dark/5 max-w-xl relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-2 bg-legoBlue/20">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 7 }}
                    className="h-full bg-legoBlue shadow-[0_0_15px_#006CB7]"
                  />
                </div>

                <div className="w-28 h-28 bg-legoRed rounded-[32px] mx-auto mb-10 flex items-center justify-center shadow-xl">
                  <Sparkles className="text-white w-14 h-14" />
                </div>

                <h1 className="text-5xl font-black uppercase italic tracking-tighter mb-6 text-dark leading-none">
                  Lego Assistant <span className="text-legoBlue">Irwan</span>
                </h1>

                <p className="text-2xl font-bold text-dark/70 leading-relaxed italic">
                  "HAI MY FRIEND...... aku asisten Irwan. Senang banget kamu datang ke website ini. Yuk kita jelajahi bersama."
                </p>
                {isSpeaking && (
                  <div className="flex justify-center gap-3 mt-8">
                    <span className="w-3 h-3 bg-legoBlue rounded-full animate-bounce"></span>
                    <span className="w-3 h-3 bg-legoRed rounded-full animate-bounce [animation-delay:0.2s]"></span>
                    <span className="w-3 h-3 bg-legoYellow rounded-full animate-bounce [animation-delay:0.4s]"></span>
                  </div>
                )}
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <Navbar />

      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <DashboardPreview />
        <Contact />
      </main>

      <AIChatbot />
    </div>
  );
}

export default App;