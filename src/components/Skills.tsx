import React, { useState } from 'react';
import { motion } from 'motion/react';
import { skillCategoriesData, personalInfo } from '../data/resumeData';
import { Cpu, Code2, Database, Wrench, Users, Languages, Check, Sparkles, Terminal } from 'lucide-react';

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categoriesList = ['All', ...skillCategoriesData.map(c => c.category)];

  const filteredCategories = selectedCategory === 'All'
    ? skillCategoriesData
    : skillCategoriesData.filter(c => c.category === selectedCategory);

  const getCategoryIcon = (catName: string) => {
    switch (catName) {
      case 'Programming Languages': return Code2;
      case 'Core CS & Engineering': return Cpu;
      case 'Web & Database Tech': return Database;
      case 'Tools & Problem Solving': return Wrench;
      case 'Soft Skills & Leadership': return Users;
      default: return Terminal;
    }
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-[#0c0d12]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono tracking-widest uppercase mb-3">
            <Cpu className="w-3.5 h-3.5" />
            <span>TECHNICAL MATRIX</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Skills &amp; Engineering <span className="text-amber-400">Capabilities</span>
          </h2>
          <p className="mt-3 text-slate-300 text-base">
            Core technical proficiencies spanning low-level language fundamentals, data structures, full-stack web engineering, and database systems.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categoriesList.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-300 ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-[#0b0c10] shadow-lg shadow-amber-500/20 font-bold scale-105'
                  : 'bg-[#12141d] text-slate-300 hover:text-white border border-amber-500/15 hover:border-amber-500/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((catObj, idx) => {
            const IconComp = getCategoryIcon(catObj.category);
            return (
              <motion.div
                key={catObj.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-[#10121b] border border-amber-500/20 hover:border-amber-500/50 rounded-2xl p-6 shadow-xl relative group transition-all duration-300 hover:-translate-y-1"
              >
                {/* Header Icon */}
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-amber-500/15">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400 group-hover:bg-amber-500 group-hover:text-[#0b0c10] transition-colors">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white tracking-wide">
                    {catObj.category}
                  </h3>
                </div>

                {/* Skill Items Progress List */}
                <div className="space-y-4">
                  {catObj.skills.map((skill) => (
                    <div key={skill.name} className="space-y-1.5">
                      <div className="flex justify-between items-center text-xs font-medium">
                        <span className={`flex items-center gap-1.5 ${skill.highlight ? 'text-amber-300 font-bold' : 'text-slate-300'}`}>
                          {skill.highlight && <Sparkles className="w-3 h-3 text-amber-400" />}
                          {skill.name}
                        </span>
                        <span className="text-amber-400/90 font-mono text-[11px] font-bold">
                          {skill.level}%
                        </span>
                      </div>

                      {/* Progress Bar Container */}
                      <div className="w-full h-2 rounded-full bg-[#08090d] overflow-hidden p-[1px] border border-amber-500/10">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.2 }}
                          className={`h-full rounded-full ${
                            skill.highlight
                              ? 'bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-300 shadow-sm shadow-amber-400'
                              : 'bg-gradient-to-r from-amber-500/80 to-amber-600/80'
                          }`}
                        />
                      </div>
                    </div>
                  ))}
                </div>

              </motion.div>
            );
          })}
        </div>

        {/* Spoken Languages & Problem Solving Platforms Highlights Row */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Spoken Languages Card */}
          <div className="bg-[#10121b] border border-amber-500/20 rounded-2xl p-6 flex flex-col justify-between">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400">
                <Languages className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-base font-bold text-white">Spoken Languages Proficiency</h4>
                <p className="text-xs text-slate-400">Multilingual communication capabilities</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-2">
              {personalInfo.languages.map((lang) => (
                <div key={lang.name} className="bg-[#0b0c10] p-3 rounded-xl border border-amber-500/15 text-center">
                  <span className="text-sm font-bold text-white block">{lang.name}</span>
                  <span className="text-[11px] text-amber-400 font-mono">{lang.proficiency}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Problem Solving Platforms Card */}
          <div className="bg-[#10121b] border border-amber-500/20 rounded-2xl p-6 flex flex-col justify-between">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400">
                <Code2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-base font-bold text-white">Competitive Coding Platforms</h4>
                <p className="text-xs text-slate-400">Continuous DSA problem-solving practitioner</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="bg-[#0b0c10] p-3 rounded-xl border border-amber-500/15 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-300 font-black flex items-center justify-center text-xs">
                  LC
                </div>
                <div>
                  <span className="text-xs font-bold text-white block">LeetCode</span>
                  <span className="text-[10px] text-slate-400">C++ / Array &amp; Strings</span>
                </div>
              </div>

              <div className="bg-[#0b0c10] p-3 rounded-xl border border-amber-500/15 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-300 font-black flex items-center justify-center text-xs">
                  HR
                </div>
                <div>
                  <span className="text-xs font-bold text-white block">HackerRank</span>
                  <span className="text-[10px] text-slate-400">C++ Badges Verified</span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
