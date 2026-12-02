
import React from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, Phone, Linkedin, Twitter, Instagram, ExternalLink, Cpu } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-[24px] px-6 md:px-12 bg-background relative overflow-hidden">
      <div className="absolute -bottom-20 -right-20 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[150px] pointer-events-none"></div>
      
      <div className="max-w-[1440px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-left"
        >
          <div className="flex items-center gap-4 text-accent/80 mb-8">
            <span className="uppercase tracking-[0.4em] font-mono text-[11px] font-bold">Contact</span>
          </div>

          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
            {/* Left Column: Heading & Description */}
            <div className="lg:w-3/5">
              <h2 className="text-4xl md:text-6xl lg:text-8xl font-black leading-[0.9] tracking-tighter uppercase mb-12">
                LET'S BUILD <br />
                <span className="text-textSecondary/40">SOMETHING</span> <br />
                MEANINGFUL.
              </h2>

              <p className="text-xl md:text-2xl text-textSecondary max-w-3xl mb-8 font-medium leading-tight">
                If my design approach and user-focused thinking align with your vision, I'd love the opportunity to collaborate and contribute to your team's success.
              </p>

              <div className="flex items-center gap-3 mb-12 lg:mb-0">
                <div className="w-2 h-2 rounded-full bg-accent animate-pulse shadow-[0_0_8px_rgba(255,106,0,0.8)]"></div>
                <p className="text-sm md:text-base font-mono uppercase tracking-widest text-accent font-bold">
                  Open to UI/UX Design Freelancing and Full-time Product Design Opportunities
                </p>
              </div>
            </div>

            {/* Right Column: Contact & Socials */}
            <div className="lg:w-2/5 flex flex-col gap-16">
              {/* Direct Contact */}
              <div className="flex flex-col gap-8">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <h3 className="text-lg font-bold text-textPrimary uppercase tracking-widest">
                    Direct Contact
                  </h3>
                </div>
                
                <div className="flex flex-col gap-4">
                  <motion.a 
                    href="mailto:priyanshug92769@gmail.com" 
                    whileHover={{ scale: 1.02, x: 5 }}
                    className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-accent/50 hover:bg-accent/5 transition-all duration-300 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all duration-300">
                      <Mail size={20} />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-textSecondary mb-1 font-bold">Email Me</p>
                      <p className="text-sm md:text-lg font-bold text-textPrimary">priyanshug92769@gmail.com</p>
                    </div>
                  </motion.a>

                  <motion.a 
                    href="tel:+919009898406" 
                    whileHover={{ scale: 1.02, x: 5 }}
                    className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-accent/50 hover:bg-accent/5 transition-all duration-300 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all duration-300">
                      <Phone size={20} />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-textSecondary mb-1 font-bold">Call Me</p>
                      <p className="text-lg font-bold text-textPrimary">+91 9009898406</p>
                    </div>
                  </motion.a>
                </div>
              </div>

              {/* Socials */}
              <div className="flex flex-col gap-8">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <h3 className="text-lg font-bold text-textPrimary uppercase tracking-widest">
                    Let's Connect
                  </h3>
                </div>

                <div className="flex flex-wrap gap-3">
                  {[
                    { name: 'LinkedIn', url: SOCIAL_LINKS.linkedin, icon: <Linkedin size={18} /> },
                    { name: 'Behance', url: SOCIAL_LINKS.behance, icon: <ExternalLink size={18} /> },
                    { name: 'Instagram', url: SOCIAL_LINKS.instagram, icon: <Instagram size={18} /> }
                  ].map((item) => (
                    <motion.a 
                      key={item.name} 
                      href={item.url} 
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="px-6 py-4 rounded-full bg-white/5 border border-white/10 flex items-center gap-3 group transition-all duration-300 hover:border-accent/50 hover:bg-accent/10"
                    >
                      <span className="text-textSecondary group-hover:text-accent transition-colors duration-300">
                        {item.icon}
                      </span>
                      <span className="text-sm font-bold text-textSecondary group-hover:text-textPrimary transition-colors duration-300 uppercase tracking-widest">
                        {item.name}
                      </span>
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
