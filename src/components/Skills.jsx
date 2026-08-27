import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Server, Database, Lock, Wrench, ChevronRight } from 'lucide-react';
import { skills } from '../data/portfolioData';

const categoryConfig = {
  frontend: {
    title: "Frontend Development",
    icon: Layout,
    colorClass: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
    glowClass: "group-hover:border-indigo-500/30 group-hover:shadow-indigo-500/5",
  },
  backend: {
    title: "Backend Development",
    icon: Server,
    colorClass: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    glowClass: "group-hover:border-emerald-500/30 group-hover:shadow-emerald-500/5",
  },
  database: {
    title: "Database Systems",
    icon: Database,
    colorClass: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
    glowClass: "group-hover:border-cyan-500/30 group-hover:shadow-cyan-500/5",
  },
  security: {
    title: "Authentication & Security",
    icon: Lock,
    colorClass: "text-amber-400 bg-amber-500/10 border-amber-500/20",
    glowClass: "group-hover:border-amber-500/30 group-hover:shadow-amber-500/5",
  },
  tools: {
    title: "Tools & Technologies",
    icon: Wrench,
    colorClass: "text-rose-400 bg-rose-500/10 border-rose-500/20",
    glowClass: "group-hover:border-rose-500/30 group-hover:shadow-rose-500/5",
  }
};

const Skills = () => {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  return (
    <section id="skills" className="py-20 relative bg-darkBg overflow-hidden">
      <div className="absolute top-1/3 right-0 w-[250px] h-[250px] rounded-full bg-accentSecondary/5 blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            className="text-3xl sm:text-4xl font-bold font-sans text-slate-100"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Technical Expertise
          </motion.h2>
          <motion.div
            className="w-16 h-1 bg-gradient-to-r from-accentPrimary to-accentSecondary mx-auto mt-4 rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          />
          <p className="text-slate-400 mt-4 max-w-md mx-auto">
            Categorized overview of languages, frameworks, databases, and development utilities I have hands-on experience with.
          </p>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {Object.entries(skills).map(([key, list]) => {
            const config = categoryConfig[key];
            const Icon = config.icon;
            
            return (
              <motion.div
                key={key}
                className={`glass-panel p-6 rounded-xl border border-darkBorder/60 flex flex-col justify-between text-left h-full transition-all duration-300 group ${config.glowClass}`}
                variants={cardVariants}
              >
                <div>
                  <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-darkBorder/40">
                    <div className={`p-2 rounded-lg ${config.colorClass} border`}>
                      <Icon size={22} className="stroke-[1.5]" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-100">
                      {config.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {list.map((skill, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm bg-darkCardMuted/50 border border-darkBorder/50 text-slate-300 hover:text-slate-100 hover:border-accentSecondary/30 hover:bg-darkCard transition-all duration-300 group-hover:translate-x-0"
                      >
                        <ChevronRight size={12} className="text-accentSecondary opacity-60" />
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
};

export default Skills;
