
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Education from './components/Education';
import WhyChooseMe from './components/WhyChooseMe';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIConsultant from './components/AIConsultant';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar scrolled={scrolled} />
      
      <main className="flex-grow">
        <section id="home">
          <Hero />
        </section>
        
        <section id="about" className="py-20">
          <About />
        </section>
        
        <section id="services" className="py-20 bg-slate-100">
          <Services />
        </section>
        
        <section id="skills" className="py-20">
          <Skills />
        </section>
        
        <section id="experience" className="py-20 bg-slate-100">
          <Experience />
        </section>
        
        <section id="education" className="py-20">
          <Education />
        </section>

        <section id="why-me" className="py-20 bg-navy-blue text-white">
          <WhyChooseMe />
        </section>

        {/* Feature: AI Assistant for Tax Queries */}
        <section className="py-20 bg-emerald-50">
          <AIConsultant />
        </section>
        
        <section id="contact" className="py-20">
          <Contact />
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;
