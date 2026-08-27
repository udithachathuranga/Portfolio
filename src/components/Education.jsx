import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, BookOpen } from 'lucide-react';
import { education } from '../data/portfolioData';

const Education = () => {
  return (
    <section id="education" className="py-20 relative bg-darkBg">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-accentPrimary/5 blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            className="text-3xl sm:text-4xl font-bold font-sans text-slate-100"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Education
          </motion.h2>
          <motion.div
            className="w-16 h-1 bg-gradient-to-r from-accentSecondary to-accentPrimary mx-auto mt-4 rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          />
          <p className="text-slate-400 mt-4 max-w-md mx-auto">
            Academic qualifications establishing the theoretical foundations of my software engineering capabilities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              className="glass-panel p-8 rounded-xl border border-darkBorder/60 text-left flex flex-col justify-between hover:border-accentPrimary/20 hover:shadow-lg hover:shadow-accentPrimary/5 transition-all duration-300 group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-accentPrimary/10 border border-accentPrimary/20 text-accentPrimary group-hover:text-accentSecondary group-hover:bg-accentSecondary/10 group-hover:border-accentSecondary/20 transition-all duration-300">
                    <GraduationCap size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-100 group-hover:text-accentPrimary transition-colors duration-300">
                      {edu.degree}
                    </h3>
                    <p className="text-sm font-semibold text-slate-300">{edu.institution}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-slate-400 font-code bg-darkBg/60 border border-darkBorder/40 w-fit px-2 py-0.5 rounded">
                  <Calendar size={12} />
                  <span>{edu.period}</span>
                </div>

                <p className="text-slate-400 text-sm leading-relaxed pt-2">
                  {edu.details}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-darkBorder/30 flex items-center gap-1 text-[11px] text-slate-500 uppercase tracking-wider font-code">
                <BookOpen size={10} />
                <span>Academic Record Verified</span>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Education;
