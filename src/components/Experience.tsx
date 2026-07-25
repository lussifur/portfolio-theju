import React from 'react';
import { motion } from 'motion/react';
import { experienceData } from '../data/resumeData';
import { Briefcase, Calendar, CheckCircle2, Award, Sparkles, Building2 } from 'lucide-react';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-[#0c0d12]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono tracking-widest uppercase mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            <span>WORK EXPERIENCE &amp; FELLOWSHIPS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Professional Internships &amp; <span className="text-amber-400">Programs</span>
          </h2>
          <p className="mt-3 text-slate-300 text-base">
            Industry exposure in web development fellowships and virtual AI sustainability engineering.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Vertical Central Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-amber-500/40 via-amber-500/20 to-transparent -translate-x-1/2" />

          <div className="space-y-12">
            {experienceData.map((exp, index) => {
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className={`relative flex flex-col md:flex-row items-start md:items-center ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Central Node Badge */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-10 w-9 h-9 rounded-full bg-[#0c0d12] border-2 border-amber-400 flex items-center justify-center shadow-lg shadow-amber-500/30">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                  </div>

                  {/* Card Content Container */}
                  <div className="ml-12 md:ml-0 md:w-1/2 pl-0 md:px-8 w-full">
                    <div className="bg-[#10121b] border border-amber-500/20 hover:border-amber-500/50 p-6 rounded-2xl shadow-xl transition-all duration-300 hover:-translate-y-1 group">
                      
                      {/* Top Header */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 font-mono text-[11px] font-bold">
                          {exp.type}
                        </span>
                        <div className="flex items-center gap-1.5 text-xs text-amber-400 font-mono">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{exp.period}</span>
                        </div>
                      </div>

                      <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-amber-400 transition-colors">
                        {exp.role}
                      </h3>

                      <div className="flex items-center gap-2 text-xs font-semibold text-amber-200/90 mb-4">
                        <Building2 className="w-3.5 h-3.5 text-amber-400" />
                        <span>{exp.company}</span>
                      </div>

                      <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-4">
                        {exp.description}
                      </p>

                      {/* Key Highlights */}
                      <div className="space-y-2 border-t border-amber-500/15 pt-4">
                        {exp.highlights.map((item, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                            <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>

                      {/* Skills Gained Pills */}
                      <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-amber-500/10">
                        {exp.skillsGained.map((skill) => (
                          <span
                            key={skill}
                            className="px-2.5 py-0.5 rounded-md bg-[#08090f] text-amber-300 border border-amber-500/20 font-mono text-[10px]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                    </div>
                  </div>

                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
