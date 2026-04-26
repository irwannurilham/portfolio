import React, { useState, memo, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, X, User, MessageCircle } from 'lucide-react';
import { useChatbot } from '../hooks/useChatbot';
import gsap from 'gsap';

const ChatMessage = memo(({ chat }) => (
  <motion.div
    initial={{ opacity: 0, x: chat.role === 'user' ? 20 : -20 }}
    animate={{ opacity: 1, x: 0 }}
    className={`flex ${chat.role === 'user' ? 'justify-end' : 'justify-start'}`}
  >
    <div className={`max-w-[85%] p-4 rounded-3xl text-sm font-bold shadow-sm whitespace-pre-wrap ${chat.role === 'user'
        ? 'bg-legoBlue text-white rounded-tr-none'
        : 'bg-white border-2 border-gray-100 text-dark rounded-tl-none'
      }`}>
      {chat.text}
    </div>
  </motion.div>
));

const AIChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const { messages, isTyping, sendMessage, scrollRef } = useChatbot();
  const chatWindowRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      gsap.fromTo(chatWindowRef.current,
        { opacity: 0, scale: 0.8, y: 50 },
        { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: "back.out(1.7)" }
      );
    }
  }, [isOpen]);

  const handleSend = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      sendMessage(inputValue);
      setInputValue('');
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[120]">
      {isOpen && (
        <div
          ref={chatWindowRef}
          className="mb-6 w-[350px] md:w-[400px] h-[550px] bg-white rounded-[40px] shadow-2xl flex flex-col overflow-hidden border-4 border-legoYellow"
        >
          {/* Header */}
          <div className="p-6 bg-legoYellow flex items-center justify-between border-b-4 border-dark/5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-legoRed flex items-center justify-center shadow-md">
                <User className="text-white w-7 h-7" />
              </div>
              <div>
                <h4 className="font-black italic uppercase tracking-tighter text-dark leading-tight">Admin Alya</h4>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-legoGreen"></span>
                  <span className="text-[10px] font-black uppercase tracking-widest text-dark/40">ONLINE</span>
                </div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-dark/10">
              <X size={20} />
            </button>
          </div>

          {/* Chat Body */}
          <div ref={scrollRef} className="flex-1 p-6 overflow-y-auto bg-[#fafafa] space-y-4 no-scrollbar">
            {messages.map((chat) => (
              <ChatMessage key={chat.id} chat={chat} />
            ))}
            {isTyping && (
              <div className="flex gap-2 p-3 bg-white border-2 border-gray-100 rounded-2xl w-fit">
                <div className="w-2 h-2 bg-legoBlue rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-legoBlue rounded-full animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-2 h-2 bg-legoBlue rounded-full animate-bounce [animation-delay:0.4s]"></div>
              </div>
            )}
          </div>

          {/* Input Footer */}
          <div className="p-6 bg-white border-t-2 border-gray-100">
            <form onSubmit={handleSend} className="relative">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ketik pesan Anda..."
                className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl py-4 px-6 text-sm font-bold focus:outline-none focus:border-legoBlue transition-all pr-14"
              />
              <button
                type="submit"
                disabled={isTyping}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-legoRed text-white rounded-xl flex items-center justify-center hover:bg-legoRed/80 disabled:opacity-50"
              >
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        onMouseEnter={(e) => gsap.to(e.currentTarget, { scale: 1.1, duration: 0.3 })}
        onMouseLeave={(e) => gsap.to(e.currentTarget, { scale: 1, duration: 0.3 })}
        className="w-16 h-16 bg-legoYellow rounded-3xl flex items-center justify-center shadow-[0_6px_0_#d9b500] border-2 border-white/50 text-dark"
      >
        {isOpen ? <X size={28} /> : <MessageCircle size={28} />}
      </button>
    </div>
  );
};

export default memo(AIChatbot);
