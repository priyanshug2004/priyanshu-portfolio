import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface HeaderProps {
  onNavigate: (view: 'home' | 'projects' | 'project-detail') => void;
  currentView: 'home' | 'projects' | 'project-detail';
}

const Header: React.FC<HeaderProps> = ({ onNavigate, currentView }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Header background change on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll function
  const scrollToSection = (sectionId: string) => {
    if (currentView !== 'home') {
      onNavigate('home');

      setTimeout(() => {
        const el = document.getElementById(sectionId);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    } else {
      const el = document.getElementById(sectionId);
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems = ['Home', 'Projects', 'About', 'Contact'];

  const handleNavClick = (item: string) => {
    setIsMenuOpen(false);

    if (item === 'Projects') {
      onNavigate('projects');
    } else if (item === 'Home') {
      onNavigate('home');
    } else if (item === 'Contact') {
      scrollToSection('contact');
    } else {
      scrollToSection(item.toLowerCase());
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-background/80 backdrop-blur-md py-4 border-b border-white/5'
            : 'bg-transparent py-8'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex justify-between items-center">
          
          {/* Logo */}
          <button
            onClick={() => onNavigate('home')}
            className="text-2xl font-black tracking-tighter text-textPrimary outline-none"
          >
            Priyanshu Gupta<span className="text-accent">.</span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-10">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => handleNavClick(item)}
                className={`text-sm font-medium transition-colors relative group outline-none ${
                  (item === 'Projects' &&
                    (currentView === 'projects' ||
                      currentView === 'project-detail')) ||
                  (item === 'Home' && currentView === 'home')
                    ? 'text-accent'
                    : 'text-textSecondary hover:text-accent'
                }`}
              >
                {item}
                <span
                  className={`absolute -bottom-1 left-0 h-[1px] bg-accent transition-all duration-300 ${
                    (item === 'Projects' &&
                      (currentView === 'projects' ||
                        currentView === 'project-detail')) ||
                    (item === 'Home' && currentView === 'home')
                      ? 'w-full'
                      : 'w-0 group-hover:w-full'
                  }`}
                ></span>
              </button>
            ))}

            {/* Desktop Download CV */}
            <a
              href="https://drive.google.com/uc?export=download&id=19YCIg4mlaysMXFFug40M3QF6xq3rsEMf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2 border border-accent text-accent rounded-full text-sm font-semibold hover:bg-accent hover:text-background transition-all"
            >
              Download CV
            </a>
          </nav>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden w-10 h-10 flex flex-col justify-center items-end space-y-1.5 z-50"
          >
            <span
              className={`h-0.5 bg-textPrimary transition-all ${
                isMenuOpen ? 'w-8 rotate-45 translate-y-2' : 'w-8'
              }`}
            ></span>
            <span
              className={`h-0.5 bg-textPrimary transition-all ${
                isMenuOpen ? 'opacity-0' : 'w-6'
              }`}
            ></span>
            <span
              className={`h-0.5 bg-textPrimary transition-all ${
                isMenuOpen ? 'w-8 -rotate-45 -translate-y-2' : 'w-4'
              }`}
            ></span>
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{
              type: 'tween',
              duration: 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="fixed inset-0 bg-background z-[45] flex flex-col justify-center items-center"
          >
            <div className="flex flex-col space-y-8 text-center">
              {navItems.map((item) => (
                <button
                  key={item}
                  onClick={() => handleNavClick(item)}
                  className="text-5xl font-black text-textPrimary hover:text-accent transition-colors outline-none"
                >
                  {item}
                </button>
              ))}

              {/* Mobile Download CV */}
              <a
                href="https://drive.google.com/uc?export=download&id=19YCIg4mlaysMXFFug40M3QF6xq3rsEMf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMenuOpen(false)}
                className="text-3xl font-bold text-accent"
              >
                Download CV
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;