import React, { memo, useRef } from 'react';
import { ExternalLink, Github, Box, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const Projects = () => {
  const containerRef = useRef(null);
  const projects = [
    {
      title: "Sistem Parkir QR Code",
      description: "Solusi parkir otomatis eksklusif. Validasi kendaraan seketika dengan sistem deteksi objek AI.",
      tags: ["AI OCR", "Node.js", "React"],
      image: "/lego-parking.png",
      link: "#",
      github: "#",
      price: "VERIFIED",
      color: "border-legoRed"
    },
    {
      title: "Sistem Gaji Otomatis",
      description: "Manajemen keuangan kantor dalam gaya visual LEGO yang intuitif. Menghitung gaji dalam hitungan detik.",
      tags: ["Financial AI", "Next.js", "Analytics"],
      image: "/lego-payroll.png",
      link: "#",
      github: "#",
      price: "PREMIUM",
      color: "border-legoBlue"
    }
  ];

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 95%",
        toggleActions: "play none none none"
      }
    });

    tl.fromTo(".project-header", 
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power2.out" }
    )
    .fromTo(".project-card",
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: "power4.out" },
      "-=0.5"
    );
  }, { scope: containerRef });

  return (
    <section ref={containerRef} id="projects" className="section-padding bg-[#f9f9f9]">
      <div className="project-header flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
        <div>
          <div className="inline-flex items-center gap-3 mb-6">
             <div className="w-12 h-3 bg-legoRed rounded-full shadow-lg"></div>
             <span className="text-[10px] font-black uppercase text-dark/40 tracking-[0.3em]">Master Collector Series</span>
          </div>
          <h2 className="title-lego italic tracking-tighter">
            THE <span className="text-legoRed">SHOWCASE</span>
          </h2>
        </div>
        <button className="animated-underline text-legoBlue font-black uppercase italic text-sm tracking-widest pb-2">
          View All Digital Sets
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {projects.map((project, index) => (
          <div
            key={index}
            className={`project-card group flex flex-col bg-white rounded-[40px] overflow-hidden border-4 border-transparent hover:border-legoYellow transition-all duration-700 hover:shadow-[0_40px_80px_rgba(0,0,0,0.08)]`}
            onMouseEnter={(e) => {
              gsap.to(e.currentTarget.querySelector('.project-img'), { scale: 1.1, duration: 0.8, ease: "power2.out" });
            }}
            onMouseLeave={(e) => {
              gsap.to(e.currentTarget.querySelector('.project-img'), { scale: 1, duration: 0.8, ease: "power2.out" });
            }}
          >
            {/* Card Visual Content */}
            <div className="relative aspect-[16/10] bg-gray-50 flex items-center justify-center p-12">
               <img 
                src={project.image} 
                alt={project.title}
                className="project-img w-full h-full object-contain transition-transform"
              />
              <div className="absolute top-8 left-8">
                 <span className="px-4 py-1.5 bg-legoRed text-white font-black text-[10px] uppercase italic tracking-widest rounded-lg shadow-lg">
                    LIMITED RELEASE
                 </span>
              </div>
              <div className="absolute top-8 right-8">
                 <div className="w-12 h-12 bg-white/80 backdrop-blur-md shadow-xl rounded-2xl flex items-center justify-center text-legoBlue">
                    <Sparkles size={24} />
                 </div>
              </div>
            </div>

            <div className="p-10 flex-1 flex flex-col bg-white">
              <div className="flex justify-between items-start mb-6">
                 <h3 className="text-3xl font-black uppercase italic tracking-tighter group-hover:text-legoBlue transition-colors leading-none">
                    {project.title}
                 </h3>
                 <span className="text-legoGreen font-black text-xs uppercase tracking-widest bg-legoGreen/5 px-3 py-1 rounded-full">{project.price}</span>
              </div>
              
              <p className="text-dark/60 font-medium leading-relaxed mb-10 text-lg">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-3 mb-10">
                 {project.tags.map(tag => (
                   <span key={tag} className="px-4 py-2 bg-gray-50 border border-dark/5 text-[10px] font-black uppercase tracking-widest rounded-xl text-dark/40 group-hover:bg-legoYellow/10 group-hover:text-legoYellow transition-colors">
                     {tag}
                   </span>
                 ))}
              </div>

              <div className="flex gap-6 mt-auto">
                 <button className="btn-lego flex-1 py-5 text-sm uppercase italic tracking-widest glow-hover">
                   BUILD NOW
                 </button>
                 <div className="flex gap-3">
                    <a href={project.github} className="w-14 h-14 flex items-center justify-center bg-gray-50 rounded-2xl text-dark/30 hover:text-legoRed hover:bg-legoRed/5 transition-all">
                       <Github size={24} />
                    </a>
                    <a href={project.link} className="w-14 h-14 flex items-center justify-center bg-gray-50 rounded-2xl text-dark/30 hover:text-legoBlue hover:bg-legoBlue/5 transition-all">
                       <ExternalLink size={24} />
                    </a>
                 </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default memo(Projects);
