import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Code2, Zap, Palette, Shapes, Sparkles, Globe, GitBranch, Terminal } from 'lucide-react';
import { portfolioTechStack } from '../data/portfolioData';

export default function StackSpecsModal({ isOpen, onClose }) {
  if (!isOpen) return null;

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
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="glass-panel w-full max-w-2xl rounded-2xl border border-zinc-700 overflow-hidden shadow-2xl relative"
        >
          {/* Header */}
          <div className="p-6 bg-zinc-950/90 border-b border-zinc-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                <Terminal className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">
                  Portfolio Architectural Specification
                </h3>
                <p className="text-xs text-zinc-400 font-mono">
                  Configured according to requested stack parameters
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Table Body */}
          <div className="p-6 overflow-y-auto max-h-[70vh]">
            <div className="rounded-xl border border-zinc-800 overflow-hidden mb-6">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="bg-zinc-900/80 border-b border-zinc-800 text-xs font-mono text-zinc-400 uppercase">
                    <th className="py-3 px-4">Purpose</th>
                    <th className="py-3 px-4">Technology</th>
                    <th className="py-3 px-4 text-right">Verification</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/60 font-mono text-xs">
                  {portfolioTechStack.map((item) => {
                    const IconComp = iconMap[item.icon] || Code2;
                    return (
                      <tr key={item.purpose} className="hover:bg-zinc-800/20">
                        <td className="py-3 px-4 font-semibold text-zinc-300">
                          {item.purpose}
                        </td>
                        <td className="py-3 px-4">
                          <span className="inline-flex items-center gap-2 text-cyan-300">
                            <IconComp className="w-3.5 h-3.5 text-cyan-400" />
                            <strong className="text-white">{item.technology}</strong>
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <span className="inline-flex items-center gap-1 text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/60 text-[11px]">
                            <CheckCircle2 className="w-3 h-3" />
                            Configured
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="space-y-3 text-xs text-zinc-300 bg-zinc-900/60 p-4 rounded-xl border border-zinc-800">
              <div className="flex items-center gap-2 text-cyan-400 font-semibold font-mono text-sm">
                <span>✓ Background Wallpaper Integration:</span>
              </div>
              <p className="text-zinc-400 leading-relaxed">
                The uploaded dark crumpled paper image (<code className="text-zinc-300 font-mono">public/images/bg-paper.jpg</code>) is anchored to the global viewport canvas with contrast enhancement, subtle vignette gradients, and blur glassmorphism cards for optimal readability.
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="p-4 bg-zinc-950/90 border-t border-zinc-800 flex justify-end">
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs transition-colors"
            >
              Done
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
