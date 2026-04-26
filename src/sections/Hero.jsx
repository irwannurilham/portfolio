import React, { memo, useRef } from 'react';
import { ArrowRight, Star } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const Hero = () => {
  const containerRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

    // Cinematic Sequence
    tl.from(".hero-label", {
      y: -30,
      opacity: 0,
      duration: 1.2,
      delay: 0.5
    })
    .from(".hero-title-line", {
      y: 100,
      opacity: 0,
      duration: 1.5,
      stagger: 0.2,
      skewY: 7,
    }, "-=0.8")
    .from(".hero-subtitle", {
      y: 20,
      opacity: 0,
      duration: 1,
    }, "-=1")
    .from(".hero-description", {
      y: 20,
      opacity: 0,
      duration: 1,
    }, "-=0.8")
    .from(".hero-btn", {
      scale: 0.9,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: "back.out(1.7)"
    }, "-=0.6")
    .from(".hero-image-wrap", {
      x: 100,
      opacity: 0,
      duration: 1.5,
      ease: "power2.out"
    }, "-=1.5");

    // Floating animation for image
    gsap.to(".hero-image-floating", {
      y: -20,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

  }, { scope: containerRef });

  return (
    <section ref={containerRef} id="home" className="relative min-h-screen flex items-center justify-center pt-32 bg-white lego-pattern overflow-hidden">
      <div className="section-padding relative z-10 flex flex-col items-center text-center">

        <div className="hero-label inline-flex items-center gap-2 px-6 py-2 bg-legoBlue text-white rounded-lg font-black uppercase tracking-widest text-[10px] mb-10 shadow-lg glow-hover">
          <Star size={12} className="fill-white" />
          <span>EXCLUSIVE SET #2026 - AI ARCHITECT</span>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24 max-w-7xl mx-auto">
          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-6xl md:text-8xl font-black text-dark mb-6 leading-[0.9] uppercase italic tracking-tighter">
              <div className="overflow-hidden"><span className="hero-title-line block">IRWAN</span></div>
              <div className="overflow-hidden"><span className="hero-title-line block text-legoRed">NUR ILHAM</span></div>
            </h1>
            <p className="hero-subtitle text-2xl md:text-3xl font-black text-dark/80 mb-8 uppercase tracking-tight">
              Crafting <span className="text-legoBlue">Intelligent</span> Systems
            </p>
            <p className="hero-description text-lg md:text-xl text-dark/50 mb-12 max-w-xl mx-auto lg:mx-0 font-medium leading-relaxed">
              Membangun masa depan digital dengan kepingan kode AI yang presisi. 
              Arsitek sistem cerdas yang menggabungkan estetika & performa tinggi.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
              <button className="hero-btn btn-lego py-4 px-10 text-lg glow-hover group">
                START PROJECT
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="hero-btn btn-lego-red py-4 px-10 text-lg glow-hover-red">
                CONTACT ME
              </button>
            </div>
          </div>

          <div className="hero-image-wrap relative">
            <div className="hero-image-floating relative z-10 w-80 h-80 md:w-[500px] md:h-[500px] bg-legoYellow rounded-[60px] p-4 shadow-2xl border-4 border-dark/5 flex items-center justify-center overflow-hidden lego-studs">
              <img
                src="/Irwan.png"
                alt="Irwan Avatar"
                className="w-full h-full object-contain object-bottom"
              />
            </div>
            {/* Absolute Decorative Bricks with Parallax effect if possible, but keeping it simple for now */}
            <div className="absolute -top-12 -right-12 w-28 h-28 bg-legoRed rounded-3xl -z-10 shadow-2xl flex items-center justify-center transform rotate-12 lego-studs">
               <div className="grid grid-cols-2 gap-2 opacity-20">
                  {[1,2,3,4].map(i => <div key={i} className="w-4 h-4 bg-white rounded-full"></div>)}
               </div>
            </div>
            <div className="absolute -bottom-12 -left-12 w-36 h-36 bg-legoBlue rounded-3xl -z-10 shadow-2xl transform -rotate-12 lego-studs"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default memo(Hero);
