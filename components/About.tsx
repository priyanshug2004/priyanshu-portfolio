
import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import CharacterAnimation from './CharacterAnimation';

const About: React.FC = () => {
  return (
    <section id="about" className="pt-32 pb-12 px-6 md:px-12 bg-background relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto">
        {/* Top Section: Heading */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <div className="flex items-center gap-4 text-accent/80 mb-8">
              <Star fill="currentColor" size={14} className="mb-0.5" />
              <span className="uppercase tracking-[0.4em] font-mono text-[11px] font-bold">About Me</span>
            </div>
            
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tighter uppercase">
              A BLEND OF STRATEGY <br /> <span className="text-textSecondary/40">&</span> VISUAL STORYTELLING.
            </h2>
            <ul className="space-y-4 text-base md:text-xl pt-[24px] text-[#B0B0B0] leading-relaxed mb-12 font-medium">
              <li className="flex items-start gap-4">
                <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0"></span>
                <span>UI/UX and Product Designer with hands-on experience designing web and mobile products across SaaS, AI, fintech, e-commerce, and other industries.</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0"></span>
                <span>Experienced in working with UK and US clients, translating business requirements into intuitive, user-centered digital experiences.</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0"></span>
                <span>Skilled in user research, information architecture, user flows, wireframing, prototyping, and high-fidelity UI design using Figma and Adobe tools.</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0"></span>
                <span>Skilled in Figma and Adobe tools, with foundational knowledge of HTML, CSS, and React.</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0"></span>
                <span>Focus on delivering data-driven solutions that align user needs with business goals.</span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom Section: 3 Columns */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full"
        >
          {/* Character Animation Frame */}
          <div className="w-full flex items-stretch min-h-[400px]">
            <CharacterAnimation />
          </div>

{/* Design Philosophy (Middle Column) */}
<div className="w-full aspect-square rounded-[32px] bg-[#0F0F0F] border border-white/5 shadow-xl p-8 md:p-10 flex flex-col justify-center relative overflow-hidden group">

  {/* Background Grid Pattern */}
  <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
    <div
      className="absolute inset-0"
      style={{
        backgroundImage:
          "linear-gradient(#F5F5F5 1px, transparent 1px), linear-gradient(90deg, #F5F5F5 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }}
    ></div>
  </div>

  <div className="relative z-10">
    <div className="flex items-center gap-3 mb-6">
      <div className="w-8 h-[1px] bg-accent"></div>
      <h3 className="text-xs font-mono uppercase tracking-widest text-accent font-bold">
        Design Philosophy
      </h3>
    </div>

    <div className="relative">
      <span className="absolute -top-6 -left-4 text-6xl text-accent/10 font-serif leading-none">
        “
      </span>

      <p className="text-xl md:text-2xl font-black text-accent leading-[1.2] tracking-tight mb-6 font-['Playfair_Display'] uppercase">
        A  design  is  successful  only  when  users  complete  their  task  without  friction.
      </p>

      <span className="absolute -bottom-8 -right-2 text-6xl text-accent/10 font-serif leading-none">
        ”
      </span>
    </div>

    <p className="text-xs text-textSecondary leading-[1.6] font-medium uppercase tracking-widest">
      — Every pixel should serve a purpose.
    </p>
  </div>

  {/* Decorative Ornament */}
  <div className="absolute top-6 right-6 w-4 h-4 rounded-full border border-accent/20 flex items-center justify-center">
    <div className="w-1 h-1 bg-accent/40 rounded-full"></div>
  </div>
</div>

          {/* Portrait Image Frame */}
          <div className="w-full aspect-square rounded-[32px] overflow-hidden bg-surface relative group shadow-xl border border-white/5">
            <img 
              src="https://i.ibb.co/TMrQhwXT/Whats-App-Image-2026-02-15-at-12-15-58-2.jpg" 
              alt="Portrait" 
              className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:scale-105 group-hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-accent/5 via-transparent to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            
            {/* Decorative Ornament top-left */}
            <div className="absolute top-6 left-6 w-4 h-4 rounded-full border border-accent/40 flex items-center justify-center">
                <div className="w-1 h-1 bg-accent rounded-full animate-pulse shadow-[0_0_8px_rgba(255,106,0,0.8)]"></div>
            </div>

            {/* Decorative Border Glow on Hover */}
            <div className="absolute inset-0 rounded-[32px] border border-accent/0 group-hover:border-accent/20 transition-colors duration-700 pointer-events-none"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
