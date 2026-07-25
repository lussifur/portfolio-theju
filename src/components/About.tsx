import React, { useState } from 'react';
import { motion } from 'motion/react';
import { personalInfo } from '../data/resumeData';
import { Code2, Brain, Globe, Cpu, Check, Terminal, Play, Sparkles, User, Award, BookOpen } from 'lucide-react';

export const About: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'cpp' | 'js' | 'profile'>('cpp');
  const [outputConsole, setOutputConsole] = useState<string | null>(null);

  const pillars = [
    {
      icon: Code2,
      title: "Strong C / C++ & DSA Foundation",
      description: "Deep understanding of Object-Oriented Programming (OOP), Data Structures & Algorithms, memory management, and time complexity optimization."
    },
    {
      icon: Globe,
      title: "Full-Stack Web Development",
      description: "Experience building responsive client interfaces, DOM interactions, and structured databases in the Future Interns Fellowship."
    },
    {
      icon: Cpu,
      title: "AI & Smart Sustainability",
      description: "Certified by IBM SkillsBuild in AI and sustainability models applied to Smart Agriculture (SIH) and Urban Mobility systems."
    },
    {
      icon: Brain,
      title: "Analytical Problem Solver",
      description: "Proven academic track record with 99.06% in SSLC and 95.04% in Intermediate, actively solving challenges on LeetCode & HackerRank."
    }
  ];

  const handleRunCode = () => {
    if (activeTab === 'cpp') {
      setOutputConsole("Executing g++ main.cpp -o app && ./app...\n>>> Candidate: Thejashwini L\n>>> University: Alliance University (CSE 2028)\n>>> Target: Full-Stack & AI Software Roles\n>>> Status: All tests passed!");
    } else if (activeTab === 'js') {
      setOutputConsole("Running Node.js runtime environment...\n>>> TechStack: ['C++', 'JavaScript', 'HTML5/CSS3', 'MySQL', 'DSA']\n>>> SIH Project: Smart Irrigation & Rainwater Harvesting\n>>> Ready for deployment!");
    } else {
      setOutputConsole("Fetching profile record...\n>>> 10th Score: 99.06%\n>>> 12th Score: 95.04%\n>>> Leadership: IIC Student Coordinator\n>>> Fellowships: Future Interns & IBM SkillsBuild");
    }
  };

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#090a0e]/90 border-t border-amber-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono tracking-widest uppercase mb-3">
            <User className="w-3.5 h-3.5" />
            <span>ABOUT ME</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Crafting Digital Experiences That Make <span className="text-amber-400">Impact</span>
          </h2>
          <p className="mt-4 text-slate-300 text-base sm:text-lg leading-relaxed">
            Passionate B.Tech Computer Science student blending theoretical computer science with hands-on web and AI applications.
          </p>
        </div>

        {/* Content Layout: Left Core Pillars, Right Interactive Code Terminal */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Side: Bio & Core Value Pillars */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="bg-[#10121a] rounded-2xl p-6 sm:p-8 border border-amber-500/20 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />
              
              <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-amber-400" />
                <span>Academic & Engineering Background</span>
              </h3>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                Currently pursuing B.Tech in Computer Science & Engineering at <strong className="text-white">Alliance University, Bangalore</strong> (2024–2028). Driven by curiosity and rigorous academic discipline, I specialize in <strong className="text-amber-300">C++ Data Structures</strong>, <strong className="text-amber-300">Full-Stack Web Development</strong>, and <strong className="text-amber-300">AI-driven smart systems</strong>.
              </p>

              {/* Highlights Bullet List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-300">
                <div className="flex items-center gap-2.5 bg-[#0b0c10] p-3 rounded-lg border border-amber-500/15">
                  <Check className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Clean & Efficient Code</span>
                </div>
                <div className="flex items-center gap-2.5 bg-[#0b0c10] p-3 rounded-lg border border-amber-500/15">
                  <Check className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Problem Solving Focus</span>
                </div>
                <div className="flex items-center gap-2.5 bg-[#0b0c10] p-3 rounded-lg border border-amber-500/15">
                  <Check className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>SIH Hackathon Experience</span>
                </div>
                <div className="flex items-center gap-2.5 bg-[#0b0c10] p-3 rounded-lg border border-amber-500/15">
                  <Check className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>IIC Leadership Role</span>
                </div>
              </div>
            </div>

            {/* 4 Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pillars.map((pillar, index) => {
                const IconComponent = pillar.icon;
                return (
                  <div
                    key={index}
                    className="group bg-[#10121b] border border-amber-500/15 hover:border-amber-500/40 p-5 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/10"
                  >
                    <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400 mb-3 group-hover:bg-amber-500 group-hover:text-[#0b0c10] transition-colors">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h4 className="text-sm font-bold text-white mb-1">{pillar.title}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">{pillar.description}</p>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Side: Interactive Code Sandbox Widget */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <div className="rounded-2xl bg-[#08090e] border border-amber-500/25 shadow-2xl overflow-hidden font-mono text-xs">
              
              {/* Window Header */}
              <div className="bg-[#12141d] px-4 py-3 border-b border-amber-500/20 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="text-slate-400 text-[11px] ml-2 flex items-center gap-1.5 font-bold">
                    <Terminal className="w-3.5 h-3.5 text-amber-400" />
                    <span>thejashwini-workspace</span>
                  </span>
                </div>

                {/* Code Tabs */}
                <div className="flex items-center gap-1 bg-[#0b0c10] p-1 rounded-lg border border-amber-500/15">
                  <button
                    onClick={() => { setActiveTab('cpp'); setOutputConsole(null); }}
                    className={`px-2.5 py-1 rounded text-[10px] font-bold transition-colors ${
                      activeTab === 'cpp' ? 'bg-amber-500 text-[#0b0c10]' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    main.cpp
                  </button>
                  <button
                    onClick={() => { setActiveTab('js'); setOutputConsole(null); }}
                    className={`px-2.5 py-1 rounded text-[10px] font-bold transition-colors ${
                      activeTab === 'js' ? 'bg-amber-500 text-[#0b0c10]' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    stack.js
                  </button>
                  <button
                    onClick={() => { setActiveTab('profile'); setOutputConsole(null); }}
                    className={`px-2.5 py-1 rounded text-[10px] font-bold transition-colors ${
                      activeTab === 'profile' ? 'bg-amber-500 text-[#0b0c10]' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    stats.json
                  </button>
                </div>
              </div>

              {/* Code Snippet Area */}
              <div className="p-5 text-slate-300 leading-relaxed overflow-x-auto min-h-[260px] bg-[#07080b]">
                {activeTab === 'cpp' && (
                  <pre className="text-amber-200/90 font-mono">
                    <code>
                      <span className="text-purple-400">#include</span> <span className="text-emerald-300">&lt;iostream&gt;</span>{'\n'}
                      <span className="text-purple-400">#include</span> <span className="text-emerald-300">&lt;string&gt;</span>{'\n\n'}
                      <span className="text-blue-400">class</span> <span className="text-yellow-300">SoftwareEngineer</span> {'{'}{'\n'}
                      {'  '}<span className="text-blue-400">public:</span>{'\n'}
                      {'    '}<span className="text-blue-400">std::string</span> name = <span className="text-emerald-300">&quot;Thejashwini L&quot;</span>;{'\n'}
                      {'    '}<span className="text-blue-400">std::string</span> university = <span className="text-emerald-300">&quot;Alliance University&quot;</span>;{'\n'}
                      {'    '}<span className="text-blue-400">int</span> graduationYear = <span className="text-amber-400">2028</span>;{'\n\n'}
                      {'    '}<span className="text-blue-400">void</span> solveProblem() {'{'}{'\n'}
                      {'      '}<span className="text-blue-400">std::cout</span> &lt;&lt; <span className="text-emerald-300">&quot;Applying DSA &amp; AI logic...&quot;</span> &lt;&lt; <span className="text-blue-400">std::endl</span>;{'\n'}
                      {'    '}{'}'}{'\n'}
                      {'}'};{'\n\n'}
                      <span className="text-blue-400">int</span> <span className="text-yellow-300">main</span>() {'{'}{'\n'}
                      {'  '}SoftwareEngineer engineer;{'\n'}
                      {'  '}engineer.solveProblem();{'\n'}
                      {'  '}<span className="text-purple-400">return</span> <span className="text-amber-400">0</span>;{'\n'}
                      {'}'}
                    </code>
                  </pre>
                )}

                {activeTab === 'js' && (
                  <pre className="text-amber-200/90 font-mono">
                    <code>
                      <span className="text-purple-400">const</span> developer = {'{'}{'\n'}
                      {'  '}name: <span className="text-emerald-300">&apos;Thejashwini L&apos;</span>,{'\n'}
                      {'  '}skills: [<span className="text-emerald-300">&apos;C++&apos;</span>, <span className="text-emerald-300">&apos;JavaScript&apos;</span>, <span className="text-emerald-300">&apos;MySQL&apos;</span>, <span className="text-emerald-300">&apos;HTML5/CSS3&apos;</span>],{'\n'}
                      {'  '}fellowship: <span className="text-emerald-300">&apos;Future Interns Full Stack Web&apos;</span>,{'\n'}
                      {'  '}internship: <span className="text-emerald-300">&apos;IBM SkillsBuild AI &amp; Sustainability&apos;</span>,{'\n'}
                      {'  '}isAvailableForOpportunities: <span className="text-purple-400">true</span>{'\n'}
                      {'}'};{'\n\n'}
                      console.log(<span className="text-emerald-300">`Hello, I am ${'{'}developer.name{'}'}`</span>);
                    </code>
                  </pre>
                )}

                {activeTab === 'profile' && (
                  <pre className="text-amber-200/90 font-mono">
                    <code>
                      {`{
  "academicRecords": {
    "sslc10th": "99.06%",
    "intermediate12th": "95.04%",
    "degree": "B.Tech CSE @ Alliance University"
  },
  "certifications": [
    "NPTEL Data Structure & Algorithm",
    "MATLAB Statistics Onramp",
    "Microsoft Power Apps Canvas",
    "Deloitte Data Analytics",
    "AWS Solutions Architecture"
  ]
}`}
                    </code>
                  </pre>
                )}
              </div>

              {/* Execution Controls Footer */}
              <div className="bg-[#0e1017] p-3 border-t border-amber-500/15 flex items-center justify-between">
                <button
                  onClick={handleRunCode}
                  className="flex items-center gap-2 px-3.5 py-1.5 rounded bg-amber-500 hover:bg-amber-400 text-[#0b0c10] font-bold text-[11px] transition-colors"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Execute Code</span>
                </button>

                <div className="text-[10px] text-slate-400 flex items-center gap-2">
                  <Sparkles className="w-3 h-3 text-amber-400" />
                  <span>Click Execute to simulate terminal output</span>
                </div>
              </div>

              {/* Console Output Block */}
              {outputConsole && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="bg-[#050608] p-4 border-t border-amber-500/30 font-mono text-[11px] text-emerald-400 whitespace-pre-wrap leading-relaxed"
                >
                  {outputConsole}
                </motion.div>
              )}

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
