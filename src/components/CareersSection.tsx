import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Briefcase, ArrowUpRight, CheckCircle2, Send, X, Users, HeartHandshake } from 'lucide-react';
import { JOB_VACANCIES } from '../data/fikaData';
import { JobVacancy } from '../types';

export const CareersSection: React.FC = () => {
  const [selectedJob, setSelectedJob] = useState<JobVacancy | null>(null);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', note: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setSelectedJob(null);
      setFormData({ name: '', email: '', phone: '', note: '' });
    }, 2500);
  };

  return (
    <section id="careers" className="py-24 bg-[#F8F6F1] border-y border-[#1A1A1A]/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* NKORA Style Main Banner Title */}
        <div className="text-center max-w-4xl mx-auto space-y-6 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-none bg-[#F7F5F0] text-[#1A1A1A] text-xs uppercase tracking-[0.2em] font-medium border border-[#D9D7D2]">
            <Users className="w-3.5 h-3.5 text-[#1A1A1A]" />
            <span>Join Our Bradford Team</span>
          </div>

          <h2 className="text-4xl sm:text-7xl font-serif font-bold text-[#1A1A1A] tracking-tight uppercase leading-none">
            WELCOMING <br />
            <span className="italic font-normal">FRIENDLY</span> <br />
            SKILLED
          </h2>

          <p className="text-sm sm:text-base text-[#4A4A4A] font-light max-w-xl mx-auto">
            We are looking for individuals with experience in the speciality coffee industry who are looking to expand on their skills and challenge themselves.
          </p>
        </div>

        {/* Current Vacancies List */}
        <div className="max-w-4xl mx-auto space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#A6A39E] mb-6">
            Current Vacancies
          </h3>

          {JOB_VACANCIES.map((job) => (
            <div
              key={job.id}
              className="bg-[#FDFCFB] p-6 sm:p-8 rounded-none border border-[#D9D7D2] hover:border-[#1A1A1A] transition-all duration-300 flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <h4 className="font-serif text-2xl font-bold text-[#1A1A1A] italic">{job.title}</h4>
                  <span className="px-3 py-1 rounded-none bg-[#F7F5F0] text-[#1A1A1A] text-[10px] font-bold uppercase tracking-[0.15em] border border-[#D9D7D2]">
                    {job.type}
                  </span>
                </div>
                <p className="text-xs text-[#A6A39E]">{job.location}</p>
                <p className="text-xs text-[#4A4A4A] font-light max-w-lg">{job.description}</p>
              </div>

              <button
                onClick={() => setSelectedJob(job)}
                id={`apply-vacancy-btn-${job.id}`}
                className="inline-flex items-center gap-2 bg-[#1A1A1A] text-[#FDFCFB] px-6 py-3 rounded-none text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#C5A059] hover:text-[#1A1A1A] transition-colors shrink-0"
              >
                <span>Apply Now</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

      </div>

      {/* Application Drawer / Modal */}
      <AnimatePresence>
        {selectedJob && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A1A]/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#FDFCFB] border border-[#D9D7D2] rounded-none p-8 max-w-lg w-full relative shadow-2xl space-y-6"
            >
              <button
                onClick={() => setSelectedJob(null)}
                className="absolute top-6 right-6 p-2 rounded-none bg-[#F7F5F0] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A6A39E]">
                  Job Application
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#1A1A1A] italic">
                  {selectedJob.title}
                </h3>
              </div>

              {submitted ? (
                <div className="py-12 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h4 className="font-serif text-2xl font-bold text-[#1A1A1A]">Application Sent</h4>
                  <p className="text-xs text-[#4A4A4A]">Thank you! Our management team will review your details shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#1A1A1A] block mb-1">
                      Full Name
                    </label>
                    <input
                      required
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Maya Lin"
                      className="w-full px-4 py-3 rounded-none bg-[#F8F6F1] border border-[#D9D7D2] text-xs text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#1A1A1A] block mb-1">
                        Email Address
                      </label>
                      <input
                        required
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="maya@example.com"
                        className="w-full px-4 py-3 rounded-none bg-[#F8F6F1] border border-[#D9D7D2] text-xs text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#1A1A1A] block mb-1">
                        Phone Number
                      </label>
                      <input
                        required
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+44 7700 900000"
                        className="w-full px-4 py-3 rounded-none bg-[#F8F6F1] border border-[#D9D7D2] text-xs text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#1A1A1A] block mb-1">
                      Coffee Experience & Intro
                    </label>
                    <textarea
                      rows={3}
                      value={formData.note}
                      onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                      placeholder="Tell us briefly about your coffee experience or passion for hospitality..."
                      className="w-full px-4 py-3 rounded-none bg-[#F8F6F1] border border-[#D9D7D2] text-xs text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
                    />
                  </div>

                  <button
                    type="submit"
                    id="submit-vacancy-app-btn"
                    className="w-full py-4 rounded-none bg-[#1A1A1A] text-[#FDFCFB] text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#C5A059] hover:text-[#1A1A1A] transition-colors flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Application</span>
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
