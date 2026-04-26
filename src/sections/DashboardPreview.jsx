import React, { memo, useRef } from 'react';
import { Layout, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import CodeTyping from '../components/CodeTyping';

const DashboardPreview = () => {
  const containerRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 90%",
      }
    });

    tl.from(".dashboard-header", { y: 30, opacity: 0, duration: 1 })
      .from(".dashboard-window", {
        y: 100,
        opacity: 0,
        scale: 0.9,
        duration: 1.5,
        ease: "power4.out"
      }, "-=0.5")
      .from(".dashboard-badge", {
        x: 50,
        opacity: 0,
        duration: 1,
        ease: "back.out(1.7)"
      }, "-=1");

    // Floating animation for badge
    gsap.to(".dashboard-badge", {
      y: -15,
      duration: 2.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="section-padding bg-[#f0f2f5] overflow-hidden">
      <div className="dashboard-header text-center mb-24">
        <div className="inline-flex items-center gap-3 mb-6 bg-legoRed py-2 px-6 text-white rounded-full font-black text-[10px] uppercase italic tracking-[0.2em] shadow-lg glow-hover">
          <Sparkles size={14} />
          SYSTEM TERMINAL
        </div>
        <h2 className="title-lego italic tracking-tighter mb-8">
          DIGITAL <span className="text-legoRed">ENGINEERING</span>
        </h2>
        <p className="text-dark/60 max-w-2xl mx-auto font-medium text-lg leading-relaxed">
          Setiap algoritma adalah susunan kepingan logika yang presisi. 
          Irwan menulis kode yang tidak hanya berjalan, tapi bercerita tentang kualitas.
        </p>
      </div>

      <div className="relative mx-auto max-w-5xl">
        <div className="dashboard-window bg-[#0d1117] rounded-[40px] p-2 shadow-[0_50px_100px_rgba(0,0,0,0.2)] border-8 border-dark group overflow-hidden">
          <div className="flex justify-between items-center py-4 px-8 border-b border-white/5">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-legoRed shadow-inner"></div>
              <div className="w-3 h-3 rounded-full bg-legoYellow shadow-inner"></div>
              <div className="w-3 h-3 rounded-full bg-legoGreen shadow-inner"></div>
            </div>
            <span className="text-[10px] font-black uppercase text-white/20 italic tracking-[0.3em]">irwan_system_main.sh</span>
          </div>
          <div className="relative h-[400px] bg-[#0d1117] flex items-center justify-center">
            <CodeTyping />
          </div>
        </div>

        {/* Floating Dashboard Badge */}
        <div className="dashboard-badge absolute -bottom-12 -right-12 w-48 h-48 bg-legoYellow text-dark p-8 rounded-[40px] shadow-2xl hidden md:flex flex-col justify-center items-center font-black italic border-4 border-white glow-hover cursor-pointer transform hover:rotate-6 transition-all">
          <div className="w-16 h-16 bg-white/50 rounded-2xl flex items-center justify-center mb-4">
             <Layout size={32} />
          </div>
          <span className="text-sm tracking-tighter text-center leading-tight">LIVE<br/>DASHBOARD</span>
        </div>
      </div>
    </section>
  );
};

export default memo(DashboardPreview);
