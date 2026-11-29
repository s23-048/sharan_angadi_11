import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Server, BrainCircuit, Database, Wrench, CheckCircle2 } from 'lucide-react';
import { technicalSkills } from '../data/portfolioData';

export default function SkillsSection() {
  const [activeTab, setActiveTab] = useState('all');

  const categories = [
    { id: 'all', label: 'All Skills', icon: Code2 },
    { id: 'languages', label: 'Languages', icon: Code2 },
    { id: 'aiMl', label: 'AI / ML & Vector DBs', icon: BrainCircuit },
    { id: 'backend', label: 'Backend & APIs', icon: Server },
    { id: 'databases', label: 'Databases & Caching', icon: Database },
    { id: 'tools', label: 'Tools & DevOps', icon: Wrench },
  ];

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/50 border border-cyan-800/60 text-cyan-300 text-xs font-mono mb-3">
            <BrainCircuit className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Technical Skills & Tooling
          </h2>
          <p className="mt-3 text-zinc-400 max-w-2xl mx-auto text-sm sm:text-base">
            Engineered across systems programming, neural retrieval pipelines, and scalable cloud architectures.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-cyan-500/20 border border-cyan-400 text-cyan-300 shadow-md shadow-cyan-500/10'
                    : 'bg-zinc-900/60 border border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-zinc-400'}`} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Languages */}
          {(activeTab === 'all' || activeTab === 'languages') && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="glass-panel p-6 rounded-2xl border border-zinc-800 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-4 pb-3 border-b border-zinc-800">
                  <div className="p-2.5 rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-cyan-400">
                    <Code2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-base">Programming Languages</h3>
                    <p className="text-xs text-zinc-400">Core system & script development</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {technicalSkills.languages.map((skill) => (
                    <div key={skill.name} className="p-3 rounded-xl bg-zinc-900/70 border border-zinc-800 hover:border-zinc-700 transition-colors">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold text-white font-mono text-sm">{skill.name}</span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800">
                          {skill.level}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400">{skill.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* AI / ML */}
          {(activeTab === 'all' || activeTab === 'aiMl') && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="glass-panel p-6 rounded-2xl border border-zinc-800 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-4 pb-3 border-b border-zinc-800">
                  <div className="p-2.5 rounded-lg bg-indigo-500/15 border border-indigo-500/30 text-indigo-400">
                    <BrainCircuit className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-base">AI, ML & Vector Retrieval</h3>
                    <p className="text-xs text-zinc-400">RAG pipelines, embeddings & models</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {technicalSkills.aiMl.map((skill) => (
                    <div key={skill.name} className="p-3 rounded-xl bg-zinc-900/70 border border-zinc-800 hover:border-zinc-700 transition-colors">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold text-indigo-200 font-mono text-sm">{skill.name}</span>
                        <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400" />
                      </div>
                      <p className="text-xs text-zinc-400">{skill.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Backend */}
          {(activeTab === 'all' || activeTab === 'backend') && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="glass-panel p-6 rounded-2xl border border-zinc-800 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-4 pb-3 border-b border-zinc-800">
                  <div className="p-2.5 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
                    <Server className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-base">Backend & Networking</h3>
                    <p className="text-xs text-zinc-400">Scalable servers & async event streams</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {technicalSkills.backend.map((skill) => (
                    <div key={skill.name} className="p-3 rounded-xl bg-zinc-900/70 border border-zinc-800 hover:border-zinc-700 transition-colors">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold text-emerald-200 font-mono text-sm">{skill.name}</span>
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      </div>
                      <p className="text-xs text-zinc-400">{skill.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Databases */}
          {(activeTab === 'all' || activeTab === 'databases') && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="glass-panel p-6 rounded-2xl border border-zinc-800 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-4 pb-3 border-b border-zinc-800">
                  <div className="p-2.5 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-400">
                    <Database className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-base">Databases & Caching</h3>
                    <p className="text-xs text-zinc-400">In-memory queues & structured stores</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {technicalSkills.databases.map((skill) => (
                    <div key={skill.name} className="p-3 rounded-xl bg-zinc-900/70 border border-zinc-800 hover:border-zinc-700 transition-colors">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold text-amber-200 font-mono text-sm">{skill.name}</span>
                        <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                      </div>
                      <p className="text-xs text-zinc-400">{skill.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Tools & DevOps */}
          {(activeTab === 'all' || activeTab === 'tools') && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="glass-panel p-6 rounded-2xl border border-zinc-800 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-4 pb-3 border-b border-zinc-800">
                  <div className="p-2.5 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-400">
                    <Wrench className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-base">Tools, Git & DevOps</h3>
                    <p className="text-xs text-zinc-400">Version control, cloud & containers</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {technicalSkills.tools.map((skill) => (
                    <div key={skill.name} className="p-3 rounded-xl bg-zinc-900/70 border border-zinc-800 hover:border-zinc-700 transition-colors">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold text-rose-200 font-mono text-sm">{skill.name}</span>
                        <CheckCircle2 className="w-3.5 h-3.5 text-rose-400" />
                      </div>
                      <p className="text-xs text-zinc-400">{skill.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

        </div>

      </div>
    </section>
  );
}
