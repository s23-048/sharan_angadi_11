import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Calendar, Award, Binary, Layers, Database, Cpu, BrainCircuit, Bot, BookOpen, CheckCircle } from 'lucide-react';
import { education, coreFundamentals, portfolioInfo } from '../data/portfolioData';

export default function AboutSection() {
  const iconMap = {
    Binary: Binary,
    Layers: Layers,
    Database: Database,
    Cpu: Cpu,
    BrainCircuit: BrainCircuit,
    Bot: Bot
  };

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950/50 border border-indigo-800/60 text-indigo-300 text-xs font-mono mb-3">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Profile & Fundamentals</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Education & Core Foundations
          </h2>
          <p className="mt-3 text-zinc-400 max-w-2xl mx-auto text-sm sm:text-base">
            Grounded in rigorous computer science principles, high-performance systems engineering, and state-of-the-art AI architectures.
          </p>
        </div>

        {/* Education Hero Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-panel rounded-2xl p-6 sm:p-8 mb-12 border border-zinc-700/60 shadow-xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-zinc-800/80">
            <div className="flex items-start gap-4">
              <div className="p-3.5 rounded-xl bg-indigo-500/15 border border-indigo-500/30 text-indigo-400 mt-1">
                <GraduationCap className="w-7 h-7" />
              </div>
              <div>
                <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider font-semibold">
                  Undergraduate Program
                </span>
                <h3 className="text-2xl font-bold text-white mt-1">
                  {education.institution}
                </h3>
                <p className="text-base text-zinc-300 font-medium mt-0.5">
                  {education.degree}
                </p>
              </div>
            </div>

            {/* Badges */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-zinc-900/90 border border-zinc-700 text-xs font-mono text-zinc-300">
                <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                <span>{education.duration}</span>
              </div>
              <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-zinc-900/90 border border-zinc-700 text-xs font-mono text-zinc-300">
                <MapPin className="w-3.5 h-3.5 text-zinc-400" />
                <span>{education.location}</span>
              </div>
              <div className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-emerald-950/60 border border-emerald-700/60 text-xs font-mono text-emerald-300 font-semibold shadow-sm">
                <Award className="w-4 h-4 text-emerald-400" />
                <span>CGPA: {education.cgpa} / 10.0</span>
              </div>
            </div>
          </div>

          <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {education.highlights.map((highlight, index) => (
              <div key={index} className="flex items-start gap-3 text-sm text-zinc-300">
                <CheckCircle className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                <span>{highlight}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Core Fundamentals Grid */}
        <div>
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-sm bg-cyan-400"></span>
            <span>Core Computer Science Fundamentals</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {coreFundamentals.map((item, index) => {
              const IconComponent = iconMap[item.icon] || Binary;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="glass-panel glass-panel-hover p-5 rounded-xl border border-zinc-800"
                >
                  <div className="flex items-center gap-3 mb-2.5">
                    <div className="p-2.5 rounded-lg bg-zinc-800/80 border border-zinc-700 text-cyan-400">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h4 className="font-semibold text-white text-base">
                      {item.title}
                    </h4>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed pl-1">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
