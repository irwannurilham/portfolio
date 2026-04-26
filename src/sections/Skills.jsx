import React, { useEffect, useState, memo, useRef } from 'react';
import { Brain, Globe, Database, Code, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const Counter = memo(({ value }) => {
  const [count, setCount] = useState(0);
  const countRef = useRef({ val: 0 });

  useGSAP(() => {
    gsap.to(countRef.current, {
      val: value,
      duration: 3,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".stat-value",
        start: "top 90%",
      },
      onUpdate: () => {
        setCount(Math.floor(countRef.current.val));
      }
    });
  }, [value]);

  return <span className="stat-value">{count.toLocaleString()}</span>;
});

const Skills = () => {
  const containerRef = useRef(null);
  const skills = [
    { name: "AI ARCHITECTURE", level: 95, color: "bg-legoRed" },
    { name: "FRONTEND SYSTEMS", level: 92, color: "bg-legoYellow" },
    { name: "BACKEND LOGIC", level: 88, color: "bg-legoBlue" },
    { name: "UI/UX ENGINEERING", level: 90, color: "bg-legoGreen" },
    { name: "NEURAL NETWORKS", level: 85, color: "bg-dark" },
  ];

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 90%",
      }
    });

    tl.from(".skills-header", { y: 30, opacity: 0, duration: 1 })
      .from(".skill-plate", {
        x: -50,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out"
      }, "-=0.5")
      .from(".stat-card", {
        scale: 0.8,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "back.out(1.7)"
      }, "-=0.8");

    // Skill bar fill animation
    gsap.from(".skill-bar", {
      scrollTrigger: {
        trigger: ".skill-container",
        start: "top 70%",
      },
      width: 0,
      duration: 2,
      stagger: 0.15,
      ease: "power4.out"
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} id="skills" className="section-padding bg-white overflow-hidden">
      <div className="skills-header text-center mb-24">
         <div className="flex justify-center mb-6">
            <Sparkles className="text-legoYellow w-10 h-10" />
         </div>
         <h2 className="title-lego italic tracking-tighter mb-4">
            MASTER <span className="text-legoBlue">SKILLS</span>
         </h2>
         <p className="text-dark/30 font-black uppercase text-xs tracking-[0.4em]">Professional Developer Certification - Level 99</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
        {/* Skills Bars like Lego Plates */}
        <div className="skill-container space-y-12">
          {skills.map((skill, index) => (
            <div key={index} className="skill-plate group cursor-pointer">
              <div className="flex justify-between items-end mb-4 px-2">
                <span className="font-black uppercase italic tracking-tighter text-2xl group-hover:text-legoRed transition-colors">{skill.name}</span>
                <span className="font-black text-legoRed text-xl">{skill.level}%</span>
              </div>
              <div className="h-12 w-full bg-gray-50 rounded-2xl overflow-hidden flex border-4 border-dark/5 shadow-inner transition-all group-hover:scale-[1.02] group-hover:shadow-lg">
                <div
                  style={{ width: `${skill.level}%` }}
                  className={`skill-bar h-full ${skill.color} relative font-black text-white flex items-center justify-end px-6 overflow-hidden`}
                >
                   {/* Lego Stud Pattern on Progress Bar */}
                   <div className="absolute inset-0 opacity-20 pointer-events-none" 
                        style={{ backgroundSize: '14px 14px', backgroundImage: 'radial-gradient(circle, white 40%, transparent 40%)' }}></div>
                   <span className="relative z-10 text-[10px] italic tracking-widest font-black">MASTERED</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="stat-grid grid grid-cols-1 sm:grid-cols-2 gap-10">
           <StatCard label="AI Code Lines" value={150000} icon={<Brain size={32} />} color="text-legoRed" />
           <StatCard label="Global Clients" value={54} icon={<Globe size={32} />} color="text-legoBlue" />
           <StatCard label="Coffee Bricks" value={3200} icon={<Code size={32} />} color="text-legoGreen" />
           <StatCard label="System Success" value={99} suffix="%" icon={<Database size={32} />} color="text-legoYellow" />
        </div>
      </div>
    </section>
  );
};

const StatCard = ({ label, value, icon, color = "text-legoYellow", suffix = "+" }) => (
  <div className="stat-card lego-card text-center flex flex-col items-center justify-center border-4 border-gray-100 shadow-none hover:border-legoYellow hover:-translate-y-2 transition-all duration-500 glow-hover bg-gray-50/30">
     <div className={`${color} mb-6 transform scale-125`}>{icon}</div>
     <div className="text-5xl font-black italic text-dark mb-3">
       <Counter value={value} />{suffix}
     </div>
     <p className="text-[10px] font-black uppercase text-dark/30 tracking-[0.2em]">{label}</p>
  </div>
)

export default memo(Skills);
