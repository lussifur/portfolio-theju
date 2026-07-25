import React from 'react';
import { ArrowUp, Heart, Terminal, Sparkles, Linkedin, Github, Mail } from 'lucide-react';
import { personalInfo } from '../data/resumeData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#06070a] border-t border-amber-500/15 py-12 relative z-10 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center justify-between pb-8 border-b border-amber-500/10">
          
          {/* Brand */}
          <div className="md:col-span-6 space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 font-bold font-mono text-xs">
                TL
              </div>
              <span className="text-lg font-bold text-white tracking-tight">Thejashwini<span className="text-amber-400">.L</span></span>
            </div>
            <p className="text-slate-400 max-w-md leading-relaxed text-xs">
              B.Tech Computer Science &amp; Engineering Student at Alliance University. Full Stack Fellow @ Future Interns &amp; AI Intern @ IBM SkillsBuild.
            </p>
          </div>

          {/* Nav Links & Top Trigger */}
          <div className="md:col-span-6 flex flex-wrap items-center justify-start md:justify-end gap-6">
            <a href="#about" className="hover:text-amber-400 transition-colors">About</a>
            <a href="#skills" className="hover:text-amber-400 transition-colors">Skills</a>
            <a href="#projects" className="hover:text-amber-400 transition-colors">Projects</a>
            <a href="#experience" className="hover:text-amber-400 transition-colors">Experience</a>
            <a href="#education" className="hover:text-amber-400 transition-colors">Education</a>
            <a href="#contact" className="hover:text-amber-400 transition-colors">Contact</a>

            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-xl bg-[#10121b] text-amber-400 hover:bg-amber-500 hover:text-[#0b0c10] border border-amber-500/30 transition-all duration-300 ml-auto md:ml-4"
              title="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Bottom Line */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-[11px] font-mono">
          <p>© {new Date().getFullYear()} Thejashwini L. All rights reserved.</p>
          
          <div className="flex items-center gap-2">
            <span>Built with React, Tailwind CSS &amp; Framer Motion</span>
            <Sparkles className="w-3 h-3 text-amber-400" />
          </div>
        </div>

      </div>
    </footer>
  );
};
