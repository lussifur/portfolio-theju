import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { personalInfo, educationData, experienceData, projectsData, certificationsData, achievementsData } from '../data/resumeData';
import { X, Download, Printer, Copy, Check, FileText, Mail, Phone, MapPin, Linkedin, Sparkles, School, Briefcase, Award } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [activeView, setActiveView] = useState<'document' | 'raw'>('document');

  if (!isOpen) return null;

  const fullResumeText = `
${personalInfo.name.toUpperCase()}
${personalInfo.title.toUpperCase()}
Contact: ${personalInfo.phone} | ${personalInfo.email} | ${personalInfo.location}
LinkedIn: ${personalInfo.linkedin}

PROFILE:
${personalInfo.bio}

EDUCATION:
- B.Tech in Computer Science & Engineering (2024 - 2028), Alliance University
- 12th Grade (Intermediate) 2022 - 2024: Krupanidhi PU College, Bangalore | Score: 95.04%
- 10th Grade (SSLC) 2021 - 2022: Bangalore English High School, Bangalore | Score: 99.06%

WORK EXPERIENCE & INTERNSHIPS:
1. Full Stack Web Development Intern - Future Interns (Dec 2025 - 2025)
   - Selected for Full Stack Fellowship Program
   - Implemented HTML, CSS, JavaScript, and dynamic full-stack modules.
2. AI + Sustainability Virtual Intern - IBM SkillsBuild (2025)
   - Focused on AI, sustainability, and industry problem-solving.

ACADEMIC PROJECTS:
1. IoT-Enabled Smart Irrigation with Rainwater Harvesting [SIH]
2. TripMate – Travel Information Tracker
3. AgriTech – Smart Farming Support for Higher Productivity
4. AI Powered Smart Urban Mobility & Traffic Intelligence

TECHNICAL SKILLS:
- Programming Languages: C, C++
- Database Technologies: MySQL
- Web Technologies: HTML, CSS, JavaScript
- Core CS Concepts: DSA, OOPs, Logic Building, Problem Solving
- Tools/Platforms: VS Code, LeetCode, GitHub, HackerRank, MS Excel

CERTIFICATIONS:
1. NPTEL - Data Structure & Algorithm Design
2. MATLAB - Statistics Onramp
3. Microsoft - Create and Manage Canvas Apps with Power Apps
4. Deloitte - Data Analytics Job Simulation
5. AWS - Solutions Architecture Job Simulation

ACHIEVEMENTS & PARTICIPATION:
1. Student Coordinator of IIC [Institute Innovation Council]
2. Member of NSS [National Scheme Services]
3. Won 3rd place in Pradyut Parva-2 Organized by Sai Ram College
4. Participated in SIH Hackathon Organized by Alliance University
  `.trim();

  const handleCopyText = () => {
    navigator.clipboard.writeText(fullResumeText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#06070a]/85 backdrop-blur-md"
        />

        {/* Modal Main Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl bg-[#0e1017] border border-amber-500/30 rounded-2xl shadow-2xl overflow-hidden z-10 max-h-[92vh] flex flex-col"
        >
          {/* Header Bar */}
          <div className="bg-[#121522] px-6 py-4 border-b border-amber-500/20 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">Curriculum Vitae / Resume</h3>
                <p className="text-xs text-amber-300/80 font-mono">Thejashwini L • B.Tech CSE</p>
              </div>
            </div>

            {/* View Switcher & Action Buttons */}
            <div className="flex items-center gap-2">
              <div className="hidden sm:flex items-center gap-1 bg-[#0b0c10] p-1 rounded-lg border border-amber-500/15 text-xs font-mono">
                <button
                  onClick={() => setActiveView('document')}
                  className={`px-3 py-1 rounded font-bold transition-colors ${
                    activeView === 'document' ? 'bg-amber-500 text-[#0b0c10]' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Formatted CV
                </button>
                <button
                  onClick={() => setActiveView('raw')}
                  className={`px-3 py-1 rounded font-bold transition-colors ${
                    activeView === 'raw' ? 'bg-amber-500 text-[#0b0c10]' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Plain Text
                </button>
              </div>

              <button
                onClick={handleCopyText}
                className="p-2 rounded-lg bg-[#0b0c10] text-amber-300 hover:text-white hover:bg-amber-500/20 border border-amber-500/20 transition-colors"
                title="Copy Resume Text"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>

              <button
                onClick={handlePrint}
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-[#0b0c10] font-bold text-xs transition-colors"
              >
                <Printer className="w-4 h-4" />
                <span>Print / Save PDF</span>
              </button>

              <button
                onClick={onClose}
                className="p-2 rounded-lg bg-[#0b0c10] text-slate-400 hover:text-white hover:bg-amber-500/20 border border-amber-500/20 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Modal Body */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-8 bg-[#090a0f] text-slate-200">
            
            {activeView === 'raw' ? (
              <div className="relative">
                <button
                  onClick={handleCopyText}
                  className="absolute top-2 right-2 px-3 py-1 bg-amber-500 text-[#0b0c10] rounded font-mono text-xs font-bold flex items-center gap-1"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied!' : 'Copy Raw Text'}</span>
                </button>
                <pre className="p-6 bg-[#050608] border border-amber-500/20 rounded-xl font-mono text-xs text-amber-300/90 whitespace-pre-wrap leading-relaxed overflow-x-auto">
                  {fullResumeText}
                </pre>
              </div>
            ) : (
              /* Formatted Document View matching Resume styling */
              <div id="printableResume" className="bg-[#10121b] border border-amber-500/20 rounded-2xl p-6 sm:p-10 space-y-8 font-sans shadow-xl">
                
                {/* Header Banner */}
                <div className="border-b border-amber-500/20 pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h1 className="text-3xl font-black text-white tracking-tight">{personalInfo.name}</h1>
                    <p className="text-sm text-amber-400 font-mono font-bold mt-1">{personalInfo.title}</p>
                    <p className="text-xs text-slate-400 font-mono">{personalInfo.university}</p>
                  </div>

                  <div className="text-xs text-slate-300 font-mono space-y-1 bg-[#0b0c10] p-3 rounded-xl border border-amber-500/15">
                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-amber-400" />
                      <span>{personalInfo.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-amber-400" />
                      <span>{personalInfo.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-amber-400" />
                      <span>{personalInfo.location}</span>
                    </div>
                  </div>
                </div>

                {/* Profile */}
                <div className="space-y-2">
                  <h3 className="text-xs font-mono uppercase text-amber-400 font-bold tracking-widest flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>PROFILE STATEMENT</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-[#0b0c10] p-4 rounded-xl border border-amber-500/10">
                    {personalInfo.bio}
                  </p>
                </div>

                {/* Education */}
                <div className="space-y-3">
                  <h3 className="text-xs font-mono uppercase text-amber-400 font-bold tracking-widest flex items-center gap-2">
                    <School className="w-3.5 h-3.5" />
                    <span>EDUCATION</span>
                  </h3>

                  <div className="space-y-3 text-xs">
                    {educationData.map((edu) => (
                      <div key={edu.id} className="bg-[#0b0c10] p-4 rounded-xl border border-amber-500/10 flex justify-between items-start">
                        <div>
                          <h4 className="font-bold text-white text-sm">{edu.degree}</h4>
                          <p className="text-slate-400 mt-0.5">{edu.institution}</p>
                          <p className="text-[11px] text-slate-500 font-mono">{edu.boardOrUniversity}</p>
                        </div>
                        <div className="text-right">
                          <span className="text-amber-400 font-mono font-extrabold block text-sm">{edu.grade}</span>
                          <span className="text-[11px] text-slate-400 font-mono">{edu.period}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Work Experience */}
                <div className="space-y-3">
                  <h3 className="text-xs font-mono uppercase text-amber-400 font-bold tracking-widest flex items-center gap-2">
                    <Briefcase className="w-3.5 h-3.5" />
                    <span>WORK EXPERIENCE &amp; FELLOWSHIPS</span>
                  </h3>

                  <div className="space-y-3 text-xs">
                    {experienceData.map((exp) => (
                      <div key={exp.id} className="bg-[#0b0c10] p-4 rounded-xl border border-amber-500/10 space-y-2">
                        <div className="flex justify-between">
                          <h4 className="font-bold text-white text-sm">{exp.role} — <span className="text-amber-300">{exp.company}</span></h4>
                          <span className="text-amber-400 font-mono text-[11px] font-bold">{exp.period}</span>
                        </div>
                        <p className="text-slate-300 leading-relaxed">{exp.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Academic Projects */}
                <div className="space-y-3">
                  <h3 className="text-xs font-mono uppercase text-amber-400 font-bold tracking-widest flex items-center gap-2">
                    <FileText className="w-3.5 h-3.5" />
                    <span>ACADEMIC PROJECTS</span>
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    {projectsData.map((proj) => (
                      <div key={proj.id} className="bg-[#0b0c10] p-3.5 rounded-xl border border-amber-500/10 space-y-1">
                        <h4 className="font-bold text-white text-xs flex items-center gap-1.5">
                          <span>{proj.title}</span>
                          {proj.isSIH && <span className="text-[9px] bg-amber-500 text-black px-1.5 py-0.2 rounded font-mono font-bold">SIH</span>}
                        </h4>
                        <p className="text-slate-400 text-[11px] leading-snug">{proj.shortDescription}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Certifications & Achievements */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                  <div className="space-y-2">
                    <h3 className="text-xs font-mono uppercase text-amber-400 font-bold tracking-widest flex items-center gap-2">
                      <Award className="w-3.5 h-3.5" />
                      <span>CERTIFICATIONS</span>
                    </h3>
                    <ul className="space-y-1.5 text-xs text-slate-300 bg-[#0b0c10] p-3.5 rounded-xl border border-amber-500/10">
                      {certificationsData.map((c) => (
                        <li key={c.id} className="flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                          <span><strong>{c.issuer}:</strong> {c.title}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xs font-mono uppercase text-amber-400 font-bold tracking-widest flex items-center gap-2">
                      <Award className="w-3.5 h-3.5" />
                      <span>ACHIEVEMENTS</span>
                    </h3>
                    <ul className="space-y-1.5 text-xs text-slate-300 bg-[#0b0c10] p-3.5 rounded-xl border border-amber-500/10">
                      {achievementsData.map((a) => (
                        <li key={a.id} className="flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                          <span><strong>{a.title}:</strong> {a.organization}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

              </div>
            )}

          </div>

          {/* Footer */}
          <div className="bg-[#121522] px-6 py-4 border-t border-amber-500/20 flex items-center justify-between shrink-0">
            <span className="text-xs text-slate-400 font-mono">
              Thejashwini L Portfolio • Bangalore
            </span>

            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#0b0c10] font-bold text-xs transition-colors"
            >
              Close Resume
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
