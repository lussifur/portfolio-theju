import React, { useState } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { personalInfo } from '../data/resumeData';
import { Mail, Phone, MapPin, Linkedin, Send, CheckCircle2, MessageSquare, Clock, Calendar, Sparkles, User, ArrowRight } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Full Stack / AI Opportunity',
    message: ''
  });

  const [topic, setTopic] = useState<string>('Full Stack / AI Opportunity');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  const topicChips = [
    'Full Stack / AI Opportunity',
    'Project Collaboration',
    'SIH & Hackathon Networking',
    'General Inquiry'
  ];

  const calendarSlots = [
    'Mon, 10:00 AM IST',
    'Tue, 02:00 PM IST',
    'Wed, 11:30 AM IST',
    'Thu, 04:00 PM IST'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return;
    }

    setSubmitting(true);

    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);

      // Trigger celebratory confetti burst
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#fbbf24', '#f59e0b', '#fef08a', '#ffffff']
      });
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-[#090a0e] border-t border-amber-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono tracking-widest uppercase mb-3">
            <Mail className="w-3.5 h-3.5" />
            <span>GET IN TOUCH</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Let&apos;s Build Something <span className="text-amber-400">Extraordinary</span>
          </h2>
          <p className="mt-3 text-slate-300 text-base">
            Open for internships, full-stack software development roles, AI project collaborations, and hackathons.
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Side: Contact Cards & Quick Slot Selector */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Direct Channels Box */}
            <div className="bg-[#10121b] border border-amber-500/20 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl">
              <h3 className="text-xl font-bold text-white mb-2">Contact Details</h3>

              <div className="space-y-4 text-sm text-slate-300">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-4 p-3.5 rounded-xl bg-[#0b0c10] hover:bg-amber-500/10 border border-amber-500/15 hover:border-amber-500/40 transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0 group-hover:bg-amber-500 group-hover:text-[#0b0c10] transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-slate-400 block">Email Address</span>
                    <span className="font-bold text-white group-hover:text-amber-400 transition-colors text-xs sm:text-sm">
                      {personalInfo.email}
                    </span>
                  </div>
                </a>

                <a
                  href={`tel:${personalInfo.phone}`}
                  className="flex items-center gap-4 p-3.5 rounded-xl bg-[#0b0c10] hover:bg-amber-500/10 border border-amber-500/15 hover:border-amber-500/40 transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0 group-hover:bg-amber-500 group-hover:text-[#0b0c10] transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-slate-400 block">Phone / WhatsApp</span>
                    <span className="font-bold text-white group-hover:text-amber-400 transition-colors text-xs sm:text-sm">
                      {personalInfo.phone}
                    </span>
                  </div>
                </a>

                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-3.5 rounded-xl bg-[#0b0c10] hover:bg-amber-500/10 border border-amber-500/15 hover:border-amber-500/40 transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0 group-hover:bg-amber-500 group-hover:text-[#0b0c10] transition-colors">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-slate-400 block">LinkedIn Profile</span>
                    <span className="font-bold text-white group-hover:text-amber-400 transition-colors text-xs sm:text-sm">
                      thejashwini-l-19ab1a379
                    </span>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-3.5 rounded-xl bg-[#0b0c10] border border-amber-500/15">
                  <div className="w-10 h-10 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-slate-400 block">Current Location</span>
                    <span className="font-bold text-white text-xs sm:text-sm">{personalInfo.location}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Slot Schedule Selector */}
            <div className="bg-[#10121b] border border-amber-500/20 rounded-2xl p-6 space-y-3">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <Calendar className="w-4 h-4 text-amber-400" />
                <span>Schedule a 15-min Technical Chat</span>
              </h4>
              <p className="text-xs text-slate-400">
                Select an open slot to propose a quick meeting:
              </p>

              <div className="grid grid-cols-2 gap-2 pt-1">
                {calendarSlots.map((slot) => (
                  <button
                    key={slot}
                    onClick={() => setSelectedSlot(slot)}
                    className={`p-2.5 rounded-xl text-xs font-mono transition-all text-center ${
                      selectedSlot === slot
                        ? 'bg-amber-500 text-[#0b0c10] font-bold shadow-md'
                        : 'bg-[#0b0c10] text-slate-300 hover:text-white border border-amber-500/15'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>

              {selectedSlot && (
                <div className="text-[11px] text-amber-300 font-mono bg-amber-500/10 p-2.5 rounded-lg border border-amber-500/20 flex items-center gap-1.5 mt-2">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  <span>Selected slot: {selectedSlot}. Send message below!</span>
                </div>
              )}
            </div>

          </motion.div>

          {/* Right Side: Interactive Message Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="bg-[#10121b] border border-amber-500/25 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

              <h3 className="text-2xl font-bold text-white mb-2">Send a Direct Message</h3>
              <p className="text-xs sm:text-sm text-slate-300 mb-6">
                Fill out the form below or pick a pre-set topic to initiate conversation.
              </p>

              {/* Topic Chips */}
              <div className="mb-6 space-y-2">
                <span className="text-xs font-mono text-slate-400 block uppercase">Inquiry Purpose:</span>
                <div className="flex flex-wrap gap-2">
                  {topicChips.map((t) => (
                    <button
                      type="button"
                      key={t}
                      onClick={() => { setTopic(t); setFormData({ ...formData, subject: t }); }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                        topic === t
                          ? 'bg-amber-500 text-[#0b0c10] font-bold'
                          : 'bg-[#0b0c10] text-slate-300 border border-amber-500/15 hover:border-amber-500/40'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-[#0b0c10] border border-amber-500/40 rounded-xl p-8 text-center space-y-4 my-6"
                >
                  <div className="w-16 h-16 bg-amber-500/20 text-amber-400 rounded-full flex items-center justify-center mx-auto border border-amber-400/40">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold text-white">Message Delivered Successfully!</h4>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
                    Thank you for reaching out, <strong className="text-amber-300">{formData.name}</strong>. I will review your note and respond promptly to <strong>{formData.email}</strong>.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', email: '', subject: 'Full Stack / AI Opportunity', message: '' });
                    }}
                    className="px-6 py-2.5 bg-amber-500 text-[#0b0c10] font-bold text-xs rounded-xl hover:bg-amber-400 transition-colors"
                  >
                    Send Another Note
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-300">Your Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Rahul Sharma"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-[#0b0c10] border border-amber-500/20 focus:border-amber-400 rounded-xl px-4 py-3 text-xs sm:text-sm text-white focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-300">Your Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="name@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-[#0b0c10] border border-amber-500/20 focus:border-amber-400 rounded-xl px-4 py-3 text-xs sm:text-sm text-white focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono text-slate-300">Subject</label>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full bg-[#0b0c10] border border-amber-500/20 focus:border-amber-400 rounded-xl px-4 py-3 text-xs sm:text-sm text-white focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono text-slate-300">Message Content *</label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Share details about the role, hackathon, or project collaboration opportunity..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-[#0b0c10] border border-amber-500/20 focus:border-amber-400 rounded-xl px-4 py-3 text-xs sm:text-sm text-white focus:outline-none transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 px-6 rounded-xl font-bold text-sm text-[#0b0c10] bg-gradient-to-r from-amber-400 via-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 transition-all duration-300 shadow-xl shadow-amber-500/20 flex items-center justify-center gap-2 active:scale-98 disabled:opacity-50"
                  >
                    {submitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                        <span>Transmitting Message...</span>
                      </>
                    ) : (
                      <>
                        <span>SEND MESSAGE</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
