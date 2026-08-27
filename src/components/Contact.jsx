import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Linkedin, Gitlab, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 relative bg-darkBg overflow-hidden">
      <div className="absolute bottom-10 right-10 w-[300px] h-[300px] rounded-full bg-accentPrimary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            className="text-3xl sm:text-4xl font-bold font-sans text-slate-100"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Let's Build Something Together
          </motion.h2>
          <motion.div
            className="w-16 h-1 bg-gradient-to-r from-accentPrimary to-accentSecondary mx-auto mt-4 rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          />
          <p className="text-slate-400 mt-4 max-w-md mx-auto">
            Have a project, opportunity, or idea you'd like to discuss? Feel free to reach out.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          <motion.div
            className="lg:col-span-5 space-y-6 text-left"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="glass-panel p-6 sm:p-8 rounded-xl border border-darkBorder/60 space-y-6">
              <h3 className="text-xl font-bold text-slate-200 border-b border-darkBorder/40 pb-4">
                Contact Information
              </h3>
              
              <div className="space-y-4">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-4 p-3.5 rounded-lg bg-darkBg/50 border border-darkBorder/40 hover:border-accentPrimary/40 transition duration-300 group"
                >
                  <div className="p-2.5 rounded-lg bg-accentPrimary/10 border border-accentPrimary/20 text-accentPrimary group-hover:text-slate-100 group-hover:bg-accentPrimary transition-all duration-300">
                    <Mail size={18} />
                  </div>
                  <div>
                    <span className="block text-xs text-slate-400 uppercase tracking-wider">Email Me</span>
                    <span className="text-slate-200 text-sm sm:text-base break-all font-code">{personalInfo.email}</span>
                  </div>
                </a>

                <a
                  href={`tel:${personalInfo.phone}`}
                  className="flex items-center gap-4 p-3.5 rounded-lg bg-darkBg/50 border border-darkBorder/40 hover:border-accentSecondary/40 transition duration-300 group"
                >
                  <div className="p-2.5 rounded-lg bg-accentSecondary/10 border border-accentSecondary/20 text-accentSecondary group-hover:text-slate-900 group-hover:bg-accentSecondary transition-all duration-300">
                    <Phone size={18} />
                  </div>
                  <div>
                    <span className="block text-xs text-slate-400 uppercase tracking-wider">Call Me</span>
                    <span className="text-slate-200 text-sm sm:text-base font-code">{personalInfo.phone}</span>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-3.5 rounded-lg bg-darkBg/50 border border-darkBorder/40">
                  <div className="p-2.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <span className="block text-xs text-slate-400 uppercase tracking-wider">Location</span>
                    <span className="text-slate-200 text-sm sm:text-base">{personalInfo.location}</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-darkBorder/40">
                <span className="block text-xs text-slate-400 uppercase tracking-wider mb-3">Connect Digitally</span>
                <div className="flex items-center gap-3">
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded bg-darkBg border border-darkBorder/80 text-slate-400 hover:text-accentPrimary hover:border-accentPrimary transition-all duration-300"
                    aria-label="LinkedIn"
                  >
                    <Linkedin size={18} />
                  </a>
                  <a
                    href={personalInfo.gitlab}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded bg-darkBg border border-darkBorder/80 text-slate-400 hover:text-accentSecondary hover:border-accentSecondary transition-all duration-300"
                    aria-label="GitLab"
                  >
                    <Gitlab size={18} />
                  </a>
                </div>
              </div>

            </div>
          </motion.div>

          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="glass-panel p-6 sm:p-8 rounded-xl border border-darkBorder/60 relative">
              
              <form onSubmit={handleSubmit} className="space-y-5 text-left">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your Name"
                      className={`w-full px-4 py-3 bg-darkBg/60 border rounded-lg text-slate-100 placeholder-slate-500 text-sm transition duration-300 focus:bg-darkBg ${
                        errors.name ? 'border-rose-500/80 focus:border-rose-500' : 'border-darkBorder focus:border-accentPrimary'
                      }`}
                    />
                    {errors.name && (
                      <span className="flex items-center gap-1 text-[11px] text-rose-400 mt-0.5">
                        <AlertCircle size={10} /> {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Email</label>
                    <input
                      type="text"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your.email@example.com"
                      className={`w-full px-4 py-3 bg-darkBg/60 border rounded-lg text-slate-100 placeholder-slate-500 text-sm transition duration-300 focus:bg-darkBg ${
                        errors.email ? 'border-rose-500/80 focus:border-rose-500' : 'border-darkBorder focus:border-accentPrimary'
                      }`}
                    />
                    {errors.email && (
                      <span className="flex items-center gap-1 text-[11px] text-rose-400 mt-0.5">
                        <AlertCircle size={10} /> {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="subject" className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project Proposal / Collaboration Inquiry"
                    className={`w-full px-4 py-3 bg-darkBg/60 border rounded-lg text-slate-100 placeholder-slate-500 text-sm transition duration-300 focus:bg-darkBg ${
                      errors.subject ? 'border-rose-500/80 focus:border-rose-500' : 'border-darkBorder focus:border-accentPrimary'
                    }`}
                  />
                  {errors.subject && (
                    <span className="flex items-center gap-1 text-[11px] text-rose-400 mt-0.5">
                      <AlertCircle size={10} /> {errors.subject}
                    </span>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Details about your project proposal or requirements..."
                    className={`w-full px-4 py-3 bg-darkBg/60 border rounded-lg text-slate-100 placeholder-slate-500 text-sm transition duration-300 focus:bg-darkBg resize-none ${
                      errors.message ? 'border-rose-500/80 focus:border-rose-500' : 'border-darkBorder focus:border-accentPrimary'
                    }`}
                  />
                  {errors.message && (
                    <span className="flex items-center gap-1 text-[11px] text-rose-400 mt-0.5">
                      <AlertCircle size={10} /> {errors.message}
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 w-full py-3.5 bg-accentPrimary hover:bg-accentPrimary/90 disabled:bg-indigo-800 disabled:cursor-not-allowed text-slate-100 font-semibold rounded-lg shadow-lg shadow-accentPrimary/20 transition duration-300 cursor-pointer"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-slate-300 border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send size={16} />
                      Send Message
                    </>
                  )}
                </button>
              </form>

              {submitSuccess && (
                <motion.div
                  className="absolute inset-0 bg-darkCard/95 border border-accentSecondary/30 rounded-xl flex flex-col items-center justify-center p-6 text-center z-20"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <CheckCircle2 size={48} className="text-accentSecondary mb-4 animate-bounce" />
                  <h4 className="text-xl font-bold text-slate-100 mb-1">Message Sent Successfully!</h4>
                  <p className="text-slate-400 text-sm max-w-sm">
                    Thank you for reaching out. I'll get back to you as soon as possible via email.
                  </p>
                </motion.div>
              )}

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
