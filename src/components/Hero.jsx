import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, ArrowUpRight, Github, Linkedin, Mail, Phone, Sparkles, Cpu, ShieldCheck, Database, Award, ArrowDown } from 'lucide-react';
import { portfolioInfo } from '../data/portfolioData';

export default function Hero({ onOpenStackModal }) {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      
      {/* Decorative ambient gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-gradient-to-tr from-cyan-600/15 via-indigo-600/15 to-purple-600/10 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto text-center z-10 flex flex-col items-center">
        
        {/* Status Pill */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900/80 border border-zinc-700/70 text-xs font-mono text-zinc-300 mb-6 backdrop-blur-md shadow-lg shadow-black/50"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-zinc-400">Education:</span>
          <span className="text-cyan-300 font-medium">B.E. CSE (AI & ML)</span>
          <span className="text-zinc-600">|</span>
          <span className="text-zinc-400">CGPA:</span>
          <span className="text-emerald-400 font-semibold">{portfolioInfo.cgpa}</span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-4"
        >
          Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400">{portfolioInfo.name}</span>
        </motion.h1>

        {/* Dynamic Subheading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center gap-2 text-xl sm:text-2xl md:text-3xl font-semibold text-zinc-300 mb-6 font-mono"
        >
          <span className="text-cyan-400">&gt;</span>
          <span>{portfolioInfo.role}</span>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-2xl text-base sm:text-lg text-zinc-400 mb-10 leading-relaxed font-light"
        >
          {portfolioInfo.tagline} Specialized in <span className="text-zinc-200 font-medium">Tree-sitter RAG chunking</span>, <span className="text-zinc-200 font-medium">Redis-backed microservice engines</span>, and <span className="text-zinc-200 font-medium">isolated Docker sandbox evaluation</span>.
        </motion.p>

        {/* Call to Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-12"
        >
          <a
            href="#projects"
            className="group flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-medium text-sm shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <span>Explore Projects</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>

          <a
            href="#contact"
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-zinc-900/80 border border-zinc-700/80 text-zinc-200 font-medium text-sm hover:bg-zinc-800/80 hover:border-zinc-600 transition-all backdrop-blur-sm"
          >
            <Mail className="w-4 h-4 text-cyan-400" />
            <span>Contact Me</span>
          </a>

          <button
            onClick={onOpenStackModal}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-zinc-900/40 border border-dashed border-cyan-500/40 text-cyan-300 font-mono text-xs hover:bg-cyan-950/30 hover:border-cyan-400 transition-all"
          >
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Portfolio Stack Specs</span>
          </button>
        </motion.div>

        {/* Quick Social & Contact Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex items-center justify-center gap-6 text-zinc-400 text-sm mb-14"
        >
          <a
            href={portfolioInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <Github className="w-4 h-4" />
            <span className="font-mono text-xs">{portfolioInfo.githubUsername}</span>
          </a>
          <span className="text-zinc-700">•</span>
          <a
            href={portfolioInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-cyan-400 transition-colors"
          >
            <Linkedin className="w-4 h-4" />
            <span className="font-mono text-xs">{portfolioInfo.linkedinUsername}</span>
          </a>
          <span className="text-zinc-700">•</span>
          <a
            href={`mailto:${portfolioInfo.email}`}
            className="flex items-center gap-1.5 hover:text-cyan-400 transition-colors"
          >
            <Mail className="w-4 h-4" />
            <span className="font-mono text-xs hidden sm:inline">{portfolioInfo.email}</span>
            <span className="font-mono text-xs sm:hidden">Email</span>
          </a>
        </motion.div>

        {/* Metric Highlight Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 w-full"
        >
          <div className="glass-panel p-4 rounded-xl text-left border-l-2 border-l-cyan-500">
            <div className="flex items-center justify-between text-zinc-400 mb-1">
              <span className="text-xs font-mono uppercase tracking-wider">Concurrency</span>
              <Cpu className="w-4 h-4 text-cyan-400" />
            </div>
            <div className="text-2xl font-bold text-white tracking-tight">10,000+</div>
            <div className="text-xs text-zinc-400 mt-1">Concurrent requests in CodeSpace</div>
          </div>

          <div className="glass-panel p-4 rounded-xl text-left border-l-2 border-l-emerald-500">
            <div className="flex items-center justify-between text-zinc-400 mb-1">
              <span className="text-xs font-mono uppercase tracking-wider">ML Precision</span>
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-2xl font-bold text-white tracking-tight">93.3%</div>
            <div className="text-xs text-zinc-400 mt-1">Accuracy on SkyShield predictor</div>
          </div>

          <div className="glass-panel p-4 rounded-xl text-left border-l-2 border-l-indigo-500">
            <div className="flex items-center justify-between text-zinc-400 mb-1">
              <span className="text-xs font-mono uppercase tracking-wider">Execution</span>
              <Database className="w-4 h-4 text-indigo-400" />
            </div>
            <div className="text-2xl font-bold text-white tracking-tight">&lt; 2.0s</div>
            <div className="text-xs text-zinc-400 mt-1">Isolated C++ Docker execution</div>
          </div>

          <div className="glass-panel p-4 rounded-xl text-left border-l-2 border-l-amber-500">
            <div className="flex items-center justify-between text-zinc-400 mb-1">
              <span className="text-xs font-mono uppercase tracking-wider">Competitions</span>
              <Award className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-2xl font-bold text-white tracking-tight">1st Place</div>
            <div className="text-xs text-zinc-400 mt-1">CODE Meet Champion @ ISTE SIT</div>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <div className="mt-14 animate-bounce text-zinc-500">
          <a href="#about" aria-label="Scroll down">
            <ArrowDown className="w-5 h-5 mx-auto" />
          </a>
        </div>

      </div>
    </section>
  );
}
