
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';

interface HeroProps {
  onNavigate?: () => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <section 
      id="home" 
      className="min-h-screen pt-[104px] pb-20 relative flex flex-col justify-center overflow-hidden px-6 md:px-12 bg-[#050505]"
    >
      {/* Background Glow - More subtle and refined */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-accent/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/5 rounded-full blur-[100px]"></div>
      </div>
      


      <div className="max-w-[1440px] mx-auto w-full relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">
        <div className="flex-1">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-accent font-mono tracking-[0.5em] uppercase text-[11px] font-bold mb-8 flex items-center gap-4">
              <span className="w-8 h-[1px] bg-accent"></span>
              Priyanshu Gupta
            </p>
            
            <h1 className="group text-5xl md:text-8xl lg:text-[130px] font-black leading-[0.9] tracking-tighter mb-10 cursor-default select-none uppercase">
              <span className="block transition-all duration-700 group-hover:text-accent group-hover:translate-x-6">
                UI / UX
              </span>
              <span className="block text-transparent border-text-stroke transition-all duration-700 group-hover:text-textPrimary group-hover:-translate-x-6">
                Designer
              </span>
            </h1>
            <style>{`
              .border-text-stroke { 
                -webkit-text-stroke: 1px rgba(245, 245, 245, 0.8); 
              }
              .group:hover .border-text-stroke {
                -webkit-text-stroke: 1px transparent;
              }
            `}</style>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-lg"
          >
            <p className="text-lg md:text-xl font-medium text-textSecondary leading-relaxed tracking-tight cursor-default">
              I design intuitive digital experiences that balance aesthetics and performance, creating scalable interfaces that simplify complex workflows.
            </p>
            
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <button 
                onClick={onNavigate}
                className="bg-textPrimary text-background h-14 px-10 rounded-full font-black uppercase text-xs tracking-[0.2em] hover:bg-accent hover:text-background transition-all flex items-center gap-3 shadow-xl group outline-none"
              >
                Explore Work 
                <div className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300">
                  <ArrowDownRight size={18} />
                </div>
              </button>
              
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3 h-14 px-6 rounded-full bg-white/5 border border-white/10">
                  <div className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                  </div>
                  <span className="text-[10px] font-mono text-textSecondary uppercase tracking-widest font-bold">Available for Projects</span>
                </div>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <div className="flex items-center gap-2 text-[10px] font-mono text-textSecondary/60 uppercase tracking-[0.2em] font-bold">
                <span className="text-accent">Current Location:</span>
                <span>Roorkee, Uttarakhand</span>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="flex items-center gap-4 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full md:w-[380px] lg:w-[420px] aspect-[4/5] rounded-[40px] overflow-hidden grayscale contrast-[1.1] brightness-[0.8] group transition-all duration-700 hover:brightness-100 hover:grayscale-0 border border-white/5"
          >
            {/* Inner Glow Ring Effect */}
            <div className="absolute top-[15%] left-1/2 -translate-x-1/2 w-[70%] aspect-square rounded-full border-[12px] border-accent/30 blur-xl opacity-40 pointer-events-none z-0"></div>
            <div className="absolute top-[15%] left-1/2 -translate-x-1/2 w-[70%] aspect-square rounded-full border-2 border-accent/50 shadow-[0_0_40px_rgba(255,106,0,0.3)] pointer-events-none z-0"></div>

            <img 
              src="https://i.ibb.co/DfVLk454/Gemini-Generated-Image-jzyq29jzyq29jzyq.png" 
              alt="Designer Portrait" 
              className="relative w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 z-10"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent z-20"></div>
          </motion.div>

          {/* Aesthetic Scroll Indicator - Now placed after image */}
          <div className="hidden xl:flex flex-col items-center gap-12 z-20">
            <div className="flex flex-col items-center">
              <p className="text-[9px] font-mono uppercase tracking-[0.8em] text-textSecondary/60 rotate-90 origin-center whitespace-nowrap mb-20">
                Scroll
              </p>
              <div className="w-[1px] h-24 bg-white/10 relative overflow-hidden">
                <motion.div 
                  animate={{ 
                    y: [-40, 100],
                    opacity: [0, 1, 0]
                  }}
                  transition={{ 
                    duration: 2.5, 
                    repeat: Infinity, 
                    ease: "linear" 
                  }}
                  className="absolute top-0 left-0 w-full h-10 bg-accent/60"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-12 left-12 hidden lg:block">
        <div className="flex items-center gap-6 text-[10px] font-mono text-textSecondary/40 uppercase tracking-[0.5em] font-bold">
          <div className="w-20 h-[1px] bg-white/10"></div>
          Digital Alchemist
        </div>
      </div>
    </section>
  );
};

export default Hero;
