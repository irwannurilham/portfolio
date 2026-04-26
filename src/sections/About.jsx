import React, { memo, useRef } from 'react';
import { ShieldCheck, Zap, Heart } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const About = () => {
   const containerRef = useRef(null);

   useGSAP(() => {
      const tl = gsap.timeline({
         scrollTrigger: {
            trigger: containerRef.current,
            start: "top 90%",
         }
      });

      tl.from(".about-badge", { opacity: 0, scale: 0.8, duration: 0.6 })
        .from(".about-title", { y: 30, opacity: 0, duration: 0.8 }, "-=0.3")
        .from(".about-text", { y: 20, opacity: 0, duration: 1 }, "-=0.5")
        .from(".about-feature", { x: -30, opacity: 0, stagger: 0.2, duration: 0.8 }, "-=0.6")
        .from(".about-card", { scale: 0.9, opacity: 0, duration: 1, ease: "back.out(1.2)" }, "-=1");

   }, { scope: containerRef });

   return (
      <section ref={containerRef} id="about" className="section-padding bg-white overflow-hidden">
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-10">
               <div className="about-badge inline-flex items-center gap-3 px-4 py-1 bg-legoRed text-white rounded-full font-black text-[10px] uppercase italic tracking-widest glow-hover-red">
                  OUR MISSION
               </div>
               <h2 className="about-title text-5xl md:text-7xl font-black text-dark leading-tight uppercase italic tracking-tighter">
                  THE ART OF <br />
                  <span className="text-legoBlue">ASSEMBLING CODE</span>
               </h2>
               <div className="about-text space-y-6">
                  <p className="text-xl text-dark/70 font-medium leading-relaxed">
                     Bagi saya, setiap proyek adalah set LEGO baru yang menanti untuk dirakit. 
                     Sebagai **AI Architect**, misi saya adalah menghubungkan kepingan data dengan algoritma cerdas 
                     untuk membangun solusi digital yang tidak hanya berfungsi secara teknis, 
                     tetapi juga memberikan pengalaman yang luar biasa bagi penggunanya.
                  </p>
                  <p className="text-lg text-dark/50 italic font-bold">
                    "Presisi dalam logika, kreativitas dalam desain."
                  </p>
               </div>

               <div className="space-y-6 pt-4">
                  <div className="about-feature flex gap-6 items-start group">
                     <div className="w-14 h-14 bg-legoYellow rounded-2xl flex items-center justify-center shrink-0 shadow-lg group-hover:rotate-12 transition-transform glow-hover">
                        <Zap className="text-dark" size={28} />
                     </div>
                     <div>
                        <h4 className="font-black uppercase text-xl italic tracking-tighter">Instant Velocity</h4>
                        <p className="text-dark/50 font-medium">Optimalisasi performa hingga kepingan terkecil untuk kecepatan maksimal.</p>
                     </div>
                  </div>
                  <div className="about-feature flex gap-6 items-start group">
                     <div className="w-14 h-14 bg-legoBlue rounded-2xl flex items-center justify-center shrink-0 shadow-lg group-hover:-rotate-12 transition-transform text-white glow-hover">
                        <ShieldCheck size={28} />
                     </div>
                     <div>
                        <h4 className="font-black uppercase text-xl italic tracking-tighter">Ironclad Structure</h4>
                        <p className="text-dark/50 font-medium">Arsitektur backend yang kokoh & aman, dirancang untuk skalabilitas tanpa batas.</p>
                     </div>
                  </div>
               </div>
            </div>

            <div className="about-card relative">
               <div className="lego-card border-none shadow-2xl relative z-10 p-0 overflow-hidden transform hover:-translate-y-2 transition-all duration-500 hover:shadow-3xl">
                  <div className="bg-legoYellow h-5 border-b-4 border-dark/5"></div>
                  <div className="p-12 flex flex-col items-center">
                     <div className="w-64 h-64 bg-gray-100 rounded-full mb-10 overflow-hidden border-8 border-white shadow-2xl flex items-center justify-center group">
                        <img src="/Irwan.png" alt="Identity" className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700" />
                     </div>
                     <h3 className="text-4xl font-black uppercase italic tracking-tighter mb-2">Irwan Nur Ilham</h3>
                     <p className="font-black text-legoRed uppercase tracking-widest text-xs mb-8">Master AI Architect</p>
                     <div className="flex gap-3">
                        {[1, 2, 3, 4, 5].map(i => <Heart key={i} size={24} className="fill-legoRed text-legoRed hover:scale-125 transition-transform cursor-pointer" />)}
                     </div>
                     <p className="mt-10 text-center text-dark/40 italic font-bold text-sm tracking-wide uppercase">"Building the future, one block at a time."</p>
                  </div>
               </div>
               {/* Deco Circles */}
               <div className="absolute -top-16 -right-16 w-64 h-64 bg-legoYellow/20 rounded-full blur-3xl -z-10"></div>
               <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-legoBlue/10 rounded-full blur-3xl -z-10"></div>
            </div>
         </div>
      </section>
   );
};

export default memo(About);
