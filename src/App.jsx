import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Activity from './components/Activity';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-darkBg min-h-screen text-slate-200 selection:bg-accentPrimary/35 selection:text-slate-100 relative">
      <div className="fixed inset-0 z-0 bg-darkBg pointer-events-none" />
      
      <Navbar />

      <main className="relative z-10">
        <Hero />
        <About />
        <Services />
        <Skills />
        <Experience />
        <Projects />
        <Activity />
        <Education />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
