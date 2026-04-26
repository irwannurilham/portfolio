import React, { memo, useRef } from 'react';
import { Mail, Send, Github, Linkedin, Twitter, MapPin, Instagram } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const Contact = () => {
   const containerRef = useRef(null);

   useGSAP(() => {
      const tl = gsap.timeline({
         scrollTrigger: {
            trigger: containerRef.current,
            start: "top 90%",
         }
      });

      tl.from(".contact-header", { y: 30, opacity: 0, duration: 1 })
         .from(".contact-item", { x: -30, opacity: 0, stagger: 0.2, duration: 0.8 }, "-=0.5")
         .from(".contact-form-container", { x: 30, opacity: 0, duration: 1 }, "-=1");
   }, { scope: containerRef });

   return (
      <section ref={containerRef} id="contact" className="section-padding bg-white relative overflow-hidden">
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
            <div className="contact-left space-y-12">
               <div className="contact-header">
                  <h2 className="title-lego italic tracking-tighter mb-8 leading-tight">
                     READY TO <br />
                     <span className="text-legoRed">START BUILDING?</span>
                  </h2>
                  <p className="text-xl text-dark/70 font-medium leading-relaxed max-w-md">
                     Punya proyek besar yang ingin dirakit? Mari diskusikan bagaimana
                     kita dapat menyusun blok-blok kode menjadi kesuksesan digital Anda.
                  </p>
               </div>

               <div className="space-y-10">
                  <ContactItem
                     icon={<Mail size={28} />}
                     label="Direct Email"
                     value="wanz@gmail.com"
                     color="bg-legoYellow"
                  />
                  <ContactItem
                     icon={<MapPin size={28} />}
                     label="Current Base"
                     value="Bandung, Indonesia"
                     color="bg-legoRed"
                     isWhiteIcon
                  />

                  <div className="contact-item flex flex-wrap gap-6 pt-4">
                     {/* WhatsApp Link */}
                     <a
                        href="https://wa.me/6283131998526"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-16 h-16 bg-[#25D366] rounded-2xl flex items-center justify-center text-white shadow-lg hover:scale-110 transition-all group relative"
                     >
                        <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 .004 5.412.001 12.049a11.815 11.815 0 001.602 5.97L0 24l6.149-1.613a11.815 11.815 0 005.897 1.565h.005c6.636 0 12.048-5.414 12.051-12.05a11.79 11.79 0 00-3.483-8.512z" /></svg>
                        <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-[10px] font-black uppercase text-[#25D366] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">WhatsApp</span>
                     </a>

                     {/* Instagram Link */}
                     <a
                        href="https://instagram.com/xwnnzzzz"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-16 h-16 bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] rounded-2xl flex items-center justify-center text-white shadow-lg hover:scale-110 transition-all group relative"
                     >
                        <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                        <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-[10px] font-black uppercase text-[#ee2a7b] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Instagram</span>
                     </a>

                     {/* Linkedin Link */}
                     <a
                        href="https://linkedin.com/in/irwannurilham"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-16 h-16 bg-[#0077b5] rounded-2xl flex items-center justify-center text-white shadow-lg hover:scale-110 transition-all group relative"
                     >
                        <Linkedin size={28} />
                        <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-[10px] font-black uppercase text-[#0077b5] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">LinkedIn</span>
                     </a>
                  </div>
               </div>
            </div>

            <div className="contact-form-container">
               <div className="bg-[#f9fafb] p-12 md:p-16 rounded-[60px] border-4 border-gray-50 shadow-2xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-legoYellow/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-1000"></div>

                  <form className="space-y-10 relative z-10">
                     <div className="space-y-4">
                        <label className="text-[10px] font-black text-dark/40 uppercase tracking-[0.3em] pl-2">Full Name</label>
                        <input type="text" className="w-full bg-white border-4 border-gray-50 rounded-2xl py-5 px-8 focus:outline-none focus:border-legoYellow transition-all font-bold placeholder:text-dark/10 shadow-sm" placeholder="e.g. Tony Stark" />
                     </div>
                     <div className="space-y-4">
                        <label className="text-[10px] font-black text-dark/40 uppercase tracking-[0.3em] pl-2">Email Address</label>
                        <input type="email" className="w-full bg-white border-4 border-gray-50 rounded-2xl py-5 px-8 focus:outline-none focus:border-legoRed transition-all font-bold placeholder:text-dark/10 shadow-sm" placeholder="tony@stark.com" />
                     </div>
                     <div className="space-y-4">
                        <label className="text-[10px] font-black text-dark/40 uppercase tracking-[0.3em] pl-2">Project Brief</label>
                        <textarea rows="4" className="w-full bg-white border-4 border-gray-50 rounded-2xl py-5 px-8 focus:outline-none focus:border-legoBlue transition-all font-bold placeholder:text-dark/10 shadow-sm resize-none" placeholder="Tell me about your intelligent system..."></textarea>
                     </div>
                     <button className="btn-lego w-full py-6 text-sm uppercase italic tracking-widest glow-hover">
                        SEND TRANSMISSION
                        <Send size={20} />
                     </button>
                  </form>
               </div>
            </div>
         </div>

         <footer className="mt-32 pt-16 border-t-4 border-gray-50 flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="flex items-center gap-4">
               <div className="w-12 h-12 bg-legoRed text-white flex items-center justify-center rounded-2xl font-black italic text-[10px] shadow-lg transform -rotate-6">LEGO</div>
               <div className="flex flex-col">
                  <span className="font-black text-xs uppercase tracking-tighter">Irwan Nur ILHAM Official Portfolio</span>
                  <span className="text-[10px] font-bold text-dark/20 uppercase tracking-widest">Digital Architect © 2026</span>
               </div>
            </div>
            <div className="flex gap-10 text-[10px] font-black uppercase text-dark/30 tracking-[0.2em]">
               <a href="#" className="animated-underline">Philosophy</a>
               <a href="#" className="animated-underline">Privacy</a>
               <a href="#" className="animated-underline">License</a>
            </div>
         </footer>
      </section>
   );
};

const ContactItem = ({ icon, label, value, color, isWhiteIcon }) => (
   <div className="contact-item flex items-center gap-8 group cursor-pointer">
      <div className={`w-20 h-20 ${color} rounded-[28px] flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-xl ${isWhiteIcon ? 'text-white' : 'text-dark'}`}>
         {icon}
      </div>
      <div>
         <p className="text-[10px] font-black text-dark/20 uppercase tracking-[0.4em] mb-2">{label}</p>
         <p className="text-2xl font-black italic uppercase tracking-tighter group-hover:text-legoRed transition-colors">{value}</p>
      </div>
   </div>
)

export default memo(Contact);
