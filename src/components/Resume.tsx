import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, ExternalLink, Eye, EyeOff, CheckCircle2 } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

export function Resume() {
  const { brand } = PORTFOLIO_DATA;
  const [showInlinePreview, setShowInlinePreview] = useState(false);

  return (
    <motion.section
      id="resume"
      aria-labelledby="resume-heading"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5 }}
      className="rounded-[26px] border border-[#E6E0F7] bg-white p-6 shadow-cardPurple sm:p-8 dark:border-[#342A58] dark:bg-[#1B1536]"
    >
      <div className="grid items-center gap-6 lg:grid-cols-12">
        {/* Left: Resume Intro & Real Download/View Actions */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#7653D6] dark:text-[#A68BEF]">
            <FileText className="h-3.5 w-3.5" />
            <span>My Resume</span>
          </div>

          <h2
            id="resume-heading"
            className="mt-1.5 text-2xl font-bold tracking-tight text-[#25213D] sm:text-[26px] dark:text-white"
          >
            Curriculum Vitae
          </h2>

          <p className="mt-2.5 text-xs leading-relaxed text-[#77738A] sm:text-sm dark:text-[#C5BEE0]">
            Access my verified resume detailing production internships at Tridots
            Technologies &amp; Techvolt Software, full-stack &amp; AI projects,
            Smart India Hackathon 2025 victory, and B.Tech AI &amp; Data Science
            academics.
          </p>

          <ul className="mt-4 space-y-1.5 text-xs text-[#25213D] dark:text-[#E6E0F7]">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#7653D6] dark:text-[#A68BEF]" />
              <span>Ready-to-download curriculum vitae document</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#7653D6] dark:text-[#A68BEF]" />
              <span>Includes complete technical stack, projects &amp; certifications</span>
            </li>
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={brand.resumePath}
              download={brand.resumeDownloadName}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#4C1D95] to-[#7653D6] px-5 py-2.5 text-xs font-semibold text-white shadow-[0_8px_20px_rgba(118,83,214,0.34)] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_26px_rgba(118,83,214,0.48)]"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </a>

            <a
              href={brand.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#E6E0F7] bg-[#F7F6FC] px-5 py-2.5 text-xs font-semibold text-[#4C1D95] transition-colors hover:border-[#7653D6] hover:bg-[#F0EBFF] dark:border-[#342A58] dark:bg-[#231B42] dark:text-[#C4B5FD] dark:hover:bg-[#31255C]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>View Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setShowInlinePreview((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium text-[#7653D6] transition-colors hover:bg-[#F0EBFF] dark:text-[#A68BEF] dark:hover:bg-[#231B42]"
            >
              {showInlinePreview ? (
                <>
                  <EyeOff className="h-3.5 w-3.5" />
                  <span>Hide Preview</span>
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" />
                  <span>Preview Inline</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right: Clean Document Preview Card */}
        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-2xl border border-[#E6E0F7] bg-gradient-to-br from-[#F7F6FC] to-[#EFEAFD] p-5 shadow-sm dark:border-[#342A58] dark:from-[#231B42] dark:to-[#191334]">
            <div className="rounded-xl border border-[#E6E0F7] bg-white p-4 shadow-sm dark:border-[#3B3066] dark:bg-[#1B1536]">
              <div className="flex items-center gap-3 border-b border-[#E6E0F7] pb-3 dark:border-[#342A58]">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#4C1D95] to-[#7653D6] text-white">
                  <FileText className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-[#25213D] dark:text-white">
                    {brand.shortName} P
                  </p>
                  <p className="truncate text-[11px] font-medium text-[#77738A] dark:text-[#A69DC7]">
                    Verified Resume
                  </p>
                </div>
              </div>

              {/* Structured mini-sheet representation of real resume sections */}
              <div className="mt-3 space-y-2 text-[10px] text-[#77738A] dark:text-[#B5ADD3]">
                <div className="flex items-center justify-between font-semibold text-[#25213D] dark:text-white">
                  <span>{brand.fullName}</span>
                  <span className="text-[#7653D6] dark:text-[#A68BEF]">CGPA 8.96</span>
                </div>
                <div className="h-px bg-[#E6E0F7] dark:bg-[#342A58]" />
                <p className="leading-relaxed">
                  <strong className="text-[#4C1D95] dark:text-[#C4B5FD]">Experience:</strong>{' '}
                  Tridots Technologies • Techvolt Software
                </p>
                <p className="leading-relaxed">
                  <strong className="text-[#4C1D95] dark:text-[#C4B5FD]">Stack:</strong>{' '}
                  Python, FastAPI, Frappe, Docker, Ollama, Gemini API
                </p>
                <p className="leading-relaxed">
                  <strong className="text-[#4C1D95] dark:text-[#C4B5FD]">Awards:</strong>{' '}
                  Smart India Hackathon 2025 Winner (₹1,50,000)
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Optional Expandable Embedded PDF Viewer */}
      {showInlinePreview && (
        <div className="mt-6 overflow-hidden rounded-2xl border border-[#E6E0F7] bg-[#F7F6FC] dark:border-[#342A58] dark:bg-[#130F26]">
          <iframe
            src={brand.resumePath}
            title="Hari Prasath P Resume PDF Preview"
            className="h-[520px] w-full"
          />
        </div>
      )}
    </motion.section>
  );
}
