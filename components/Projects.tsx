
import React from 'react';
import { motion } from 'framer-motion';
import { PROJECTS } from '../constants';
import { ArrowUpRight } from 'lucide-react';
import { Project } from '../types';

interface ProjectsProps {
  onNavigate?: () => void;
  onProjectClick?: (project: Project) => void;
}

const Projects: React.FC<ProjectsProps> = ({ onNavigate, onProjectClick }) => {
  return (
    <section id="projects" className="pt-12 pb-[64px] md:pb-[100px] px-6 md:px-12 bg-surface/20">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <span className="text-accent font-mono uppercase tracking-widest text-sm">Case Studies</span>
            <h2 className="text-5xl md:text-8xl font-black mt-4">SELECTED <br /> WORKS</h2>
          </div>
          <p className="max-w-xs text-textSecondary font-medium">
            Explore a collection of projects where strategy meets high-end digital design.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              className="group cursor-pointer"
              onClick={() => onProjectClick?.(project)}
            >
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden mb-8"> <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" /> <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-between p-8"> <div className="flex justify-end"> <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-background scale-0 group-hover:scale-100 transition-transform duration-500 delay-100"> <ArrowUpRight size={24} /> </div> </div> <div className="flex flex-wrap gap-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-200"> <span className="px-4 py-1.5 bg-accent text-background rounded-full text-[10px] font-black uppercase tracking-widest"> {project.category} </span> {project.caseStudy?.overview.tags.filter(tag => tag !== project.category) .map(tag => ( <span key={tag} className="px-4 py-1.5 bg-white/10 backdrop-blur-md border border-white/10 rounded-full text-[10px] font-bold uppercase tracking-widest text-white"> {tag} </span> ))} </div> </div> </div>

              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-3xl font-bold mb-2 group-hover:text-accent transition-colors">{project.title}</h3>
                  <p className="text-textSecondary text-sm mb-4 line-clamp-2 max-w-md">
                    {project.description}
                  </p>
                  <div className="flex items-center gap-4 text-textSecondary font-mono text-xs uppercase">
                    <span>{project.location}</span>
                    <span className="w-1 h-1 bg-accent rounded-full"></span>
                    <span>{project.year}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-20 md:mt-32 text-center">
          <button 
            onClick={onNavigate}
            className="text-accent hover:text-textPrimary text-xl font-bold flex items-center gap-4 mx-auto transition-colors group outline-none"
          >
            View All Projects
            <div className="w-12 h-12 rounded-full border border-accent group-hover:bg-accent group-hover:text-background flex items-center justify-center transition-all">
              <ArrowUpRight />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
