import React, { useState } from 'react';
import { motion } from 'motion/react';
import { personalInfo } from '../data/resumeData';
import { 
  ArrowRight, 
  Download, 
  Linkedin, 
  Github, 
  Mail, 
  Phone, 
  Award, 
  FolderCode, 
  GraduationCap, 
  Briefcase, 
  CheckCircle2, 
  Terminal, 
  Sparkles,
  MapPin,
  ExternalLink
} from 'lucide-react';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const [imageError, setImageError] = useState(false);
  const profilePic = personalInfo.profilePic;
  const scrollToProjects = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative pt-28 md:pt-36 pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Grid: Left Bio Details, Right Portrait Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Hero Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Status Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono tracking-wide shadow-sm shadow-amber-500/10">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400"></span>
              </span>
              <span>Full Stack Fellowship & AI Intern</span>
              <span className="text-amber-500">•</span>
              <span className="text-slate-300">Alliance University 2028</span>
            </div>

            {/* Main Heading */}
            <div className="space-y-2">
              <p className="text-amber-400/90 font-mono text-sm tracking-wider uppercase font-semibold">
                Hello, World! I&apos;m
              </p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-tight">
                Thejashwini <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-300 via-amber-400 to-amber-600">L</span>
              </h1>
              <h2 className="text-lg sm:text-xl font-medium text-amber-200/80 flex items-center gap-2 pt-1">
                <Terminal className="w-5 h-5 text-amber-400" />
                <span>B.Tech Computer Science & Engineering</span>
              </h2>
            </div>

            {/* Hook Bio */}
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl font-normal">
              Computer Science student at <strong className="text-white">Alliance University</strong> with a solid foundation in <strong className="text-amber-300">C, C++, Data Structures & Algorithms</strong>, and hands-on experience building <strong className="text-amber-300">AI-based urban intelligence & full-stack web applications</strong>.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                onClick={scrollToProjects}
                className="group relative inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-bold text-sm text-[#0c0d12] bg-gradient-to-r from-amber-400 via-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 transition-all duration-300 shadow-xl shadow-amber-500/20 hover:shadow-amber-500/40 active:scale-98"
              >
                <span>VIEW MY WORK</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>

              <button
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-amber-300 bg-[#12141c] hover:bg-amber-500/10 border border-amber-500/30 hover:border-amber-500/60 transition-all duration-300 shadow-lg shadow-black/40 hover:shadow-amber-500/10 active:scale-98"
              >
                <Download className="w-4 h-4 text-amber-400" />
                <span>DOWNLOAD CV</span>
              </button>
            </div>

            {/* Social Media Links & Contact Handles */}
            <div className="pt-4 border-t border-amber-500/15 flex flex-wrap items-center gap-3">
              <span className="text-xs font-mono text-slate-400 uppercase tracking-widest mr-2">Connect:</span>
              
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg bg-[#12141c] text-slate-300 hover:text-amber-400 hover:bg-amber-500/15 border border-amber-500/20 transition-all hover:scale-105"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>

              <a
                href={`mailto:${personalInfo.email}`}
                className="p-2.5 rounded-lg bg-[#12141c] text-slate-300 hover:text-amber-400 hover:bg-amber-500/15 border border-amber-500/20 transition-all hover:scale-105"
                title="Send Email"
              >
                <Mail className="w-4 h-4" />
              </a>

              <a
                href={`tel:${personalInfo.phone}`}
                className="p-2.5 rounded-lg bg-[#12141c] text-slate-300 hover:text-amber-400 hover:bg-amber-500/15 border border-amber-500/20 transition-all hover:scale-105"
                title="Call Phone"
              >
                <Phone className="w-4 h-4" />
              </a>

              <div className="hidden sm:flex items-center gap-1.5 ml-auto text-xs text-slate-400 font-mono">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                <span>{personalInfo.location}</span>
              </div>
            </div>

          </motion.div>

          {/* Right Hero Image / Modern Card Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            {/* Outer Glowing Golden Ring */}
            <div className="relative mx-auto max-w-md">
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 opacity-40 blur-xl animate-pulse" />
              
              {/* Card Body */}
              <div className="relative rounded-2xl bg-[#0f1118]/90 border border-amber-500/30 p-6 shadow-2xl backdrop-blur-xl">
                
                {/* Visual Avatar Banner */}
                <div className="relative rounded-xl overflow-hidden bg-gradient-to-b from-amber-950/40 to-[#0b0c10] border border-amber-500/20 p-6 flex flex-col items-center text-center">
                  
                  {/* Decorative Glowing Halo behind Avatar */}
                  <div className="relative mb-4 group">
                    <div className="w-28 h-28 rounded-full bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 p-1 shadow-xl shadow-amber-500/30">
                      <div className="w-full h-full rounded-full bg-[#0c0d12] flex items-center justify-center overflow-hidden relative">
                        {profilePic && !imageError ? (
                          <img 
                            src={profilePic} 
                            alt={personalInfo.name} 
                            className="w-full h-full object-cover object-top rounded-full transition-transform duration-500 group-hover:scale-105"
                            referrerPolicy="no-referrer"
                            onError={() => setImageError(true)}
                          />
                        ) : (
                          <>
                            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/20 via-transparent to-transparent" />
                            <span className="text-3xl font-black text-amber-400 font-mono tracking-widest">
                              TL
                            </span>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Floating Tech Badge */}
                    <span className="absolute -bottom-1 -right-1 px-2.5 py-0.5 rounded-full bg-[#12141c] text-amber-400 border border-amber-500/40 font-extrabold text-[10px] uppercase shadow-md font-mono">
                      CSE &apos;28
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white tracking-tight">Thejashwini L</h3>
                  <p className="text-xs text-amber-300 font-mono mt-1">Alliance University • CSE 2028</p>
                  
                  {/* Checkmark Highlights */}
                  <div className="mt-5 w-full space-y-2 text-left text-xs text-slate-300 border-t border-amber-500/15 pt-4">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span>Full Stack Fellowship Intern @ Future Interns</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span>AI & Sustainability Virtual Intern @ IBM SkillsBuild</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span>SIH Hackathon Participant & IIC Coordinator</span>
                    </div>
                  </div>

                  {/* Interactive Terminal Snippet Preview */}
                  <div className="mt-4 w-full bg-[#08090d] rounded-lg border border-amber-500/20 p-3 text-left font-mono text-[11px] leading-relaxed text-amber-300/90 shadow-inner">
                    <div className="flex items-center justify-between pb-1.5 border-b border-amber-500/10 mb-2 text-[10px] text-slate-400">
                      <span className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-rose-500" />
                        <span className="w-2 h-2 rounded-full bg-yellow-500" />
                        <span className="w-2 h-2 rounded-full bg-emerald-500" />
                        <span className="text-amber-400 font-bold ml-1">candidate.cpp</span>
                      </span>
                      <span>G++ 14.0</span>
                    </div>
                    <p><span className="text-purple-400">#include</span> <span className="text-emerald-300">&lt;iostream&gt;</span></p>
                    <p><span className="text-blue-400">std::string</span> status = <span className="text-amber-300">&quot;Ready for Internships &amp; Roles&quot;</span>;</p>
                  </div>

                </div>

              </div>
            </div>
          </motion.div>

        </div>

        {/* Bottom Section: Stat Counters Row (As seen in Reference Template) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-5 gap-4"
        >
          {personalInfo.stats.map((stat, idx) => (
            <div
              key={idx}
              className="group relative rounded-xl bg-[#11131c]/80 border border-amber-500/15 hover:border-amber-500/50 p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-amber-500/10 backdrop-blur-md"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl sm:text-3xl font-black text-amber-400 font-mono tracking-tight group-hover:scale-105 transition-transform">
                  {stat.value}
                </span>
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400 group-hover:bg-amber-500 group-hover:text-[#0b0c10] transition-colors">
                  {idx === 0 && <FolderCode className="w-4 h-4" />}
                  {idx === 1 && <Award className="w-4 h-4" />}
                  {idx === 2 && <GraduationCap className="w-4 h-4" />}
                  {idx === 3 && <Briefcase className="w-4 h-4" />}
                  {idx === 4 && <CheckCircle2 className="w-4 h-4" />}
                </div>
              </div>
              <p className="text-xs text-slate-300 font-medium leading-snug">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};
