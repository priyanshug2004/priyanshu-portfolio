
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { ArrowLeft, Target, Layers, Layout, CheckCircle, MapPin, CreditCard, Wrench, ArrowUpRight, Plus, Minus } from 'lucide-react';
import { Project } from '../types';

interface ProjectDetailProps {
  project: Project;
  onBack: () => void;
  onNavigate: (project: Project) => void;
  nextProject?: Project;
  prevProject?: Project;
}

const ProjectDetail: React.FC<ProjectDetailProps> = ({ project, onBack, onNavigate, nextProject, prevProject }) => {
  const cs = project.caseStudy;
  
  if (!cs) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-32 bg-background font-sans">
        <div className="text-center">
          <p className="text-textSecondary mb-8">Detailed case study coming soon for this project.</p>
          <button 
            onClick={onBack} 
            className="flex items-center gap-3 px-8 py-4 bg-accent text-background rounded-full font-black uppercase tracking-widest text-[10px] hover:scale-105 transition-transform mx-auto"
          >
            <ArrowLeft size={18} /> Back to All Works
          </button>
        </div>
      </div>
    );
  }

  const [activeAccordion, setActiveAccordion] = useState<string | null>('problem');
  const [activeOutputTab, setActiveOutputTab] = useState(cs.deliverables.tabs[0].name);
  const scrollRef = useRef<HTMLDivElement>(null);

  const { scrollXProgress } = useScroll({
    container: scrollRef
  });

  const scaleX = useSpring(scrollXProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Reset scroll position when tab changes
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollLeft = 0;
    }
  }, [activeOutputTab]);

  const outputImages: Record<string, string[]> = cs.deliverables.tabs.reduce((acc, tab) => {
    acc[tab.name] = tab.images;
    return acc;
  }, {} as Record<string, string[]>);

  // Ensure project index starts at 01 visually
  const projectIndex = (parseInt(project.id) + 1).toString().padStart(2, '0');

  return (
    <div className="bg-background text-textPrimary font-sans">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col justify-end pt-40 pb-20 px-6 md:px-12 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={project.image} alt={project.title} className="w-full h-full object-cover brightness-[0.3]" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto w-full">
          <motion.button 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={onBack}
            className="flex items-center gap-3 px-6 py-3 bg-white/5 border border-white/10 rounded-full text-textPrimary hover:bg-accent hover:text-background hover:border-accent transition-all duration-300 mb-12 group outline-none"
          >
            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
            <span className="font-mono text-[10px] uppercase tracking-widest font-black">Back to All Works</span>
          </motion.button>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-[120px] font-extrabold leading-[0.85] tracking-tighter mb-8 uppercase">
              {project.title}
            </h1>
            <p className="text-2xl md:text-3xl text-textSecondary font-medium max-w-2xl mb-12 leading-tight">
              {cs.subtitle}
            </p>
            
            <div className="flex flex-wrap gap-4">
             {[...new Set([project.category,...cs.overview.tags])].map(tag => (
      <span
        key={tag}
        className="px-6 py-2 bg-white/5 border border-white/10 rounded-full text-[10px] font-mono uppercase tracking-widest font-bold"
      >
        {tag}
      </span>
    ))}
            </div>
          </motion.div>
        </div>
      </section>

     {/* MINI PREMIUM PROJECT OVERVIEW SECTION */} 
     <section className="py-12 md:py-20 px-6 md:px-12 bg-[#F4F4F4] overflow-hidden"> 
       <div className="max-w-[1200px] mx-auto relative"> 
         <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-0"> 
           {/* Left Column: Dark Content Card */} 
           <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }} 
             className={`relative w-full ${project.title.toLowerCase().includes('snooker') ? 'lg:w-[55%]' : 'lg:w-[70%]'} bg-gradient-to-br from-[#121212] to-[#252525] rounded-[20px] p-6 md:p-10 lg:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.4)] z-10`} > 
             {/* Vertical Decorative Label */} 
             <div className="absolute left-4 bottom-0 -translate-y-1/2 -rotate-90 origin-left hidden xl:block select-none pointer-events-none"> 
               <span className="text-[20px] font-black text-white/15 uppercase tracking-[0.4em] whitespace-nowrap"> PROJECT {projectIndex} </span> 
             </div> 
             <div className="relative z-10 xl:pl-16"> 
               <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-4 tracking-[0.02em] uppercase leading-none"> Project Overview </h2> 
               <div className="space-y-4 max-w-lg"> 
                 {cs.overview.description.map((desc, i) => (
                   <p key={i} className="text-sm md:text-base text-[#B0B0B0] leading-[1.6] font-medium"> {desc} </p> 
                 ))}
               </div> 
               <div className="mt-8 flex flex-wrap gap-2"> 
                 {cs.overview.tags.map(tag => ( 
                   <span key={tag} className="px-3 py-1.5 bg-white/[0.06] border border-white/10 rounded-full text-[9px] font-bold text-white/50 uppercase tracking-[0.15em]"> {tag} </span> 
                 ))} 
               </div> 
             </div> 
           </motion.div> 
           {/* Right Column: Mockup */} 
           <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }} className={`w-full ${
  project.title.toLowerCase().includes('snooker') ||
  project.title.toLowerCase().includes('head')
    ? 'lg:w-[45%]'
    : 'lg:w-[30%]'
} flex justify-center lg:justify-end lg:-ml-12 relative z-20`} >
             <motion.div className="relative group" animate={{ y: [0, -10, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }} > 
               {/* Compact Glow Behind Image */} 
               <div className="absolute inset-0 bg-accent/20 rounded-[30px] blur-[60px] scale-90 pointer-events-none opacity-40"></div> 
               <img 
                src={cs.overview.image} 
                alt={project.title} 
                className={`w-full ${project.title.toLowerCase().includes('snooker') || project.title.toLowerCase().includes('head') ? 'max-w-[450px]' : 'max-w-[180px]'} h-auto drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)] relative z-10 transition-transform duration-700 hover:scale-[1.03]`} 
               /> 
             </motion.div> 
           </motion.div> 
         </div> 
       </div> 
     </section>


      {/* UX Process Section */}
      <section className="py-20 md:py-40 px-6 md:px-12 bg-background border-t border-white/5">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="text-accent font-mono uppercase tracking-[0.4em] text-[11px] font-black">Process & Strategy</span>
              <h2 className="text-4xl mb-5 md:text-7xl font-extrabold mt-6 mb-10 uppercase leading-none tracking-tighter">USER-CENTRIC <br /> SOLUTIONS</h2>
              <p className="text-base md:text-xl text-[#B0B0B0] leading-relaxed mb-12 font-medium">
                This section presents the project’s core foundation, outlining the problem, goals, my role, and the strategic approach taken to transform user pain points into effective, research-driven solutions.
              </p>
              
              <div className="space-y-4 mt-12">
                {[
                  { id: 'problem', title: 'Problem', content: cs.problem },
                  { id: 'goals', title: 'Goals', content: cs.goal },
                  { id: 'role', title: 'My role', content: cs.role },
                  { id: 'strategy', title: 'Design Strategy', content: cs.strategy }
                ].map((item) => (
                  <div 
                    key={item.id}
                    className={`border-b border-white/10 transition-all duration-500 ${activeAccordion === item.id ? 'bg-white/5 px-6 py-8 rounded-2xl' : 'py-6'}`}
                  >
                    <button 
                      onClick={() => setActiveAccordion(activeAccordion === item.id ? null : item.id)}
                      className="w-full flex justify-between items-center text-left"
                    >
                      <h3 className="text-2xl font-bold uppercase tracking-tight">{item.title}</h3>
                      <div className={`p-2 rounded-full border ${activeAccordion === item.id ? 'border-accent text-accent' : 'border-white/10 text-textSecondary'} transition-colors`}>
                        {activeAccordion === item.id ? <Minus size={20} /> : <Plus size={20} />}
                      </div>
                    </button>

                    <AnimatePresence>
                      {activeAccordion === item.id && (
                        <motion.div
  initial={{ height: 0, opacity: 0 }}
  animate={{ height: 'auto', opacity: 1 }}
  exit={{ height: 0, opacity: 0 }}
  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
  className="overflow-hidden"
>
  <div className="pt-6">
    {Array.isArray(item.content) ? (
      <ul className="space-y-3">
        {item.content.map((point, idx) => (
          <li
            key={idx}
            className="text-base md:text-lg text-textSecondary leading-relaxed flex gap-3 items-start"
          >
            <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></div>
            <span>{point}</span>
          </li>
        ))}
      </ul>
    ) : (
      <p className="text-base md:text-lg text-textSecondary leading-relaxed">
        {item.content}
      </p>
    )}
  </div>
</motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </motion.div>
            
            <div className="relative pt-[0px] md:pt-[100px]">
  <motion.div 
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    className="aspect-[5/5] rounded-[56px] overflow-hidden border border-white/10 shadow-[0_50px_100px_rgba(0,0,0,0.5)] group"
  >
    {cs.processVideo ? (
      <video
        key={cs.processVideo}
        src={cs.processVideo}
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-full object-cover"
      />
    ) : (
      <img
        src={cs.processImage}
        alt="Process"
        className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105"
      />
    )}
  </motion.div>

  {cs.stats && (
    <motion.div 
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.5 }}
      className="absolute -bottom-12 -left-12 bg-accent p-12 rounded-[48px] shadow-2xl hidden xl:block"
    >
      <div className="text-6xl font-black text-background mb-2 tracking-tighter">
        {cs.stats.value}
      </div>
      <div className="text-background/80 font-mono text-[11px] uppercase tracking-[0.3em] font-black">
        {cs.stats.label}
      </div>
    </motion.div>
  )}
</div>
          </div>
        </div>
      </section>

      {/* Visual Design System */}
      <section className="py-20 md:py-40 px-6 md:px-12 bg-white/5">
        <div className="max-w-[1440px] mx-auto text-center">
          <span className="text-accent font-mono uppercase tracking-[0.4em] text-[11px] font-black">Design Language</span>
          <h2 className="mb-12 text-5xl md:text-7xl font-extrabold mt-6 md:mb-24 uppercase leading-none tracking-tighter">VISUAL DESIGN SYSTEM</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 max-w-5xl mx-auto">
            <motion.div 
              whileHover={{ y: -15 }}
              className="bg-background/60 p-16 rounded-[56px] border border-white/5 transition-all duration-500 hover:border-accent/30"
            >
              <div className="flex items-center justify-center gap-6 mb-12">
                {cs.designSystem.colors.map((color, i) => (
                  <div key={i} className="w-10 h-10 md:w-20 md:h-20 rounded-full border-4 border-white/10" style={{ backgroundColor: color.hex }}></div>
                ))}
              </div>
              <h4 className="text-xl md:text-3xl font-black mb-6 uppercase tracking-tight text-white">Color Palette</h4>
              <p className="text-[#808080] text-base md:text-lg font-medium">
                {cs.designSystem.colors.map(c => c.description).join(', ')}.
              </p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -15 }}
              className="bg-background/60 p-16 rounded-[56px] border border-white/5 transition-all duration-500 hover:border-accent/30"
            >
              <div className="text-8xl font-black mb-12 flex justify-center items-end gap-3 text-white">
                Aa <span className="text-xl md:text-2xl text-[#808080] font-light mb-4">{cs.designSystem.typography.font}</span>
              </div>
              <h4 className="text-xl md:text-3xl font-black mb-6 uppercase tracking-tight text-white">Typography</h4>
              <p className="text-[#808080] text-base md:text-lg font-medium">{cs.designSystem.typography.description}</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final Output Section */}
      <section className="py-20 md:py-20 px-6 md:px-12 bg-background border-t border-white/5">
        <div className="max-w-[1440px] mx-auto">
          <div className="text-center mb-12 md:mb-24">
            <span className="text-accent font-mono uppercase tracking-[0.4em] text-[11px] font-black">Deliverables</span>
            <h2 className="text-5xl md:text-7xl font-extrabold mt-6 uppercase leading-none tracking-tighter">FINAL SCREENS</h2>
          </div>

          <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-20">
            {cs.deliverables.tabs.map((tab) => (
              <button
                key={tab.name}
                onClick={() => setActiveOutputTab(tab.name)}
                className={`px-8 py-4 rounded-full font-bold uppercase tracking-widest text-[10px] transition-all duration-500 ${
                  activeOutputTab === tab.name 
                    ? 'bg-accent text-background scale-110 shadow-[0_0_30px_rgba(var(--accent-rgb),0.3)]' 
                    : 'bg-white/5 text-textSecondary hover:bg-white/10'
                }`}
              >
                {tab.name} Screen
              </button>
            ))}
          </div>

          <div className="relative">
  <div 
    ref={scrollRef}
    className="flex overflow-x-auto gap-8 pb-12 snap-x snap-mandatory no-scrollbar scroll-smooth"
  >
    {outputImages[activeOutputTab]?.map((img, i) => {

      const isSnooker = project.id === '3';
      const isHead = project.id =='2';
      const isAdmin = activeOutputTab.toLowerCase().includes('admin');

      const sizeClasses = isAdmin
        ? 'w-[85%] md:w-[45%] lg:w-[calc(33.33%-1.35rem)]'   // ✅ All Admin
        : isSnooker || isHead
        ? 'w-[75%] md:w-[70%] lg:w-[calc(35%-1.35rem)]'      // 🎮 Snooker Horizontal Gameplay
        : 'w-[42%] md:w-[22%] lg:w-[calc(16.66%-1.35rem)]';  // 📱 Normal Vertical

      return (
        <motion.div 
          key={`${activeOutputTab}-${i}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08 }}
          className={`flex-none snap-start ${sizeClasses}`}
        >
          <img 
            src={img} 
            alt={`${activeOutputTab} Screen ${i + 1}`} 
            className="w-full h-full object-contain"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      );
    })}
  </div>
            
            {/* Custom Scroll Bar / Progress */}
            <div className="mt-8 h-1 w-full bg-white/5 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-accent origin-left"
                style={{ scaleX }}
              />
            </div>
            <p className="mt-4 text-center text-textSecondary font-mono text-[10px] uppercase tracking-widest animate-pulse">
              Scroll to explore more
            </p>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-24 md:py-12 px-6 md:px-12 bg-accent text-background overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-40">
          <div className="absolute -top-1/2 left-0 w-[700px] h-[700px] bg-white rounded-full blur-[140px]"></div>
          <div className="absolute -bottom-1/2 right-0 w-[700px] h-[700px] bg-white rounded-full blur-[140px]"></div>
        </div>
        
        <div className="relative z-10 max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-b border-background/20 pb-10 mb-10">
            {prevProject ? (
              <button 
                onClick={() => onNavigate(prevProject)}
                className="group flex flex-col items-start text-left p-8 bg-background/10 transition-all duration-500 md:p-12 rounded-[40px] hover:bg-background/10 transition-all duration-500"
              >
                <span className="px-4 py-1.5 bg-background/10 rounded-full font-mono text-[9px] uppercase tracking-[0.3em] font-black mb-6 transition-colors group-hover:bg-background group-hover:text-accent">
                  Previous Project
                </span>
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 rounded-full border border-background/20 flex items-center justify-center group-hover:bg-background group-hover:text-accent transition-all duration-500">
                    <ArrowLeft size={28} />
                  </div>
                  <h3 className="text-2xl md:text-4xl font-black uppercase tracking-tighter group-hover:translate-x-3 transition-transform duration-500">
                    {prevProject.title}
                  </h3>
                </div>
              </button>
            ) : <div />}

            {nextProject ? (
              <button 
                onClick={() => onNavigate(nextProject)}
                className="group flex flex-col items-end text-right p-8 bg-background/10 transition-all duration-500 md:p-12 rounded-[40px] md:hover:bg-background/10 transition-all duration-500"
              >
                <span className="px-4 py-1.5 bg-background/10 rounded-full font-mono text-[9px] uppercase tracking-[0.3em] font-black mb-6 transition-colors group-hover:bg-background group-hover:text-accent">
                  Next Project
                </span>
                <div className="flex items-center gap-6">
                  <h3 className="text-2xl md:text-4xl font-black uppercase tracking-tighter group-hover:-translate-x-3 transition-transform duration-500">
                    {nextProject.title}
                  </h3>
                  <div className="w-14 h-14 rounded-full border border-background/20 flex items-center justify-center group-hover:bg-background group-hover:text-accent transition-all duration-500">
                    <ArrowUpRight size={28} />
                  </div>
                </div>
              </button>
            ) : <div />}
          </div>

          <div className="flex flex-col items-center justify-center text-center">
            <h2 className="text-3xl md:text-[80px] font-black mb-12 leading-none tracking-tighter select-none uppercase">NEXT STORY?</h2>
            <button 
              onClick={onBack} 
              className="bg-background text-textPrimary px-12 py-6 rounded-full font-black uppercase tracking-[0.3em] hover:scale-105 active:scale-95 transition-all duration-500 flex items-center gap-4 group text-xs"
            >
              All Case Studies 
              <ArrowUpRight size={24} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectDetail;
