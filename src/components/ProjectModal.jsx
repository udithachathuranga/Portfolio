import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Globe, Gitlab, CheckCircle2, Cpu, Wrench } from 'lucide-react';

const ProjectModal = ({ project, isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
          <motion.div
            className="fixed inset-0 bg-black/85 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.div
            className="relative w-full max-w-4xl max-h-[90vh] bg-darkCard border border-darkBorder rounded-2xl shadow-2xl overflow-y-auto z-10 text-left"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full bg-darkBg border border-darkBorder/80 text-slate-400 hover:text-slate-100 hover:bg-darkCardMuted transition-all duration-300 z-20"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            <div className="h-44 sm:h-56 bg-gradient-to-br from-accentPrimary/40 via-darkBg to-accentSecondary/20 relative flex items-end p-6 border-b border-darkBorder/60">
              <div className="absolute inset-0 bg-gradient-to-t from-darkCard to-transparent opacity-80" />
              <div className="relative z-10">
                <span className="inline-block px-2.5 py-1 mb-2 rounded bg-accentPrimary/10 border border-accentPrimary/30 text-xs font-semibold text-accentPrimary font-code">
                  {project.technologies.join(' • ')}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-100">
                  {project.name}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-6">
                  <div>
                    <h4 className="text-lg font-bold text-slate-200 mb-2">Project Overview</h4>
                    <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                      {project.description}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-lg font-bold text-slate-200 mb-3">Key Features</h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {project.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-slate-300 text-sm leading-relaxed">
                          <CheckCircle2 size={16} className="text-accentSecondary shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="space-y-6 bg-darkBg/60 border border-darkBorder/60 p-5 rounded-xl">
                  <div>
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-2">My Role</h4>
                    <span className="text-slate-200 font-bold text-base block">{project.role}</span>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                      <Cpu size={14} /> Tech Stack
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="px-2 py-0.5 rounded bg-darkCard border border-darkBorder text-xs text-slate-300 font-code">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-darkBorder/60 space-y-3">
                    {project.codeLink && (
                      <a
                        href={project.codeLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 w-full py-2.5 bg-darkCard hover:bg-darkCardMuted border border-darkBorder hover:border-slate-500 text-slate-200 text-sm font-semibold rounded-lg transition duration-300"
                      >
                        <Gitlab size={16} />
                        View on GitLab
                      </a>
                    )}
                    {project.demoLink && project.demoLink !== "#" && (
                      <a
                        href={project.demoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 w-full py-2.5 bg-accentPrimary hover:bg-accentPrimary/90 text-slate-100 text-sm font-semibold rounded-lg shadow-md shadow-accentPrimary/10 transition duration-300"
                      >
                        <Globe size={16} />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-darkBorder/40">
                <h4 className="text-lg font-bold text-slate-200 mb-2 flex items-center gap-2">
                  <Wrench size={18} className="text-accentPrimary" />
                  Implementation & Contribution
                </h4>
                <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                  {project.contribution}
                </p>
              </div>

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
