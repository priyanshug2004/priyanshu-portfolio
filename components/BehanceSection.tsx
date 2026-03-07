
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { BEHANCE_PROJECTS, SOCIAL_LINKS } from '../constants';

const BehanceSection: React.FC = () => {
  return (
    <section className="py-32 px-6 md:px-12 bg-surface/10 border-t border-white/5">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-20 items-start">
          {/* Left Content */}
          <div className="lg:col-span-1">
            <span className="text-accent font-mono uppercase tracking-[0.3em] text-[11px] font-black">Archive & Explorations</span>
            <h2 className="text-5xl md:text-6xl font-black mt-6 mb-8 leading-[0.9] tracking-tighter uppercase">
              BEYOND THE <br /> CASE STUDIES
            </h2>
            <p className="text-lg text-textSecondary leading-relaxed mb-10 font-medium max-w-md">
              While my recent work focuses on end-to-end product strategy, my journey in design is extensive. Here are some of my earlier projects and visual explorations hosted on Behance.
            </p>
            
            <a 
              href={SOCIAL_LINKS.behance} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-4 text-accent hover:text-textPrimary transition-colors group"
            >
              <span className="text-xl font-bold">View Full Portfolio on Behance</span>
              <div className="w-12 h-12 rounded-full border border-accent group-hover:bg-accent group-hover:text-background flex items-center justify-center transition-all">
                <ExternalLink size={20} />
              </div>
            </a>

            <div className="mt-12 p-6 bg-white/5 rounded-2xl border border-white/5">
              <p className="text-xs text-textSecondary font-mono uppercase tracking-widest leading-relaxed">
                <span className="text-accent font-bold">UX Note:</span> These projects represent my foundational growth in visual design, interaction patterns, and conceptual thinking.
              </p>
            </div>
          </div>

          {/* Right Grid */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
            {BEHANCE_PROJECTS.map((project, idx) => (
              <motion.a
                key={project.id}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group block bg-background/40 rounded-[32px] p-8 border border-white/5 hover:border-accent/30 transition-all duration-500"
              >
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-8">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {project.tag && (
                    <div className="absolute top-4 left-4 z-10">
                      <span className="px-3 py-1 bg-background/80 backdrop-blur-md border border-white/10 rounded-full text-[10px] font-mono uppercase tracking-widest text-accent font-bold">
                        {project.tag}
                      </span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <div className="w-12 h-12 bg-background rounded-full flex items-center justify-center text-accent scale-0 group-hover:scale-100 transition-transform duration-500">
                      <ArrowUpRight size={24} />
                    </div>
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold mb-3 group-hover:text-accent transition-colors uppercase tracking-tight">
                  {project.title}
                </h3>
                <p className="text-textSecondary text-sm leading-relaxed font-medium">
                  {project.description}
                </p>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BehanceSection;
