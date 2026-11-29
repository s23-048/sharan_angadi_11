import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="relative min-h-screen text-zinc-100 flex flex-col justify-between selection:bg-cyan-500/30 selection:text-cyan-200">
      
      {/* Background Crumpled Paper Texture & Overlay */}
      <div className="bg-textured-paper" />
      <div className="bg-texture-overlay" />

      {/* Navigation Header */}
      <Navbar />

      {/* Main Content Sections: About, Experience, Projects, Contact */}
      <main className="flex-1 space-y-4">
        <Hero />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
