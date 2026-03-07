
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ArrowLeft, Filter } from 'lucide-react';
import { PROJECTS } from '../constants';
import { Project } from '../types';
import BehanceSection from './BehanceSection';

interface ProjectPageProps {
  onBack: () => void;
  onProjectClick?: (project: Project) => void;
}

const ProjectPage: React.FC<ProjectPageProps> = ({ onBack, onProjectClick }) => {
  const [activeFilter, setActiveFilter] = useState('All');
  const filters = ['All', 'UI/UX Design', 'Website Design', 'Game Design', 'UI/UX Case Study'];

  const filteredProjects = activeFilter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === activeFilter);

  return (
    <div className="min-h-screen pt-40 pb-32 px-6 md:px-12 bg-background">
      <div className="max-w-[1440px] mx-auto">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <button 
            onClick={onBack}
            className="flex items-center gap-3 text-textSecondary hover:text-accent transition-colors mb-12 group outline-none"
          >
            <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-accent group-hover:bg-accent group-hover:text-background transition-all">
              <ArrowLeft size={18} />
            </div>
            <span className="font-mono text-xs uppercase tracking-widest font-bold">Back to Home</span>
          </button>

          <h1 className="text-6xl md:text-[140px] font-black leading-[0.85] tracking-tighter mb-12 uppercase select-none">
            <span className="block text-transparent border-text-stroke">ALL</span>
            <span className="block text-textPrimary">PROJECTS</span>
          </h1>
          <style>{`
            .border-text-stroke { 
              -webkit-text-stroke: 1.5px #F5F5F5; 
            }
          `}</style>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16 border-b border-white/5 pb-8">
          <div className="flex items-center gap-4 text-accent font-mono text-xs uppercase tracking-widest font-bold">
            <Filter size={16} />
            Filter By
          </div>
          <div className="flex flex-wrap gap-4">
            {filters.map(filter => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-2 rounded-full text-xs font-mono uppercase tracking-widest transition-all border ${
                  activeFilter === filter 
                  ? 'bg-accent border-accent text-background' 
                  : 'border-white/10 text-textSecondary hover:border-accent hover:text-accent'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode='popLayout'>
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="group cursor-pointer"
                onClick={() => onProjectClick?.(project)}
              >
                <div className="relative aspect-square rounded-[32px] overflow-hidden mb-6">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center p-8 text-center">
                    <div className="scale-0 group-hover:scale-100 transition-transform duration-500 delay-100">
                      <p className="text-textPrimary text-lg font-medium mb-4 leading-tight">
                        Experience the complete case study of {project.title}.
                      </p>
                      <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center text-background mx-auto">
                        <ArrowUpRight size={28} />
                      </div>
                    </div>
                  </div>
                  <div className="absolute bottom-6 left-6 px-4 py-2 bg-background/30 backdrop-blur-md rounded-full text-[10px] font-mono uppercase tracking-widest border border-white/10">
                    {project.category}
                  </div>
                </div>

                <div className="px-2">
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-accent transition-colors">{project.title}</h3>
                  <p className="text-textSecondary text-sm mb-4 line-clamp-2 max-w-xs">
                    {project.description}
                  </p>
                  <div className="flex items-center gap-3 text-textSecondary font-mono text-[10px] uppercase tracking-widest">
                    <span>{project.location}</span>
                    <span className="w-1 h-1 bg-accent rounded-full"></span>
                    <span>{project.year}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="py-40 text-center">
            <p className="text-textSecondary font-mono uppercase tracking-widest">No projects found in this category.</p>
            <button 
              onClick={() => setActiveFilter('All')}
              className="mt-6 text-accent underline underline-offset-4"
            >
              Show all works
            </button>
          </div>
        )}
      </div>

      <BehanceSection />
    </div>
  );
};

export default ProjectPage;
