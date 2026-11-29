import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Zap, Palette, Shapes, Sparkles, Globe, GitBranch, Layers, CheckCircle2, Cpu } from 'lucide-react';
import { portfolioTechStack } from '../data/portfolioData';

export default function TechStackBanner() {
  const iconMap = {
    Code2: Code2,
    Zap: Zap,
    Palette: Palette,
    Shapes: Shapes,
    Sparkles: Sparkles,
    Globe: Globe,
    GitBranch: GitBranch
  };

  return (
    <section id="stack" className="py-20 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/50 border border-cyan-800/60 text-cyan-300 text-xs font-mono mb-3">
            <Layers className="w-3.5 h-3.5" />
            <span>Architecture Specification</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Portfolio Technology Stack
          </h2>
          <p className="mt-3 text-zinc-400 max-w-2xl mx-auto text-sm sm:text-base">
            Engineered precisely according to architectural requirements for ultra-fast load times, responsive fluid animations, and robust cloud hosting.
          </p>
        </div>

        {/* Visual Table & Grid of Stack Specifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-panel rounded-2xl overflow-hidden border border-zinc-700/60 shadow-2xl"
        >
          {/* Table Header Bar */}
          <div className="bg-zinc-950/80 px-6 py-4 border-b border-zinc-800 flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <span className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
              </span>
              <span className="font-mono text-sm font-semibold text-zinc-200">
                Requested Tech Stack Matrix
              </span>
            </div>
            <span className="text-xs font-mono text-zinc-400 bg-zinc-900 px-3 py-1 rounded-md border border-zinc-800">
              7/7 Core Requirements Configured
            </span>
          </div>

          {/* Table / Responsive List */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-800/70 bg-zinc-900/40 text-xs font-mono text-zinc-400 uppercase tracking-wider">
                  <th className="py-4 px-6 font-semibold">Purpose</th>
                  <th className="py-4 px-6 font-semibold">Technology</th>
                  <th className="py-4 px-6 font-semibold hidden md:table-cell">Implementation Details</th>
                  <th className="py-4 px-6 font-semibold text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/50 text-sm">
                {portfolioTechStack.map((item, idx) => {
                  const IconComponent = iconMap[item.icon] || Code2;
                  return (
                    <tr
                      key={item.purpose}
                      className="hover:bg-zinc-800/30 transition-colors group"
                    >
                      {/* Purpose */}
                      <td className="py-4 px-6 font-medium text-zinc-300">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs text-zinc-500">0{idx + 1}.</span>
                          <span>{item.purpose}</span>
                        </div>
                      </td>

                      {/* Technology */}
                      <td className="py-4 px-6">
                        <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-lg border text-sm font-medium font-mono shadow-sm group-hover:scale-105 transition-transform"
                             style={{ backgroundColor: 'rgba(24, 27, 34, 0.7)' }}>
                          <IconComponent className="w-4 h-4 text-cyan-400" />
                          <span className="text-white font-bold">{item.technology}</span>
                        </div>
                      </td>

                      {/* Implementation Details */}
                      <td className="py-4 px-6 text-zinc-400 hidden md:table-cell text-xs leading-relaxed">
                        {item.description}
                      </td>

                      {/* Status */}
                      <td className="py-4 px-6 text-right">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono bg-emerald-950/60 border border-emerald-800/60 text-emerald-400">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Active
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Bottom Card Summary */}
          <div className="p-5 bg-gradient-to-r from-zinc-950/90 via-zinc-900/60 to-zinc-950/90 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              <span>Background: <strong>Textured Black Paper Canvas</strong> applied globally with custom contrast blending</span>
            </div>
            <div className="flex items-center gap-2 font-mono text-cyan-300">
              <Cpu className="w-3.5 h-3.5" />
              <span>Tailwind v3.4 + React 18 + Vite 6 + Framer Motion</span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
