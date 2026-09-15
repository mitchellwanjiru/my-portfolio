import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, FileText, AlertCircle, Search, Lightbulb, CheckCircle2, User, Layers } from 'lucide-react';

export interface CaseStudySection {
  heading: string;
  body?: string;
  intro?: string;
  items?: string[];
  callout?: string;
}

export interface CaseStudyData {
  title: string;
  subtitle: string;
  sections?: CaseStudySection[];
  problem?: string;
  investigation?: {
    intro: string;
    items: string[];
    summary: string;
  };
  proposedApproach?: string;
  outcome?: string;
  role: string;
  areas: string[];
}

interface CaseStudyModalProps {
  caseStudy: CaseStudyData | null;
  onClose: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ caseStudy, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (caseStudy) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [caseStudy, onClose]);

  if (!caseStudy) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="relative w-full max-w-3xl bg-[#0f0f12] border border-purple-500/30 rounded-2xl shadow-2xl overflow-hidden z-10 my-8 max-h-[90vh] flex flex-col"
        >
          {/* Header */}
          <div className="relative p-6 sm:p-8 bg-gradient-to-r from-purple-900/30 via-black to-pink-900/20 border-b border-gray-800">
            <button
              onClick={onClose}
              className="absolute top-6 right-6 w-9 h-9 rounded-full bg-gray-800/80 hover:bg-gray-700 text-gray-400 hover:text-white flex items-center justify-center transition-all duration-200 border border-gray-700"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-500/30 text-purple-300 text-xs font-semibold mb-3">
              <FileText size={14} /> Case Study
            </div>

            <h1 className="text-2xl sm:text-4xl font-bold text-white mb-2">
              {caseStudy.title}
            </h1>
            <p className="text-sm sm:text-base text-purple-300/90 font-medium">
              {caseStudy.subtitle}
            </p>
          </div>

          {/* Body Content */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-gray-300 leading-relaxed text-sm sm:text-base">
            {/* Dynamic Sections */}
            {caseStudy.sections && caseStudy.sections.map((sec, sIdx) => (
              <section key={sIdx} className="bg-black/40 border border-gray-800 rounded-xl p-5 sm:p-6 space-y-3">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-purple-400" />
                  {sec.heading}
                </h3>
                {sec.body && (
                  <p className="whitespace-pre-line text-gray-300">
                    {sec.body}
                  </p>
                )}
                {sec.intro && <p className="text-gray-300">{sec.intro}</p>}
                {sec.items && (
                  <ul className="space-y-2 py-1">
                    {sec.items.map((item, iIdx) => (
                      <li key={iIdx} className="flex items-start gap-2 text-sm text-gray-200">
                        <span className="text-purple-400 font-bold mt-0.5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {sec.callout && (
                  <div className="p-4 bg-purple-950/30 border-l-4 border-purple-500 rounded-r-lg text-sm text-gray-200 whitespace-pre-line">
                    {sec.callout}
                  </div>
                )}
              </section>
            ))}

            {/* Legacy Structured Sections (if sections array is not provided) */}
            {!caseStudy.sections && (
              <>
                {caseStudy.problem && (
                  <section className="bg-black/40 border border-gray-800 rounded-xl p-5 sm:p-6 space-y-3">
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      <AlertCircle className="w-5 h-5 text-purple-400" />
                      The Problem
                    </h3>
                    <p className="whitespace-pre-line text-gray-300">
                      {caseStudy.problem}
                    </p>
                  </section>
                )}

                {caseStudy.investigation && (
                  <section className="bg-black/40 border border-gray-800 rounded-xl p-5 sm:p-6 space-y-3">
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      <Search className="w-5 h-5 text-purple-400" />
                      Investigation
                    </h3>
                    <p className="text-gray-300">{caseStudy.investigation.intro}</p>
                    <ul className="space-y-2 py-2">
                      {caseStudy.investigation.items.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-200">
                          <span className="text-purple-400 font-bold mt-0.5">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="p-4 bg-purple-950/30 border-l-4 border-purple-500 rounded-r-lg text-sm text-gray-200 whitespace-pre-line">
                      {caseStudy.investigation.summary}
                    </div>
                  </section>
                )}

                {caseStudy.proposedApproach && (
                  <section className="bg-black/40 border border-gray-800 rounded-xl p-5 sm:p-6 space-y-3">
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      <Lightbulb className="w-5 h-5 text-purple-400" />
                      Proposed Approach
                    </h3>
                    <p className="whitespace-pre-line text-gray-300">
                      {caseStudy.proposedApproach}
                    </p>
                  </section>
                )}

                {caseStudy.outcome && (
                  <section className="bg-black/40 border border-gray-800 rounded-xl p-5 sm:p-6 space-y-3">
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-400" />
                      Outcome
                    </h3>
                    <p className="whitespace-pre-line text-gray-300">
                      {caseStudy.outcome}
                    </p>
                  </section>
                )}
              </>
            )}

            {/* Role & Areas */}
            <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-gray-800 text-sm">
              <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-4 flex items-start gap-3">
                <User className="w-5 h-5 text-purple-400 mt-0.5" />
                <div>
                  <div className="text-xs text-purple-300 font-semibold uppercase tracking-wider mb-1">
                    My Role
                  </div>
                  <div className="text-white font-medium">{caseStudy.role}</div>
                </div>
              </div>

              <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-4 flex items-start gap-3">
                <Layers className="w-5 h-5 text-purple-400 mt-0.5" />
                <div>
                  <div className="text-xs text-purple-300 font-semibold uppercase tracking-wider mb-1">
                    Areas
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {caseStudy.areas.map((area, aIdx) => (
                      <span
                        key={aIdx}
                        className="px-2 py-0.5 text-xs rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="p-4 sm:p-6 bg-black/60 border-t border-gray-800 flex justify-end">
            <button
              onClick={onClose}
              className="px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium text-sm rounded-full hover:shadow-lg transition-all duration-300"
            >
              Close Case Study
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
