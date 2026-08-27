import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Gitlab, Mail, ArrowRight, Download } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const Hero = () => {
  const handleScrollTo = (id) => {
    const target = document.querySelector(id);
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden tech-grid-bg"
    >
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-accentPrimary/10 blur-[120px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[400px] h-[400px] rounded-full bg-accentSecondary/10 blur-[130px] pointer-events-none animate-pulse-slow animate-delay-200" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          <motion.div
            className="lg:col-span-7 flex flex-col justify-center space-y-6 text-left"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div>
              <motion.span
                className="inline-block px-3 py-1 mb-4 rounded-full text-xs font-semibold text-accentSecondary bg-accentSecondary/10 border border-accentSecondary/20 uppercase tracking-widest"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                Available for Roles
              </motion.span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold font-sans text-slate-100 leading-tight">
                Hi, I'm{' '}
                <span className="bg-gradient-to-r from-accentPrimary to-accentSecondary bg-clip-text text-transparent">
                  {personalInfo.name}
                </span>
              </h1>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-slate-400 mt-2">
                Software Engineer / Associate Software Engineer
              </h2>
            </div>

            <p className="text-slate-300 text-base sm:text-lg max-w-xl leading-relaxed">
              Building scalable, user-focused web applications and solving real-world problems through clean and modern software engineering.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {['React', 'Next.js', 'Java', 'Spring Boot', 'Laravel', 'PostgreSQL', 'JavaScript'].map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded bg-darkCard border border-darkBorder/60 text-xs text-slate-400 font-code"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={() => handleScrollTo('#projects')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-accentPrimary hover:bg-accentPrimary/90 text-slate-100 font-semibold rounded-lg shadow-lg shadow-accentPrimary/25 hover:shadow-accentPrimary/40 transition duration-300 cursor-pointer group"
              >
                View My Work
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => handleScrollTo('#contact')}
                className="inline-flex items-center justify-center px-6 py-3 border border-darkBorder hover:border-slate-500 bg-darkCard/50 hover:bg-darkCard text-slate-200 font-semibold rounded-lg transition duration-300 cursor-pointer"
              >
                Contact Me
              </button>

              <a
                href={personalInfo.cvUrl}
                download
                className="inline-flex items-center justify-center gap-1.5 text-sm text-slate-400 hover:text-accentSecondary transition-colors duration-300 mt-2 sm:mt-0"
              >
                <Download size={15} />
                Download CV
              </a>
            </div>

            <div className="flex items-center space-x-4 pt-6 border-t border-darkBorder/55 w-fit">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-accentPrimary transition-colors duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href={personalInfo.gitlab}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-accentSecondary transition-colors duration-300"
                aria-label="GitLab"
              >
                <Gitlab size={20} />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="text-slate-400 hover:text-rose-400 transition-colors duration-300"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </motion.div>

          <motion.div
            className="lg:col-span-5 w-full flex justify-center"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="w-full max-w-lg glass-panel rounded-xl overflow-hidden border border-darkBorder shadow-2xl relative font-code text-xs sm:text-sm">
              <div className="flex items-center justify-between px-4 py-3 bg-darkBg/60 border-b border-darkBorder/60">
                <div className="flex items-center space-x-1.5">
                  <div className="w-3 h-3 rounded-full bg-rose-500" />
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                </div>
                <div className="text-slate-500 text-[11px] font-medium">developer.js</div>
                <div className="w-12" />
              </div>

              <div className="p-5 space-y-1.5 text-left text-slate-300 overflow-x-auto leading-relaxed">
                <div>
                  <span className="text-pink-500">const</span>{' '}
                  <span className="text-blue-400">developer</span> = &#123;
                </div>
                <div className="pl-4">
                  <span className="text-slate-400">name:</span>{' '}
                  <span className="text-emerald-400">"{personalInfo.name}"</span>,
                </div>
                <div className="pl-4">
                  <span className="text-slate-400">title:</span>{' '}
                  <span className="text-emerald-400">"Software Engineer"</span>,
                </div>
                <div className="pl-4">
                  <span className="text-slate-400">skills:</span> [
                </div>
                <div className="pl-8 text-amber-300">
                  'React', 'Next.js', 'Java', 'Spring Boot',
                </div>
                <div className="pl-8 text-amber-300">
                  'Laravel', 'PostgreSQL', 'JavaScript'
                </div>
                <div className="pl-4">],</div>
                <div className="pl-4">
                  <span className="text-slate-400">location:</span>{' '}
                  <span className="text-emerald-400">"{personalInfo.location}"</span>,
                </div>
                <div className="pl-4">
                  <span className="text-slate-400">experience:</span>{' '}
                  <span className="text-sky-400">true</span>,
                </div>
                <div className="pl-4">
                  <span className="text-slate-400">passionateAbout:</span> [
                </div>
                <div className="pl-8 text-amber-300">
                  'Clean Code', 'Scalability', 'System Design'
                </div>
                <div className="pl-4">]</div>
                <div>&#125;;</div>
                <div className="pt-2 text-slate-500">// Executing core developer process...</div>
                <div>
                  <span className="text-pink-500">if</span> (developer.experience) &#123;
                </div>
                <div className="pl-4">
                  <span className="text-blue-400">console</span>.
                  <span className="text-yellow-400">log</span>(
                  <span className="text-emerald-400">"Building digital solutions..."</span>
                  );
                </div>
                <div>&#125;</div>
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};

export default Hero;
