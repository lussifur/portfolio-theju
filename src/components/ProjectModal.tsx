import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Project } from '../types';
import { 
  X, 
  Sparkles, 
  CheckCircle2, 
  Layers, 
  Play, 
  ExternalLink, 
  Cpu, 
  Droplets, 
  MapPin, 
  Sprout, 
  Car, 
  Zap,
  Info,
  Calendar,
  DollarSign,
  Compass
} from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  // Demo states for Irrigation simulator
  const [moisture, setMoisture] = useState<number>(32);
  const [rainForecast, setRainForecast] = useState<boolean>(true);

  // Demo states for Travel tracker simulator
  const [tripExpenses, setTripExpenses] = useState<number>(4500);
  const [newExpense, setNewExpense] = useState<string>('');
  const [expenseList, setExpenseList] = useState<string[]>(['Hotel Booking - ₹2,500', 'Train Tickets - ₹1,200', 'Local Guide - ₹800']);

  // Demo states for AgriTech
  const [nitrogen, setNitrogen] = useState<number>(65);
  const [phLevel, setPhLevel] = useState<number>(6.5);

  // Demo states for Traffic
  const [vehicleDensity, setVehicleDensity] = useState<number>(85);

  if (!project) return null;

  const isPumpActive = moisture < 40 && !rainForecast;

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (newExpense.trim()) {
      setExpenseList([...expenseList, newExpense.trim()]);
      setTripExpenses(tripExpenses + 500);
      setNewExpense('');
    }
  };

  const getRecommendedCrop = () => {
    if (phLevel < 6.0) return "Tea & Rice (Acidic Soil Optimal)";
    if (phLevel > 7.5) return "Barley, Wheat & Cotton (Alkaline Soil)";
    if (nitrogen > 70) return "Sugarcane & Maize (High Nitrogen Req)";
    return "Pulse Crops, Wheat & Vegetables";
  };

  const getGreenLightTimer = () => {
    return Math.min(120, Math.max(20, Math.round(vehicleDensity * 1.1)));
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
          className="fixed inset-0 bg-[#06070a]/80 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl bg-[#0d0f17] border border-amber-500/30 rounded-2xl shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col"
        >
          {/* Header */}
          <div className="bg-[#121522] px-6 py-5 border-b border-amber-500/20 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Cpu className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">{project.title}</h3>
                  {project.isSIH && (
                    <span className="px-2 py-0.5 rounded bg-amber-500 text-[#0c0d12] font-black text-[10px] uppercase font-mono">
                      SIH Hackathon
                    </span>
                  )}
                </div>
                <p className="text-xs text-amber-300/80 font-mono">{project.category}</p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-[#0b0c10] text-slate-400 hover:text-white hover:bg-amber-500/20 border border-amber-500/20 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Scrollable Body */}
          <div className="p-6 overflow-y-auto space-y-8 text-slate-300 text-sm leading-relaxed">
            
            {/* Description */}
            <div className="space-y-2">
              <h4 className="text-xs font-mono uppercase text-amber-400 font-bold tracking-widest">Project Overview</h4>
              <p className="text-slate-200 text-base">{project.fullDescription}</p>
              
              <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3.5 flex items-start gap-3 mt-3">
                <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <p className="text-xs text-amber-200 font-medium">
                  <strong>Impact &amp; Goal:</strong> {project.impact}
                </p>
              </div>
            </div>

            {/* Architecture Flow Diagram */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono uppercase text-amber-400 font-bold tracking-widest flex items-center gap-2">
                <Layers className="w-4 h-4 text-amber-400" />
                <span>System Architecture &amp; Data Pipeline</span>
              </h4>
              
              <div className="bg-[#08090f] p-4 rounded-xl border border-amber-500/20 font-mono text-xs text-amber-300/90 leading-relaxed">
                {project.architectureDetails}
              </div>
            </div>

            {/* Features & Tech Stack */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Features List */}
              <div className="bg-[#101320] p-5 rounded-xl border border-amber-500/15 space-y-3">
                <h4 className="text-xs font-mono uppercase text-white font-bold tracking-wider">Key Functional Modules</h4>
                <ul className="space-y-2.5 text-xs text-slate-300">
                  {project.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack Pills */}
              <div className="bg-[#101320] p-5 rounded-xl border border-amber-500/15 space-y-3">
                <h4 className="text-xs font-mono uppercase text-white font-bold tracking-wider">Technologies &amp; Libraries</h4>
                <div className="flex flex-wrap gap-2 pt-1">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg bg-[#0b0c10] text-amber-300 border border-amber-500/25 font-mono text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

            </div>

            {/* INTERACTIVE SIMULATION SANDBOX */}
            <div className="bg-[#090b12] border border-amber-500/30 rounded-2xl p-6 relative overflow-hidden">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-amber-500/15">
                <div className="flex items-center gap-2">
                  <Play className="w-4 h-4 text-amber-400 fill-current" />
                  <h4 className="text-sm font-bold text-white">Interactive Concept Sandbox</h4>
                </div>
                <span className="text-[10px] font-mono text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded border border-amber-500/20">
                  Live Algorithm Simulator
                </span>
              </div>

              {/* Demo: Irrigation Simulator */}
              {project.demoType === 'irrigation' && (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    {/* Controls */}
                    <div className="bg-[#101320] p-4 rounded-xl border border-amber-500/15 space-y-3">
                      <label className="text-xs font-bold text-white flex justify-between">
                        <span>Soil Moisture Telemetry:</span>
                        <span className="text-amber-400 font-mono">{moisture}%</span>
                      </label>
                      <input
                        type="range"
                        min="10"
                        max="90"
                        value={moisture}
                        onChange={(e) => setMoisture(Number(e.target.value))}
                        className="w-full accent-amber-400 cursor-pointer"
                      />

                      <div className="flex items-center justify-between pt-2 border-t border-amber-500/10">
                        <span className="text-xs text-slate-300">Rainfall Forecast:</span>
                        <button
                          onClick={() => setRainForecast(!rainForecast)}
                          className={`px-3 py-1 rounded text-xs font-bold transition-colors ${
                            rainForecast ? 'bg-sky-500/20 text-sky-400 border border-sky-500/40' : 'bg-slate-800 text-slate-400'
                          }`}
                        >
                          {rainForecast ? 'Rain Expected (Hold Pump)' : 'Clear Sky'}
                        </button>
                      </div>
                    </div>

                    {/* Output Status */}
                    <div className="bg-[#101320] p-4 rounded-xl border border-amber-500/15 flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] uppercase font-mono text-slate-400">Pump Actuator Logic:</span>
                        <div className="flex items-center gap-2 mt-2">
                          <Droplets className={`w-5 h-5 ${isPumpActive ? 'text-amber-400 animate-bounce' : 'text-slate-500'}`} />
                          <span className={`text-base font-extrabold ${isPumpActive ? 'text-amber-400' : 'text-slate-400'}`}>
                            {isPumpActive ? 'WATER PUMP ACTIVE' : 'PUMP IDLE (Water Saved)'}
                          </span>
                        </div>
                      </div>

                      <p className="text-[11px] text-slate-400 mt-2 font-mono">
                        {moisture < 40 && rainForecast ? 'Moisture low (<40%), but rain forecast detected. Water held to prevent overflow.' : ''}
                        {moisture >= 40 ? 'Soil moisture optimal (>=40%). No irrigation needed.' : ''}
                        {isPumpActive ? 'Moisture dry (<40%) & no rain expected. Triggering automated water valve.' : ''}
                      </p>
                    </div>

                  </div>
                </div>
              )}

              {/* Demo: Travel Tracker Simulator */}
              {project.demoType === 'travel' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="bg-[#101320] p-3.5 rounded-xl border border-amber-500/15">
                      <span className="text-[10px] text-slate-400 uppercase font-mono">Total Budget Spent</span>
                      <p className="text-lg font-bold text-amber-400 font-mono mt-1">₹{tripExpenses.toLocaleString()}</p>
                    </div>
                    <div className="bg-[#101320] p-3.5 rounded-xl border border-amber-500/15">
                      <span className="text-[10px] text-slate-400 uppercase font-mono">Itinerary Stops</span>
                      <p className="text-lg font-bold text-white font-mono mt-1">{expenseList.length} Places</p>
                    </div>
                    <div className="bg-[#101320] p-3.5 rounded-xl border border-amber-500/15">
                      <span className="text-[10px] text-slate-400 uppercase font-mono">Current Trip</span>
                      <p className="text-xs font-bold text-amber-300 font-mono mt-1">Bangalore &rarr; Mysore</p>
                    </div>
                  </div>

                  <form onSubmit={handleAddExpense} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Add expense/stop (e.g., Entry Ticket - ₹500)"
                      value={newExpense}
                      onChange={(e) => setNewExpense(e.target.value)}
                      className="flex-1 bg-[#101320] border border-amber-500/20 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-[#0b0c10] font-bold text-xs rounded-lg transition-colors"
                    >
                      Add Stop
                    </button>
                  </form>

                  <div className="bg-[#101320] p-3 rounded-lg border border-amber-500/10 space-y-1">
                    {expenseList.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-xs text-slate-300 font-mono">
                        <span>• {item}</span>
                        <span className="text-amber-400">Saved</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Demo: AgriTech Simulator */}
              {project.demoType === 'agritech' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-[#101320] p-4 rounded-xl border border-amber-500/15 space-y-3">
                      <div>
                        <label className="text-xs font-bold text-white flex justify-between">
                          <span>Soil pH Level:</span>
                          <span className="text-amber-400 font-mono">{phLevel}</span>
                        </label>
                        <input
                          type="range"
                          min="4.5"
                          max="9.0"
                          step="0.1"
                          value={phLevel}
                          onChange={(e) => setPhLevel(Number(e.target.value))}
                          className="w-full accent-amber-400 cursor-pointer"
                        />
                      </div>

                      <div>
                        <label className="text-xs font-bold text-white flex justify-between">
                          <span>Nitrogen NPK Index:</span>
                          <span className="text-amber-400 font-mono">{nitrogen} kg/ha</span>
                        </label>
                        <input
                          type="range"
                          min="20"
                          max="120"
                          value={nitrogen}
                          onChange={(e) => setNitrogen(Number(e.target.value))}
                          className="w-full accent-amber-400 cursor-pointer"
                        />
                      </div>
                    </div>

                    <div className="bg-[#101320] p-4 rounded-xl border border-amber-500/15 flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] uppercase font-mono text-slate-400">AgriTech Recommendation:</span>
                        <div className="flex items-center gap-2 mt-2">
                          <Sprout className="w-5 h-5 text-amber-400" />
                          <span className="text-sm font-extrabold text-amber-300">
                            {getRecommendedCrop()}
                          </span>
                        </div>
                      </div>
                      <p className="text-[11px] text-slate-400 font-mono mt-2">
                        Yield boost estimated at +24% based on localized soil parameters.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Demo: Traffic Intelligence Simulator */}
              {project.demoType === 'traffic' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-[#101320] p-4 rounded-xl border border-amber-500/15 space-y-2">
                      <label className="text-xs font-bold text-white flex justify-between">
                        <span>Intersection Queue Density:</span>
                        <span className="text-amber-400 font-mono">{vehicleDensity} Vehicles/min</span>
                      </label>
                      <input
                        type="range"
                        min="10"
                        max="120"
                        value={vehicleDensity}
                        onChange={(e) => setVehicleDensity(Number(e.target.value))}
                        className="w-full accent-amber-400 cursor-pointer"
                      />
                    </div>

                    <div className="bg-[#101320] p-4 rounded-xl border border-amber-500/15 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] uppercase font-mono text-slate-400">Dynamic Signal Timing:</span>
                        <p className="text-2xl font-black text-amber-400 font-mono mt-1">
                          {getGreenLightTimer()} sec
                        </p>
                      </div>
                      <Car className="w-8 h-8 text-amber-400 opacity-80" />
                    </div>
                  </div>
                </div>
              )}

            </div>

          </div>

          {/* Modal Footer */}
          <div className="bg-[#121522] px-6 py-4 border-t border-amber-500/20 flex items-center justify-between shrink-0">
            <span className="text-xs text-slate-400 font-mono">
              Designed by <strong className="text-white">Thejashwini L</strong>
            </span>

            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#0b0c10] font-bold text-xs transition-colors shadow-lg shadow-amber-500/20"
            >
              Close Details
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
