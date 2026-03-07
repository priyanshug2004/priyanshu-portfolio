
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ScrollProgress from './components/ScrollProgress';
import Hero from './components/Hero';
import Skills from './components/Skills';
import About from './components/About';
import Projects from './components/Projects';
import Services from './components/Services';
import Contact from './components/Contact';
import BackToTop from './components/BackToTop';
import CustomCursor from './components/CustomCursor';
import ProjectPage from './components/ProjectPage';
import ProjectDetail from './components/ProjectDetail';
import { Project } from './types';
import { PROJECTS } from './constants';

const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'projects' | 'project-detail'>('home');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Scroll to top when switching views
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view, selectedProject]);

  const handleProjectSelect = (project: Project) => {
    setSelectedProject(project);
    setView('project-detail');
  };

  return (
    <div className="min-h-screen bg-background selection:bg-accent selection:text-background">
      <ScrollProgress />
      <CustomCursor />
      <Header onNavigate={(v) => setView(v)} currentView={view} />
      
      <main>
        {view === 'home' && (
          <>
            <Hero onNavigate={() => setView('projects')} />
            <Skills />
            <About />
            <Projects 
              onNavigate={() => setView('projects')} 
              onProjectClick={handleProjectSelect}
            />
            <Services />
            <Contact />
          </>
        )}
        
        {view === 'projects' && (
          <ProjectPage 
            onBack={() => setView('home')} 
            onProjectClick={handleProjectSelect}
          />
        )}

        {view === 'project-detail' && selectedProject && (() => {
          const currentIndex = PROJECTS.findIndex(p => p.id === selectedProject.id);
          const prevProject = currentIndex > 0 ? PROJECTS[currentIndex - 1] : undefined;
          const nextProject = currentIndex < PROJECTS.length - 1 ? PROJECTS[currentIndex + 1] : undefined;
          
          return (
            <ProjectDetail 
              project={selectedProject} 
              onBack={() => setView('projects')}
              onNavigate={handleProjectSelect}
              prevProject={prevProject}
              nextProject={nextProject}
            />
          );
        })()}
      </main>
      
      <BackToTop />
    </div>
  );
};

export default App;
