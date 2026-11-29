import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Calendar, Award, Code2, Server, BrainCircuit, Database, Wrench, Trophy, CheckCircle, User } from 'lucide-react';
import { education, technicalSkills, achievements, portfolioInfo } from '../data/portfolioData';

export default function AboutSection() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/50 border border-cyan-800/60 text-cyan-300 text-xs font-mono mb-3">
            <User className="w-3.5 h-3.5" />
            <span>Profile & Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            About Me
          </h2>
          <p className="mt-3 text-zinc-400 max-w-2xl mx-auto text-sm sm:text-base">
            Undergraduate Computer Science engineer specializing in Artificial Intelligence, Machine Learning architectures, and high-performance backend systems.
          </p>
        </div>

        {/* Education Hero Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-panel rounded-2xl p-6 sm:p-8 mb-10 border border-zinc-700/60 shadow-xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-zinc-800/80">
            <div className="flex items-start gap-4">
              <div className="p-3.5 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-400 mt-1">
                <GraduationCap className="w-7 h-7" />
              </div>
              <div>
                <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider font-semibold">
                  Education & Degree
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

        {/* Integrated Technical Skills & Competencies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          
          {/* Languages */}
          <div className="glass-panel p-5 rounded-xl border border-zinc-800">
            <div className="flex items-center gap-2.5 mb-3 text-cyan-400 font-semibold text-sm">
              <Code2 className="w-4 h-4" />
              <span className="text-white">Programming Languages</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {technicalSkills.languages.map((item) => (
                <span
                  key={item.name}
                  className="px-3 py-1 rounded-lg text-xs font-mono bg-zinc-900 border border-zinc-700/80 text-zinc-200"
                >
                  {item.name}
                </span>
              ))}
            </div>
          </div>

          {/* AI/ML */}
          <div className="glass-panel p-5 rounded-xl border border-zinc-800">
            <div className="flex items-center gap-2.5 mb-3 text-indigo-400 font-semibold text-sm">
              <BrainCircuit className="w-4 h-4" />
              <span className="text-white">AI / ML & Vector Retrieval</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {technicalSkills.aiMl.map((item) => (
                <span
                  key={item.name}
                  className="px-3 py-1 rounded-lg text-xs font-mono bg-zinc-900 border border-zinc-700/80 text-indigo-200"
                >
                  {item.name}
                </span>
              ))}
            </div>
          </div>

          {/* Backend */}
          <div className="glass-panel p-5 rounded-xl border border-zinc-800">
            <div className="flex items-center gap-2.5 mb-3 text-emerald-400 font-semibold text-sm">
              <Server className="w-4 h-4" />
              <span className="text-white">Backend & APIs</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {technicalSkills.backend.map((item) => (
                <span
                  key={item.name}
                  className="px-3 py-1 rounded-lg text-xs font-mono bg-zinc-900 border border-zinc-700/80 text-emerald-200"
                >
                  {item.name}
                </span>
              ))}
            </div>
          </div>

          {/* Databases */}
          <div className="glass-panel p-5 rounded-xl border border-zinc-800">
            <div className="flex items-center gap-2.5 mb-3 text-amber-400 font-semibold text-sm">
              <Database className="w-4 h-4" />
              <span className="text-white">Databases & In-Memory</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {technicalSkills.databases.map((item) => (
                <span
                  key={item.name}
                  className="px-3 py-1 rounded-lg text-xs font-mono bg-zinc-900 border border-zinc-700/80 text-amber-200"
                >
                  {item.name}
                </span>
              ))}
            </div>
          </div>

          {/* Tools & DevOps */}
          <div className="glass-panel p-5 rounded-xl border border-zinc-800">
            <div className="flex items-center gap-2.5 mb-3 text-rose-400 font-semibold text-sm">
              <Wrench className="w-4 h-4" />
              <span className="text-white">Tools & Cloud</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {technicalSkills.tools.map((item) => (
                <span
                  key={item.name}
                  className="px-3 py-1 rounded-lg text-xs font-mono bg-zinc-900 border border-zinc-700/80 text-rose-200"
                >
                  {item.name}
                </span>
              ))}
            </div>
          </div>

          {/* Honors & Achievements */}
          <div className="glass-panel p-5 rounded-xl border border-zinc-800">
            <div className="flex items-center gap-2.5 mb-3 text-yellow-400 font-semibold text-sm">
              <Trophy className="w-4 h-4" />
              <span className="text-white">Honors & Competitions</span>
            </div>
            <div className="space-y-1.5 text-xs text-zinc-300">
              <div className="flex items-center gap-1.5 text-yellow-300 font-medium">
                <span>🏆 1st Place: CODE Meet (ISTE SIT)</span>
              </div>
              <div className="flex items-center gap-1.5 text-zinc-400 font-medium">
                <span>⭐ Finalist: Winter Coding Contest 3.0 (BMSIT)</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
