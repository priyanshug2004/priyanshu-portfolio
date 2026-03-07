
import React from 'react';
import { motion } from 'framer-motion';
import { SKILL_CATEGORIES, TOOL_ICONS } from '../constants';
import { Layout, Zap, GitBranch, MousePointer, Search, Code, Palette, Atom, Github, Wind, Cpu, Users } from 'lucide-react';

const iconMap: { [key: string]: React.ReactNode } = {
  'layout': <Layout size={18} />,
  'zap': <Zap size={18} />,
  'git-branch': <GitBranch size={18} />,
  'mouse-pointer': <MousePointer size={18} />,
  'users': <Users size={18} />,
  'search': <Search size={18} />,
  'code': <Code size={18} />,
  'palette': <Palette size={18} />,
  'atom': <Atom size={18} />,
  'github': <Github size={18} />,
  'wind': <Wind size={18} />,
  'default': <Cpu size={18} />
};

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-32 relative overflow-hidden bg-[#050505]">
      {/* Background Accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3"></div>
      
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row gap-20">
          
          {/* Left Column: Heading & Tool Grid */}
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-accent font-mono tracking-[0.5em] uppercase text-[11px] font-bold mb-6 flex items-center gap-4">
                <span className="w-8 h-[1px] bg-accent"></span>
                Expertise
              </p>
              <h2 className="text-5xl md:text-7xl font-black text-textPrimary uppercase tracking-tighter mb-12">
                Design <br /> <span className="text-transparent border-text-stroke">Toolkit</span>
              </h2>
            </motion.div>

            {/* Tool Bento Grid - Inspired by the uploaded image */}
            <div className="grid grid-cols-4 gap-4 max-w-md">
              {TOOL_ICONS.map((tool, idx) => (
                <motion.div
                  key={tool.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05, duration: 0.5 }}
                  whileHover={{ y: -5, scale: 1.05 }}
                  className={`relative aspect-square rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center p-4 group transition-all duration-300 hover:border-accent/50 hover:bg-accent/5 ${
                    idx === 0 ? 'col-span-2 row-span-2' : ''
                  }`}
                >
                  <img 
                    src={tool.logo} 
                    alt={tool.name} 
                    className={`w-full h-full object-contain transition-all duration-500 ${idx === 0 ? '' : 'grayscale group-hover:grayscale-0'}`}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 shadow-[0_0_30px_rgba(255,122,0,0.2)] pointer-events-none"></div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Skill Categories */}
          <div className="lg:w-1/2 flex flex-col gap-12">
            {SKILL_CATEGORIES.map((category, catIdx) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: catIdx * 0.2, duration: 0.8 }}
              >
                <h3 className="text-lg font-bold text-textPrimary uppercase tracking-widest mb-6 flex items-center gap-3">
                  <span className="w-2 h-2 bg-accent rounded-full"></span>
                  {category.title}
                </h3>
                
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, skillIdx) => (
                    <motion.div
                      key={skill.name}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="px-6 py-3 rounded-full bg-white/5 border border-white/10 flex items-center gap-3 group cursor-default transition-all duration-300 hover:border-accent/50 hover:bg-accent/10"
                    >
                      <span className="text-textSecondary group-hover:text-accent transition-colors duration-300">
                        {iconMap[skill.icon] || iconMap['default']}
                      </span>
                      <span className="text-sm font-semibold text-textSecondary group-hover:text-textPrimary transition-colors duration-300">
                        {skill.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .border-text-stroke { 
          -webkit-text-stroke: 1px rgba(245, 245, 245, 0.4); 
        }
      `}</style>
    </section>
  );
};

export default Skills;
