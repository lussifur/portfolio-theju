import React from 'react';
import { motion } from 'motion/react';
import { educationData } from '../data/resumeData';
import { GraduationCap, Award, Calendar, School, CheckCircle2, Star } from 'lucide-react';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-24 relative overflow-hidden bg-[#090a0e] border-t border-amber-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono tracking-widest uppercase mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>ACADEMIC BACKGROUND</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Education &amp; Academic <span className="text-amber-400">Excellence</span>
          </h2>
          <p className="mt-3 text-slate-300 text-base">
            Consistently high academic performance across school, pre-university, and undergraduate engineering studies.
          </p>
        </div>

        {/* Education Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {educationData.map((edu, idx) => {
            const isTopGrade = edu.grade.includes('99') || edu.grade.includes('95');

            return (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="bg-[#10121b] border border-amber-500/20 hover:border-amber-500/50 rounded-2xl p-6 shadow-xl relative flex flex-col justify-between group transition-all duration-300 hover:-translate-y-1.5"
              >
                <div>
                  {/* Top Bar with Period & Grade Badge */}
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-amber-500/15">
                    <span className="text-xs text-amber-400 font-mono flex items-center gap-1.5 font-semibold">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{edu.period}</span>
                    </span>

                    <span className={`px-3 py-1 rounded-full font-mono text-xs font-extrabold shadow-md ${
                      isTopGrade
                        ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-[#0b0c10]'
                        : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                    }`}>
                      {edu.grade}
                    </span>
                  </div>

                  {/* Title & School */}
                  <div className="space-y-2 mb-4">
                    <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors leading-snug">
                      {edu.degree}
                    </h3>
                    
                    <div className="flex items-center gap-2 text-xs text-slate-300 font-medium">
                      <School className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>{edu.institution}</span>
                    </div>

                    <p className="text-[11px] text-amber-300/80 font-mono">
                      Board / Univ: {edu.boardOrUniversity}
                    </p>
                  </div>

                  {/* Bullet Highlights */}
                  <div className="space-y-2 text-xs text-slate-300 border-t border-amber-500/10 pt-4">
                    {edu.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Score Banner footer if 99% or 95% */}
                {isTopGrade && (
                  <div className="mt-6 bg-amber-500/10 border border-amber-500/25 rounded-xl p-3 flex items-center justify-between text-xs font-mono text-amber-300">
                    <span className="flex items-center gap-1.5 font-bold">
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-current" />
                      Top Academic Distinction
                    </span>
                    <span className="font-extrabold text-amber-400">{edu.grade}</span>
                  </div>
                )}

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
