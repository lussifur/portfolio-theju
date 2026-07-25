import React, { useState } from 'react';
import { motion } from 'motion/react';
import { projectsData } from '../data/resumeData';
import { Project } from '../types';
import { ProjectModal } from './ProjectModal';
import { FolderCode, Sparkles, ExternalLink, Cpu, Layers, ArrowUpRight, Droplets, MapPin, Sprout, Car } from 'lucide-react';

export const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filterCategories = ['All', 'AI & Smart Systems', 'Web Apps', 'IoT & Hardware'];

  const filteredProjects = activeCategory === 'All'
    ? projectsData
    : projectsData.filter(p => p.category === activeCategory);

  const getProjectIcon = (demoType: string) => {
    switch (demoType) {
      case 'irrigation': return Droplets;
      case 'travel': return MapPin;
      case 'agritech': return Sprout;
      case 'traffic': return Car;
      default: return Cpu;
    }
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-[#0a0b0f] border-t border-amber-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono tracking-widest uppercase mb-3">
            <FolderCode className="w-3.5 h-3.5" />
            <span>FEATURED WORK</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Engineering &amp; Academic <span className="text-amber-400">Projects</span>
          </h2>
          <p className="mt-3 text-slate-300 text-base">
            Innovative software solutions developed for Smart India Hackathon (SIH), web applications, and urban intelligence algorithms.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filterCategories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-[#0b0c10] shadow-lg shadow-amber-500/20 font-bold scale-105'
                  : 'bg-[#12141d] text-slate-300 hover:text-white border border-amber-500/15 hover:border-amber-500/40'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Modern Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project, index) => {
            const IconComponent = getProjectIcon(project.demoType);

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative bg-[#10121b] border border-amber-500/20 hover:border-amber-500/60 rounded-2xl overflow-hidden shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
              >
                {/* Visual Header Banner Graphic */}
                <div className="relative h-48 sm:h-56 bg-gradient-to-br from-[#121422] via-[#0b0d16] to-[#07080d] p-6 border-b border-amber-500/15 flex flex-col justify-between overflow-hidden">
                  
                  {/* Glowing background halo */}
                  <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-amber-500/20 transition-all duration-500" />

                  {/* Top Badges Row */}
                  <div className="flex items-center justify-between z-10">
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 font-mono text-[11px] font-bold">
                        {project.category}
                      </span>
                      {project.isSIH && (
                        <span className="px-2.5 py-1 rounded-full bg-amber-500 text-[#0c0d12] font-mono text-[10px] font-extrabold tracking-wider uppercase">
                          SIH Hackathon
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => setSelectedProject(project)}
                      className="p-2 rounded-xl bg-[#0b0c10]/80 text-amber-400 hover:text-white hover:bg-amber-500 border border-amber-500/30 transition-all hover:scale-110"
                      title="Inspect Architecture & Demo"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Visual Center Graphic Mockup */}
                  <div className="my-auto z-10 flex items-center justify-between">
                    <div className="space-y-1">
                      <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-amber-400 transition-colors tracking-tight">
                        {project.title}
                      </h3>
                      <p className="text-xs text-slate-400 font-mono">
                        Tech Stack: {project.techStack.slice(0, 3).join(' • ')}
                      </p>
                    </div>

                    <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 group-hover:scale-110 group-hover:bg-amber-500 group-hover:text-[#0b0c10] transition-all">
                      <IconComponent className="w-6 h-6" />
                    </div>
                  </div>

                </div>

                {/* Body Content */}
                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-4">
                      {project.shortDescription}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded-md bg-[#08090f] text-amber-300/90 border border-amber-500/15 font-mono text-[11px]"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-xs text-amber-300 bg-[#0b0c10] hover:bg-amber-500/15 border border-amber-500/30 hover:border-amber-500/60 transition-all duration-300 group/btn"
                  >
                    <span>View Architecture &amp; Interactive Demo</span>
                    <Sparkles className="w-3.5 h-3.5 text-amber-400 group-hover/btn:rotate-12 transition-transform" />
                  </button>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>

      {/* Project Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
