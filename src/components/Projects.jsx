import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Layers } from 'lucide-react';
import { projects } from '../data/portfolioData';
import ProjectModal from './ProjectModal';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  const cardGradients = [
    "from-indigo-600/30 via-slate-900 to-teal-500/20",
    "from-emerald-600/30 via-slate-900 to-indigo-500/20",
    "from-cyan-600/30 via-slate-900 to-rose-500/20",
    "from-rose-600/30 via-slate-900 to-amber-500/20",
    "from-violet-600/30 via-slate-900 to-emerald-500/20",
  ];

  return (
    <section id="projects" className="py-20 relative bg-darkBg overflow-hidden">
      <div className="absolute bottom-1/3 left-10 w-[300px] h-[300px] rounded-full bg-accentSecondary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            className="text-3xl sm:text-4xl font-bold font-sans text-slate-100"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Featured Projects
          </motion.h2>
          <motion.div
            className="w-16 h-1 bg-gradient-to-r from-accentPrimary to-accentSecondary mx-auto mt-4 rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          />
          <p className="text-slate-400 mt-4 max-w-md mx-auto">
            A showcase of business platforms, full-stack portals, and interactive UI applications built with modern frameworks.
          </p>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {projects.map((project, index) => {
            const gradient = cardGradients[index % cardGradients.length];
            return (
              <motion.div
                key={project.id}
                className="glass-panel rounded-xl border border-darkBorder/60 overflow-hidden flex flex-col justify-between text-left h-full transition-all duration-300 hover:border-accentPrimary/30 hover:shadow-xl hover:shadow-accentPrimary/5 cursor-pointer group"
                variants={cardVariants}
                onClick={() => handleOpenModal(project)}
              >
                <div>
                  <div className={`h-48 bg-gradient-to-tr ${gradient} relative flex items-center justify-center p-6 border-b border-darkBorder/50 overflow-hidden`}>
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
                    
                    <div className="absolute top-4 left-4 font-code text-[10px] text-slate-500/70 select-none opacity-40 group-hover:opacity-60 transition-opacity duration-300">
                      &#60;project-{project.id}&#62;
                    </div>
                    
                    <div className="relative z-10 w-14 h-14 rounded-full bg-darkBg/90 border border-darkBorder/80 flex items-center justify-center text-slate-400 group-hover:text-accentPrimary group-hover:border-accentPrimary/40 group-hover:scale-110 transition-all duration-300 shadow-xl">
                      <Layers size={24} className="stroke-[1.5]" />
                    </div>

                    <div className="absolute bottom-4 right-4 text-xs font-semibold text-slate-400/80 bg-darkBg/90 border border-darkBorder/80 px-2 py-0.5 rounded flex items-center gap-1 font-code">
                      <span>Spec</span>
                      <ExternalLink size={10} />
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-slate-100 group-hover:text-accentPrimary transition-colors duration-300 mb-2">
                      {project.name}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed mb-4 line-clamp-3">
                      {project.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 border-t border-darkBorder/20 flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded bg-darkCardMuted/50 border border-darkBorder/50 text-[11px] text-slate-400 font-code"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="px-2 py-0.5 rounded bg-darkCardMuted/50 border border-darkBorder/50 text-[11px] text-slate-400 font-code">
                      +{project.technologies.length - 3}
                    </span>
                  )}
                </div>

              </motion.div>
            );
          })}
        </motion.div>

        <ProjectModal
          project={selectedProject}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />

      </div>
    </section>
  );
};

export default Projects;
