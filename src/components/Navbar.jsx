import React, { useState, useEffect, memo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navRef = useRef(null);
  const lastScrollY = useRef(0);

  useGSAP(() => {
    // Force visible and animate from top
    gsap.fromTo(navRef.current, 
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power4.out", delay: 1 }
    );
  }, { scope: navRef });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Beranda', href: '#home' },
    { name: 'Tentang', href: '#about' },
    { name: 'Proyek', href: '#projects' },
    { name: 'Keahlian', href: '#skills' },
    { name: 'Kontak', href: '#contact' },
  ];

  return (
    <nav ref={navRef} className="fixed top-0 left-0 w-full z-[100] transition-all duration-300">
      {/* Black Top Bar */}
      <div className="bg-black py-1 px-6 flex justify-between items-center text-[10px] text-white/70 font-bold uppercase tracking-widest hidden md:flex">
        <span>Layanan Gratis Pengiriman untuk Proyek AI Spesifik*</span>
        <div className="flex gap-4">
          <span>Irwan Nur Ilham Official</span>
          <span>ID-ID</span>
        </div>
      </div>

      {/* Main Yellow Bar */}
      <div className={`bg-[#FFCF00] py-0 px-0 flex justify-between items-center transition-all border-b border-black/5 ${isScrolled ? 'h-16' : 'h-20'}`}>
        <div className="flex items-center h-full">
          {/* Official Red Square Logo */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="h-full aspect-square bg-[#E3000B] flex items-center justify-center cursor-pointer shadow-lg z-20"
          >
            <div className="relative transform scale-150">
               <span className="text-white font-black text-[14px] italic tracking-tighter leading-none block select-none">LEGO</span>
               {/* Tiny dot effect for extra detail if needed */}
            </div>
          </motion.div>

          <div className="hidden lg:flex items-center h-full px-10 gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-black uppercase text-black hover:text-[#E3000B] transition-colors h-full flex items-center relative group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-1 bg-[#E3000B] transition-all group-hover:w-full"></span>
              </a>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-6 px-10">
          {/* Pill Shaped Search Bar */}
          <div className="hidden xl:flex items-center bg-white rounded-full px-6 py-2 border border-black/10 w-64 shadow-inner group focus-within:border-[#006CB7] transition-all">
             <div className="w-5 h-5 text-black/30 group-focus-within:text-[#006CB7]">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
             </div>
             <input type="text" placeholder="Search..." className="bg-transparent border-none focus:outline-none text-xs font-bold pl-3 w-full text-black placeholder:text-black/20" />
          </div>

          <div className="flex items-center gap-6">
             <div className="w-6 h-6 text-black cursor-pointer hover:text-[#E3000B] transition-colors">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M19 14c1.492-1.492 3-3 3-5.5A4.5 4.5 0 0 0 17.5 4c-1.05 0-2.127.42-3 1.235C13.627 4.42 12.55 4 11.5 4A4.5 4.5 0 0 0 7 8.5c0 2.5 1.508 4.008 3 5.5l7 7Z"/></svg>
             </div>
             <div className="w-6 h-6 text-black cursor-pointer hover:text-[#E3000B] transition-colors relative">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.56-7.43H5.12"/></svg>
                <span className="absolute -top-2 -right-2 w-4 h-4 bg-black text-white text-[8px] flex items-center justify-center rounded-full font-bold">0</span>
             </div>
             <button
               onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
               className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg hover:bg-black/5 transition-colors"
             >
               {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
             </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-white z-[110] md:hidden"
          >
            <div className="p-6 flex flex-col h-full">
              <div className="flex justify-between items-center mb-12">
                <div className="w-12 h-12 bg-legoRed rounded-xl flex items-center justify-center">
                  <span className="text-white font-black text-[10px] italic">LEGO</span>
                </div>
                <button onClick={() => setIsMobileMenuOpen(false)} className="w-10 h-10 border border-dark/10 rounded-full flex items-center justify-center">
                  <X />
                </button>
              </div>
              <div className="flex flex-col gap-6">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-2xl font-black uppercase text-dark border-b border-dark/5 pb-4"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
              <div className="mt-auto">
                <button className="btn-lego w-full">LOGIN MEMBER</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default memo(Navbar);
