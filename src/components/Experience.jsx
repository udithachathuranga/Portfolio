import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { experiences } from '../data/portfolioData';

const Experience = () => {
  return (
    <section id="experience" className="py-20 relative bg-darkBg/30 border-t border-b border-darkBorder/40">
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 w-[350px] h-[350px] rounded-full bg-accentPrimary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            className="text-3xl sm:text-4xl font-bold font-sans text-slate-100"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Professional Experience
          </motion.h2>
          <motion.div
            className="w-16 h-1 bg-gradient-to-r from-accentPrimary to-accentSecondary mx-auto mt-4 rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          />
          <p className="text-slate-400 mt-4 max-w-md mx-auto">
            My career timeline demonstrating hands-on software development in production environments.
          </p>
        </div>

        <div className="relative border-l border-darkBorder/80 ml-4 md:ml-8 pl-6 md:pl-10 space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className="relative text-left"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
            >
              <span className="absolute -left-[39px] md:-left-[55px] top-1.5 flex items-center justify-center w-8 h-8 rounded-full bg-darkCard border-2 border-accentPrimary text-accentPrimary shadow-lg shadow-black/40 z-10">
                <Briefcase size={14} className="stroke-[2]" />
              </span>

              <div className="glass-panel p-6 sm:p-8 rounded-xl border border-darkBorder/60 transition-all duration-300 hover:border-accentPrimary/20 hover:shadow-lg hover:shadow-accentPrimary/5 group">
                
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-slate-100 group-hover:text-accentPrimary transition-colors duration-300 mb-0.5">
                      {exp.role}
                    </h3>
                    <h4 className="text-base font-semibold text-slate-300">
                      {exp.company}
                    </h4>
                  </div>
                  <span className="inline-block w-fit px-3 py-1 text-xs font-semibold text-accentSecondary bg-accentSecondary/10 border border-accentSecondary/20 rounded-full sm:self-start">
                    {exp.type}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-slate-400 text-sm mb-6">
                  <Calendar size={14} />
                  <span>{exp.period}</span>
                </div>

                <ul className="space-y-3 mb-6">
                  {exp.responsibilities.map((resp, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-slate-300 text-sm sm:text-base leading-relaxed">
                      <CheckCircle2 size={16} className="text-accentPrimary shrink-0 mt-1 stroke-[1.5]" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-darkBorder/40">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-2">Technologies Used:</span>
                  <div className="flex flex-wrap gap-2">
                    {exp.skillsUsed.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded bg-darkCard border border-darkBorder/60 text-xs text-slate-400 font-code"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Experience;
