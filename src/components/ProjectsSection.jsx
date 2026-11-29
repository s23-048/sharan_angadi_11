import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code, ExternalLink, Github, Sparkles, Terminal, Cpu, Database, ChevronRight, Layers, CheckCircle2, X } from 'lucide-react';
import { projects } from '../data/portfolioData';

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/50 border border-cyan-800/60 text-cyan-300 text-xs font-mono mb-3">
            <Terminal className="w-3.5 h-3.5" />
            <span>Featured Engineering Work</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Key Software & AI Projects
          </h2>
          <p className="mt-3 text-zinc-400 max-w-2xl mx-auto text-sm sm:text-base">
            End-to-end distributed systems, neural code indexing, and predictive intelligence models.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((proj, idx) => (
            <motion.div
              key={proj.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-panel rounded-2xl flex flex-col justify-between overflow-hidden border border-zinc-800 hover:border-cyan-500/40 transition-all duration-300 group"
            >
              <div>
                {/* Top Banner / Category Badge */}
                <div className="p-6 pb-4 border-b border-zinc-800/80 bg-zinc-950/40 flex items-center justify-between">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 bg-cyan-950/80 border border-cyan-800/60 px-2.5 py-1 rounded-md">
                    {proj.badge}
                  </span>
                  <span className="text-xs font-mono text-zinc-500">
                    Proj 0{idx + 1}
                  </span>
                </div>

                {/* Content Body */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {proj.title}
                  </h3>
                  <p className="text-sm font-medium text-zinc-400 mt-1 mb-4">
                    {proj.subtitle}
                  </p>

                  {/* Highlight Stat Pill */}
                  <div className="mb-5 p-3 rounded-xl bg-zinc-900/80 border border-zinc-800 text-xs text-zinc-300 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400 flex-shrink-0" />
                    <span className="font-semibold text-white">{proj.stats}</span>
                  </div>

                  {/* Bullet points */}
                  <ul className="space-y-2.5 text-xs text-zinc-300 mb-6">
                    {proj.details.slice(0, 3).map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 mt-0.5 flex-shrink-0" />
                        <span className="leading-relaxed">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Bottom Tech Pills & Actions */}
              <div className="p-6 pt-0 mt-auto">
                <div className="pt-4 border-t border-zinc-800/80 mb-5 flex flex-wrap gap-1.5">
                  {proj.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded text-[11px] font-mono bg-zinc-900 text-zinc-400 border border-zinc-800 group-hover:border-zinc-700 transition-colors"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setSelectedProject(proj)}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-zinc-800/80 hover:bg-cyan-950/50 hover:border-cyan-500/40 border border-zinc-700 text-xs font-semibold text-zinc-200 hover:text-cyan-300 transition-all"
                  >
                    <span>View Architecture</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                  <a
                    href={proj.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-xl bg-zinc-800/60 hover:bg-zinc-700 border border-zinc-700 text-zinc-300 hover:text-white transition-all"
                    aria-label={`GitHub Repository for ${proj.title}`}
                  >
                    <Github className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* In-depth Architecture Modal */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="glass-panel w-full max-w-2xl rounded-2xl border border-zinc-700 overflow-hidden shadow-2xl relative"
              >
                {/* Modal Header */}
                <div className="p-6 bg-zinc-950/90 border-b border-zinc-800 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
                      {selectedProject.badge} • Architecture Overview
                    </span>
                    <h3 className="text-2xl font-bold text-white mt-1">
                      {selectedProject.title}
                    </h3>
                    <p className="text-sm text-zinc-400 font-mono">
                      {selectedProject.subtitle}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Modal Content */}
                <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
                  <div>
                    <h4 className="text-sm font-semibold text-zinc-300 mb-2">Key Metric / Benchmark</h4>
                    <div className="p-3 rounded-xl bg-cyan-950/30 border border-cyan-800/50 text-cyan-300 text-sm font-mono flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-400" />
                      <span>{selectedProject.stats}</span>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-zinc-300 mb-2">Engineering & Architectural Implementation</h4>
                    <ul className="space-y-3">
                      {selectedProject.details.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-zinc-300">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-1 flex-shrink-0" />
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-zinc-300 mb-2">Tech Stack Breakdown</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1.5 rounded-lg text-xs font-mono bg-zinc-900 border border-zinc-700 text-zinc-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="p-4 bg-zinc-950/90 border-t border-zinc-800 flex justify-end gap-3">
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>View on GitHub</span>
                  </a>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="px-4 py-2 rounded-xl bg-zinc-800 text-zinc-300 hover:text-white text-xs font-medium"
                  >
                    Close
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
