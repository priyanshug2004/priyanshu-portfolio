
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SERVICES } from '../constants';
import { Plus, Minus } from 'lucide-react';

const Services: React.FC = () => {
  const [activeId, setActiveId] = useState<string | null>(SERVICES[0].id);

  return (
    <section id="services" className="py-20 pl-6 md:px-12 bg-background">
      <div className="max-w-[1440px] mx-auto">
        <div className="mb-[36px] md:mb-16">
          <span className="text-accent font-mono uppercase tracking-widest text-sm">Capabilities</span>
          <div className="relative">     
        <h2 className="text-5xl md:text-7xl font-black mt-4"> Value <br/> I Deliver</h2>
    </div>
          
        </div>

        <div className="space-y-6">
          {SERVICES.map((service) => (
            <div 
              key={service.id}
              className={`border-b border-white/10 transition-all duration-500 ${activeId === service.id ? 'bg-surface/30 px-6 py-10 rounded-2xl' : 'py-10'}`}
            >
              <button 
                onClick={() => setActiveId(activeId === service.id ? null : service.id)}
                className="w-full flex justify-between items-center text-left"
              >
                <div className="flex items-center gap-8">
                  <span className="text-textSecondary font-mono text-lg">{service.id.replace('s', '0')}</span>
                  <h3 className="text-xl md:text-5xl font-bold">{service.title}</h3>
                </div>
                <div className={`p-4 rounded-full border ${activeId === service.id ? 'border-accent text-accent' : 'border-white/10 text-textSecondary'} transition-colors`}>
                  {activeId === service.id ? <Minus size={24} /> : <Plus size={24} />}
                </div>
              </button>

              <AnimatePresence>
                {activeId === service.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pt-10 grid grid-cols-1 md:grid-cols-2 gap-12">
                      <p className="text-base md:text-xl text-textSecondary leading-relaxed">
                        {service.description}
                      </p>
                      <ul className="grid grid-cols-2 gap-y-4 gap-x-8">
                        {service.features.map((feature) => (
                          <li key={feature} className="flex items-center gap-3 text-textPrimary font-medium">
                            <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
