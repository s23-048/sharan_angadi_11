import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Copy, Check, Send, Github, Linkedin, ExternalLink, MessageSquare } from 'lucide-react';
import { portfolioInfo } from '../data/portfolioData';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(portfolioInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(portfolioInfo.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name || 'Recruiter/Collaborator'}`);
    const body = encodeURIComponent(`Hi Sharanabasava,\n\n${message}\n\nFrom: ${name} (${senderEmail})`);
    window.location.href = `mailto:${portfolioInfo.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/50 border border-cyan-800/60 text-cyan-300 text-xs font-mono mb-3">
            <Mail className="w-3.5 h-3.5" />
            <span>Let's Connect</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Get In Touch
          </h2>
          <p className="mt-3 text-zinc-400 max-w-2xl mx-auto text-sm sm:text-base">
            Interested in AI/ML engineering, high-throughput systems, or internship & full-time opportunities? Feel free to reach out.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Contact Cards */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-4"
          >
            {/* Email Card */}
            <div className="glass-panel p-5 rounded-2xl border border-zinc-800 hover:border-cyan-500/30 transition-all">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-zinc-400 uppercase">Direct Email</span>
                    <h4 className="text-sm font-semibold text-white break-all">{portfolioInfo.email}</h4>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 pt-2 border-t border-zinc-800/60">
                <a
                  href={`mailto:${portfolioInfo.email}`}
                  className="flex-1 text-center py-2 px-3 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs transition-colors"
                >
                  Send Email
                </a>
                <button
                  onClick={handleCopyEmail}
                  className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-mono transition-colors"
                  title="Copy email to clipboard"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied!' : 'Copy'}</span>
                </button>
              </div>
            </div>

            {/* Phone Card */}
            <div className="glass-panel p-5 rounded-2xl border border-zinc-800 hover:border-emerald-500/30 transition-all">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-zinc-400 uppercase">Phone / WhatsApp</span>
                    <h4 className="text-sm font-semibold text-white">{portfolioInfo.phone}</h4>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 pt-2 border-t border-zinc-800/60">
                <a
                  href={`tel:${portfolioInfo.phone}`}
                  className="flex-1 text-center py-2 px-3 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-medium transition-colors"
                >
                  Call Directly
                </a>
                <button
                  onClick={handleCopyPhone}
                  className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-mono transition-colors"
                >
                  {copiedPhone ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedPhone ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            {/* Profiles Card */}
            <div className="glass-panel p-5 rounded-2xl border border-zinc-800">
              <span className="text-xs font-mono text-zinc-400 uppercase block mb-3">
                Professional Networks
              </span>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={portfolioInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 p-3 rounded-xl bg-zinc-900/80 border border-zinc-800 hover:border-cyan-500/40 text-zinc-300 hover:text-cyan-300 transition-all group"
                >
                  <Linkedin className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
                  <div className="overflow-hidden">
                    <span className="text-xs font-bold block truncate">LinkedIn</span>
                    <span className="text-[10px] text-zinc-400 font-mono">@{portfolioInfo.linkedinUsername}</span>
                  </div>
                </a>

                <a
                  href={portfolioInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 p-3 rounded-xl bg-zinc-900/80 border border-zinc-800 hover:border-zinc-600 text-zinc-300 hover:text-white transition-all group"
                >
                  <Github className="w-4 h-4 text-zinc-400 group-hover:scale-110 transition-transform" />
                  <div className="overflow-hidden">
                    <span className="text-xs font-bold block truncate">GitHub</span>
                    <span className="text-[10px] text-zinc-400 font-mono">@{portfolioInfo.githubUsername}</span>
                  </div>
                </a>
              </div>
            </div>

            {/* Location Pill */}
            <div className="p-4 rounded-xl bg-zinc-950/60 border border-zinc-800/80 flex items-center gap-3 text-xs text-zinc-400">
              <MapPin className="w-4 h-4 text-cyan-400 flex-shrink-0" />
              <span>Based in <strong>Tumkur, India</strong> (Open to on-site, hybrid & remote roles)</span>
            </div>
          </motion.div>

          {/* Right Column: Direct Message Composer */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-zinc-800">
              <div className="flex items-center gap-2 text-zinc-200 font-semibold text-lg mb-2">
                <MessageSquare className="w-5 h-5 text-cyan-400" />
                <span>Send a Quick Message</span>
              </div>
              <p className="text-xs text-zinc-400 mb-6">
                Fills in your default mail client with pre-formatted subject and inquiry body.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-zinc-400 mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jane Doe"
                      className="w-full px-4 py-2.5 rounded-xl bg-zinc-900/80 border border-zinc-800 focus:border-cyan-500 focus:outline-none text-sm text-white placeholder-zinc-600 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-zinc-400 mb-1">Your Email</label>
                    <input
                      type="email"
                      required
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="jane@company.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-zinc-900/80 border border-zinc-800 focus:border-cyan-500 focus:outline-none text-sm text-white placeholder-zinc-600 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-zinc-400 mb-1">Message</label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Hi Sharanabasava, I came across your portfolio and would like to discuss..."
                    className="w-full px-4 py-2.5 rounded-xl bg-zinc-900/80 border border-zinc-800 focus:border-cyan-500 focus:outline-none text-sm text-white placeholder-zinc-600 transition-colors resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-600 hover:opacity-95 text-white font-semibold text-sm shadow-lg shadow-cyan-500/20 active:scale-[0.99] transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message Directly</span>
                </button>
              </form>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
