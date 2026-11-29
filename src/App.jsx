import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechStackBanner from './components/TechStackBanner';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import AchievementsSection from './components/AchievementsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import StackSpecsModal from './components/StackSpecsModal';

function App() {
  const [isStackModalOpen, setIsStackModalOpen] = useState(false);

  return (
    <div className="relative min-h-screen text-zinc-100 flex flex-col justify-between selection:bg-cyan-500/30 selection:text-cyan-200">
      
      {/* Background Crumpled Paper Texture & Overlay */}
      <div className="bg-textured-paper" />
      <div className="bg-texture-overlay" />

      {/* Navigation Header */}
      <Navbar onOpenStackModal={() => setIsStackModalOpen(true)} />

      {/* Main Content Sections */}
      <main className="flex-1 space-y-4">
        <Hero onOpenStackModal={() => setIsStackModalOpen(true)} />
        <AboutSection />
        <TechStackBanner />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <AchievementsSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer onOpenStackModal={() => setIsStackModalOpen(true)} />

      {/* Tech Stack Specs Modal */}
      <StackSpecsModal
        isOpen={isStackModalOpen}
        onClose={() => setIsStackModalOpen(false)}
      />
    </div>
  );
}

export default App;
