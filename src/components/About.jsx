import React from 'react';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { aboutInfo } from '../data/portfolioData';

const HighlightIcon = ({ name, className }) => {
  const IconComponent = LucideIcons[name] || LucideIcons.HelpCircle;
  return <IconComponent className={className} size={32} />;
};

const About = () => {
  return (
    <section id="about" className="py-20 relative bg-darkBg overflow-hidden">
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-accentPrimary/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            className="text-3xl sm:text-4xl font-bold font-sans text-slate-100"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            About Me
          </motion.h2>
          <motion.div
            className="w-16 h-1 bg-gradient-to-r from-accentPrimary to-accentSecondary mx-auto mt-4 rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <motion.div
            className="lg:col-span-5 space-y-6 text-left"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="text-2xl font-bold text-slate-200">
              Transforming business problems into robust software
            </h3>
            {aboutInfo.bio.map((paragraph, index) => (
              <p key={index} className="text-slate-300 leading-relaxed text-base sm:text-lg">
                {paragraph}
              </p>
            ))}
            <div className="pt-2">
              <span className="text-slate-400 text-sm">
                Primary Stack: <span className="text-slate-300 font-semibold">React, Next.js, Java, Spring Boot, Laravel, PostgreSQL</span>
              </span>
            </div>
          </motion.div>

          <motion.div
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {aboutInfo.highlights.map((highlight, index) => (
              <div
                key={index}
                className="glass-panel glass-panel-hover p-6 rounded-xl border border-darkBorder/60 flex flex-col justify-between text-left group"
              >
                <div className="mb-4 text-accentPrimary group-hover:text-accentSecondary transition-colors duration-300">
                  <HighlightIcon name={highlight.icon} className="stroke-[1.5]" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-100 mb-2">
                    {highlight.title}
                  </h4>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {highlight.description}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
        
      </div>
    </section>
  );
};

export default About;
