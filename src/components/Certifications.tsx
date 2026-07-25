import React from 'react';
import { motion } from 'motion/react';
import { certificationsData, achievementsData } from '../data/resumeData';
import { Award, CheckCircle2, Trophy, ShieldCheck, Sparkles, ExternalLink, Code2, LineChart, AppWindow, BarChart3, Cloud } from 'lucide-react';

export const Certifications: React.FC = () => {
  const getCertIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2': return Code2;
      case 'LineChart': return LineChart;
      case 'AppWindow': return AppWindow;
      case 'BarChart3': return BarChart3;
      case 'Cloud': return Cloud;
      default: return Award;
    }
  };

  return (
    <section id="certifications" className="py-24 relative overflow-hidden bg-[#0c0d12]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono tracking-widest uppercase mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>CREDENTIALS &amp; RECOGNITIONS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Certifications &amp; <span className="text-amber-400">Achievements</span>
          </h2>
          <p className="mt-3 text-slate-300 text-base">
            Verified industry certifications from AWS, Microsoft, Deloitte, NPTEL, and MATLAB alongside campus leadership roles.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="mb-16">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-amber-400" />
            <span>Verified Industry Certifications</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificationsData.map((cert, idx) => {
              const IconComp = getCertIcon(cert.iconName);

              return (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="bg-[#10121b] border border-amber-500/20 hover:border-amber-500/50 p-6 rounded-2xl shadow-xl transition-all duration-300 hover:-translate-y-1 group"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 group-hover:bg-amber-500 group-hover:text-[#0b0c10] transition-colors">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono text-amber-300 bg-amber-500/10 px-2.5 py-1 rounded border border-amber-500/20">
                      {cert.year}
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors mb-1">
                    {cert.title}
                  </h4>

                  <p className="text-xs text-amber-200/90 font-mono font-semibold mb-3">
                    Issuer: {cert.issuer}
                  </p>

                  <div className="pt-3 border-t border-amber-500/10 flex items-center justify-between text-[11px] text-slate-400">
                    <span className="flex items-center gap-1.5 text-amber-400 font-mono">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{cert.verificationBadge}</span>
                    </span>
                    <span className="text-slate-500 font-mono">{cert.category}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Achievements & Campus Leadership Grid */}
        <div>
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-400" />
            <span>Achievements &amp; Leadership Roles</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {achievementsData.map((ach, idx) => (
              <motion.div
                key={ach.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-[#10121b] border border-amber-500/20 hover:border-amber-500/50 p-6 rounded-2xl shadow-xl flex items-start gap-4 group transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0 group-hover:scale-110 transition-transform">
                  <Trophy className="w-6 h-6" />
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors">
                      {ach.title}
                    </h4>
                    <span className="px-2 py-0.5 rounded bg-amber-500 text-[#0c0d12] font-black text-[10px] uppercase font-mono">
                      {ach.badgeText}
                    </span>
                  </div>

                  <p className="text-xs text-amber-300/90 font-mono font-semibold">
                    {ach.organization}
                  </p>

                  <p className="text-xs text-slate-300 leading-relaxed pt-1">
                    {ach.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
