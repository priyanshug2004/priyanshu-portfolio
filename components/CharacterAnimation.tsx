
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CharacterAnimation: React.FC = () => {
  // Animation Stages: 'entering' | 'thinking1' | 'typing1' | 'thinking2' | 'typing2' | 'tracking' | 'resetting'
  const [stage, setStage] = useState<'entering' | 'thinking1' | 'typing1' | 'thinking2' | 'typing2' | 'tracking' | 'resetting'>('entering');
  const [displayText, setDisplayText] = useState('');
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  
  const text1 = "Hi, I'm Hippo.";
  const text2 = "Ready to create?";
  
  // Real-time Mouse Tracking
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      // Normalize position to -0.5 to 0.5
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Timeline Control
  useEffect(() => {
    let timeout: any;

    const typeText = (targetText: string, nextStage: any) => {
      let charIndex = 0;
      const interval = setInterval(() => {
        if (charIndex <= targetText.length) {
          setDisplayText(targetText.substring(0, charIndex));
          charIndex++;
        } else {
          clearInterval(interval);
          timeout = setTimeout(() => setStage(nextStage), 2000);
        }
      }, 65);
      return () => clearInterval(interval);
    };

    if (stage === 'entering') {
      timeout = setTimeout(() => setStage('thinking1'), 1200);
    } else if (stage === 'thinking1') {
      timeout = setTimeout(() => setStage('typing1'), 1200);
    } else if (stage === 'typing1') {
      return typeText(text1, 'thinking2');
    } else if (stage === 'thinking2') {
      timeout = setTimeout(() => {
        setDisplayText('');
        setStage('typing2');
      }, 1800);
    } else if (stage === 'typing2') {
      return typeText(text2, 'tracking');
    } else if (stage === 'tracking') {
      timeout = setTimeout(() => setStage('resetting'), 8000);
    } else if (stage === 'resetting') {
      timeout = setTimeout(() => {
        setDisplayText('');
        setStage('entering');
      }, 1500);
    }

    return () => clearTimeout(timeout);
  }, [stage]);

  // Head and Eye transformation based on mouse position
  const headTransform = useMemo(() => {
    const intensity = stage === 'tracking' ? 1 : 0.4;
    return { 
      x: mousePos.x * 15 * intensity, 
      rotate: mousePos.x * 12 * intensity,
      y: mousePos.y * 8 * intensity
    };
  }, [stage, mousePos]);

  const eyeTransform = useMemo(() => {
    const intensity = stage === 'tracking' ? 1 : 0.5;
    return { 
      x: mousePos.x * 20 * intensity, 
      y: mousePos.y * 12 * intensity 
    };
  }, [stage, mousePos]);

  const mouthPath = useMemo(() => {
    if (stage.includes('thinking')) return "M 45 58 Q 50 58 55 58";
    if (stage.includes('typing') || stage === 'tracking') return "M 40 55 Q 50 63 60 55";
    return "M 42 58 Q 50 58 58 58";
  }, [stage]);

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-full min-h-[400px] flex flex-col items-center justify-center overflow-hidden rounded-[32px] bg-[#0F0F0F] border border-white/5 shadow-xl"
    >
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(#F5F5F5 1px, transparent 1px), linear-gradient(90deg, #F5F5F5 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
      </div>

      {/* Glow Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-[#7B61FF]/10 rounded-full blur-[80px] pointer-events-none"></div>

      {/* Thinking Cloud / Bubble */}
      <div className="absolute top-10 flex flex-col items-center z-20">
        <AnimatePresence mode="wait">
          {(stage.includes('thinking') || stage.includes('typing')) && (
            <motion.div 
              key="cloud-container"
              initial={{ opacity: 0, scale: 0.8, y: 5 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: -5 }}
              className="relative"
            >
              <div className="relative bg-[#1A1A1A] border border-white/10 rounded-[20px] px-6 py-4 shadow-xl backdrop-blur-md max-w-[280px] min-w-[160px]">
                <div className="text-sm font-bold tracking-tight text-textPrimary text-center min-h-[1.2em] flex flex-wrap justify-center items-center gap-x-1">
                  {displayText.split(' ').map((word, i) => (
                    <span 
                      key={i} 
                      className={word.toLowerCase().includes('hippo') || word.toLowerCase().includes('create') ? 'text-[#7B61FF]' : ''}
                    >
                      {word}
                    </span>
                  ))}
                  {stage.includes('thinking') && (
                     <motion.span 
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="flex gap-1 ml-1"
                     >
                        <div className="w-1 h-1 bg-accent rounded-full"></div>
                        <div className="w-1 h-1 bg-accent rounded-full"></div>
                     </motion.span>
                  )}
                </div>
              </div>
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-60">
                <div className="w-3 h-3 bg-[#1A1A1A] border border-white/10 rounded-full"></div>
                <div className="w-2 h-2 bg-[#1A1A1A] border border-white/10 rounded-full"></div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="relative flex flex-col items-center gap-6 mt-16">
        <motion.div
          initial={{ x: -80, opacity: 0 }}
          animate={
            stage === 'resetting' 
            ? { x: 80, opacity: 0 } 
            : { x: 0, opacity: 1 }
          }
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative scale-110"
        >
          <svg width="120" height="135" viewBox="0 0 100 120" fill="none">
            <ellipse cx="50" cy="115" rx="18" ry="5" fill="black" opacity="0.3" />
            <motion.path
              d="M30 110 C30 90 35 75 50 75 C65 75 70 90 70 110 L70 120 L30 120 Z"
              fill="#1A1A1A"
              animate={{ scaleY: [1, 1.02, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.g
              animate={headTransform}
              transition={{ type: 'spring', damping: 20, stiffness: 80 }}
            >
              <circle cx="50" cy="50" r="30" fill="#F5F5F5" />
              <motion.g
                animate={eyeTransform}
                transition={{ type: 'spring', damping: 25, stiffness: 100 }}
              >
                <motion.g transform="translate(40, 48)">
                  <motion.circle 
                    r="3" 
                    fill="#0B0B0B"
                    animate={stage.includes('thinking') ? { scaleY: 0.2, y: 1 } : { scaleY: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.g>
                <motion.g transform="translate(60, 48)">
                  <motion.circle 
                    r="3" 
                    fill="#0B0B0B"
                    animate={stage.includes('thinking') ? { scaleY: 0.2, y: 1 } : { scaleY: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.g>
              </motion.g>
              <motion.path
                d={mouthPath}
                stroke="#0B0B0B"
                strokeWidth="2"
                strokeLinecap="round"
                transition={{ duration: 0.4 }}
              />
            </motion.g>
          </svg>
        </motion.div>
      </div>
    </div>
  );
};

export default CharacterAnimation;
