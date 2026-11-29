import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, Heart, Sparkles, Terminal } from 'lucide-react';
import { portfolioInfo } from '../data/portfolioData';

export default function Footer({ onOpenStackModal }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md pt-12 pb-8 px-4 sm:px-6 lg:px-8 z-10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Branding */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Terminal className="w-4 h-4" />
          </div>
          <div>
            <div className="text-sm font-bold text-white tracking-tight">
              {portfolioInfo.name}
            </div>
            <div className="text-xs text-zinc-400 font-mono">
              AI/ML & Systems Software Engineer
            </div>
          </div>
        </div>

        {/* Center Tech Stack Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-mono text-zinc-400">
          <button
            onClick={onOpenStackModal}
            className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-700 hover:border-cyan-400 text-zinc-300 hover:text-cyan-300 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>React • Vite • Tailwind • Lucide • Framer Motion • Vercel • GitHub</span>
          </button>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <a
            href={portfolioInfo.github}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition-colors"
            aria-label="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={portfolioInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-cyan-400 transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <button
            onClick={scrollToTop}
            className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-zinc-900 text-center text-xs font-mono text-zinc-400">
        © {new Date().getFullYear()} Sharanabasava. Designed & Built with high performance standards.
      </div>
    </footer>
  );
}
