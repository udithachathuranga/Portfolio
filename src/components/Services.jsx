import React from 'react';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { services } from '../data/portfolioData';

const ServiceIcon = ({ name, className }) => {
  const IconComponent = LucideIcons[name] || LucideIcons.Layers;
  return <IconComponent className={className} size={28} />;
};

const Services = () => {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  return (
    <section id="services" className="py-20 relative bg-darkBg/50 border-t border-b border-darkBorder/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            className="text-3xl sm:text-4xl font-bold font-sans text-slate-100"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            What I Do
          </motion.h2>
          <motion.div
            className="w-16 h-1 bg-gradient-to-r from-accentSecondary to-accentPrimary mx-auto mt-4 rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          />
          <p className="text-slate-400 mt-4 max-w-lg mx-auto">
            Practical full-stack services focused on delivering high-quality web solutions.
          </p>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="glass-panel glass-panel-hover p-8 rounded-xl border border-darkBorder/50 flex flex-col justify-between text-left h-full group"
              variants={cardVariants}
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-lg bg-accentPrimary/10 border border-accentPrimary/20 flex items-center justify-center text-accentPrimary group-hover:text-accentSecondary group-hover:bg-accentSecondary/10 group-hover:border-accentSecondary/20 transition-all duration-300">
                  <ServiceIcon name={service.icon} />
                </div>
                
                <h3 className="text-xl font-bold text-slate-100 group-hover:text-accentPrimary transition-colors duration-300">
                  {service.title}
                </h3>
                
                <p className="text-slate-400 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Services;
