import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Mail,
  Github,
  Linkedin,
  Code2,
  Building2,
  Phone,
  RotateCw,
  Download,
  ArrowLeft,
  Layers,
  Server,
  BrainCircuit,
  CloudCog,
  Award,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

const HIGHLIGHT_ICONS: Record<string, typeof Layers> = {
  frontend: Layers,
  backend: Server,
  'ai-data': BrainCircuit,
  'devops-cloud': CloudCog,
  achievements: Award,
};

export function ProfileFlipCard() {
  const [isFlipped, setIsFlipped] = useState(false);
  const { brand, socials, flipCardBack } = PORTFOLIO_DATA;

  const toggleFlip = () => setIsFlipped((prev) => !prev);

  const handleCardKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleFlip();
    }
  };

  return (
    <div className="w-full">
      <div className="perspective-1200">
        <motion.div
          role="region"
          aria-label="Interactive 3D Developer Profile Card"
          tabIndex={0}
          onKeyDown={handleCardKeyDown}
          onClick={toggleFlip}
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -4 }}
          className="preserve-3d relative grid cursor-pointer rounded-[26px] transition-shadow duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7653D6]"
        >
          {/* ================= FRONT FACE ================= */}
          <div
            aria-hidden={isFlipped}
            className={`backface-hidden col-start-1 row-start-1 flex flex-col justify-between overflow-hidden rounded-[26px] border border-[#E6E0F7] bg-white shadow-softPurple ring-1 ring-[#A68BEF]/25 dark:border-[#342A58] dark:bg-[#1B1536] ${
              isFlipped ? 'pointer-events-none' : 'pointer-events-auto'
            }`}
          >
            {/* Top gradient wave header */}
            <div className="relative bg-gradient-to-br from-[#A68BEF]/40 via-[#E6E0F7]/75 to-white px-5 pb-12 pt-4 dark:from-[#4C1D95]/60 dark:via-[#2D1B5E]/60 dark:to-[#1B1536]">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#4C1D95]/10 px-2.5 py-1 text-[10px] font-semibold text-[#4C1D95] dark:bg-white/10 dark:text-[#E6E0F7]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                  Available
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#25213D]/85 px-2.5 py-1 text-[10px] font-medium text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#A68BEF]" />
                  Front
                </span>
              </div>

              {/* Subtle decorative wave */}
              <svg
                aria-hidden="true"
                viewBox="0 0 320 44"
                className="pointer-events-none absolute bottom-0 left-0 w-full text-white dark:text-[#1B1536]"
                preserveAspectRatio="none"
              >
                <path
                  fill="currentColor"
                  d="M0,22 C85,46 210,0 320,26 L320,44 L0,44 Z"
                />
              </svg>
            </div>

            {/* Profile Photo overlapping header */}
            <div className="-mt-14 flex flex-col items-center px-5 text-center">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
                className="relative h-28 w-28 overflow-hidden rounded-full border-4 border-white bg-[#F0EBFF] shadow-[0_8px_24px_rgba(118,83,214,0.22)] ring-2 ring-[#A68BEF]/45 dark:border-[#1B1536]"
              >
                <img
                  src={brand.profileImage}
                  alt={`${brand.fullName} profile photo`}
                  className="h-full w-full object-cover object-[56%_18%]"
                />
              </motion.div>

              <h1 className="mt-3.5 text-[19px] font-extrabold tracking-tight text-[#25213D] dark:text-white">
                {brand.fullName}
              </h1>
              <p className="mt-0.5 text-xs font-semibold text-[#7653D6] dark:text-[#A68BEF]">
                {brand.designation}
              </p>

              <div className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-medium text-[#77738A] dark:text-[#B5ADD3]">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#7653D6] dark:text-[#A68BEF]" />
                <span>{brand.location}</span>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-[#77738A] dark:text-[#C5BEE0]">
                {brand.shortIntro}
              </p>

              {/* Current organization & quick contact pill */}
              <div className="mt-3.5 w-full space-y-1.5 rounded-2xl border border-[#E6E0F7] bg-[#F7F6FC] px-3 py-2.5 text-left dark:border-[#342A58] dark:bg-[#231B42]">
                <div className="flex items-center gap-2 text-[11px] font-medium text-[#25213D] dark:text-[#E6E0F7]">
                  <Building2 className="h-3.5 w-3.5 shrink-0 text-[#7653D6] dark:text-[#A68BEF]" />
                  <span className="truncate">{brand.currentOrganization}</span>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-[#77738A] dark:text-[#B5ADD3]">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#7653D6] dark:text-[#A68BEF]" />
                  <a
                    href={`tel:${brand.phone.replace(/\s+/g, '')}`}
                    onClick={(e) => e.stopPropagation()}
                    className="hover:text-[#4C1D95] dark:hover:text-white"
                  >
                    {brand.phone}
                  </a>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-[#77738A] dark:text-[#B5ADD3]">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[#7653D6] dark:text-[#A68BEF]" />
                  <a
                    href={socials.email}
                    onClick={(e) => e.stopPropagation()}
                    className="truncate hover:text-[#4C1D95] dark:hover:text-white"
                  >
                    {brand.email}
                  </a>
                </div>
              </div>

              {/* Independent Social Links */}
              <div
                className="mt-4 flex items-center justify-center gap-2.5"
                onClick={(e) => e.stopPropagation()}
              >
                <a
                  href={socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  title="GitHub"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E6E0F7] bg-[#F7F6FC] text-[#4C1D95] transition-all hover:-translate-y-0.5 hover:border-[#7653D6] hover:bg-[#F0EBFF] dark:border-[#342A58] dark:bg-[#231B42] dark:text-[#C4B5FD] dark:hover:bg-[#31255C]"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E6E0F7] bg-[#F7F6FC] text-[#4C1D95] transition-all hover:-translate-y-0.5 hover:border-[#7653D6] hover:bg-[#F0EBFF] dark:border-[#342A58] dark:bg-[#231B42] dark:text-[#C4B5FD] dark:hover:bg-[#31255C]"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={socials.email}
                  aria-label="Send Email"
                  title={brand.email}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E6E0F7] bg-[#F7F6FC] text-[#4C1D95] transition-all hover:-translate-y-0.5 hover:border-[#7653D6] hover:bg-[#F0EBFF] dark:border-[#342A58] dark:bg-[#231B42] dark:text-[#C4B5FD] dark:hover:bg-[#31255C]"
                >
                  <Mail className="h-4 w-4" />
                </a>
                <a
                  href={socials.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LeetCode Profile"
                  title="LeetCode"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E6E0F7] bg-[#F7F6FC] text-[#4C1D95] transition-all hover:-translate-y-0.5 hover:border-[#7653D6] hover:bg-[#F0EBFF] dark:border-[#342A58] dark:bg-[#231B42] dark:text-[#C4B5FD] dark:hover:bg-[#31255C]"
                >
                  <Code2 className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Bottom Flip CTA & Indicator */}
            <div className="mt-5 px-5 pb-5">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFlip();
                }}
                aria-label="Flip card to explore my highlights"
                className="group flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#4C1D95] to-[#7653D6] px-4 py-2.5 text-xs font-semibold text-white shadow-[0_8px_18px_rgba(118,83,214,0.35)] transition-all hover:shadow-[0_10px_24px_rgba(118,83,214,0.48)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A68BEF]"
              >
                <RotateCw className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-90" />
                <span>Flip to explore my highlights</span>
              </button>
            </div>
          </div>

          {/* ================= BACK FACE ================= */}
          <div
            aria-hidden={!isFlipped}
            className={`backface-hidden rotate-y-180 col-start-1 row-start-1 flex flex-col justify-between overflow-hidden rounded-[26px] border border-[#7653D6]/50 bg-gradient-to-b from-[#170936] via-[#271158] to-[#3B177C] p-5 text-white shadow-[0_16px_38px_rgba(76,29,149,0.42)] ring-1 ring-[#A68BEF]/35 ${
              isFlipped ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
          >
            <div>
              {/* Top Back Header */}
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold tracking-wide text-white">
                  {flipCardBack.heading}
                </h2>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-medium text-[#E6E0F7] backdrop-blur-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#A68BEF]" />
                  Back
                </span>
              </div>

              {/* Distinct Highlight Categories */}
              <div className="mt-3.5 space-y-2.5">
                {flipCardBack.categories.map((cat) => {
                  const Icon = HIGHLIGHT_ICONS[cat.id] || Layers;
                  return (
                    <div
                      key={cat.id}
                      className="flex items-start gap-2.5 rounded-2xl border border-white/10 bg-white/[0.06] p-2.5 backdrop-blur-sm transition-colors hover:border-[#A68BEF]/45 hover:bg-white/[0.1]"
                    >
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#7653D6] to-[#4C1D95] text-white shadow-[0_0_12px_rgba(166,139,239,0.35)]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-[10px] font-bold tracking-wider text-[#C4B5FD]">
                          {cat.title}
                        </h3>
                        <p className="mt-0.5 text-[11px] leading-snug text-white/90">
                          {cat.items.join(cat.id === 'achievements' ? ' ' : ', ')}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Action Buttons */}
            <div
              className="mt-4 space-y-2"
              onClick={(e) => e.stopPropagation()}
            >
              <a
                href={brand.resumePath}
                download={brand.resumeDownloadName}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#A68BEF] to-[#7653D6] px-4 py-2.5 text-xs font-bold tracking-wide text-white shadow-[0_8px_20px_rgba(166,139,239,0.35)] transition-all hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Download className="h-4 w-4" />
                <span>DOWNLOAD RESUME</span>
              </a>

              <button
                type="button"
                onClick={toggleFlip}
                aria-label="Flip back to profile front"
                className="flex w-full items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-[11px] font-semibold text-[#E6E0F7] transition-colors hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A68BEF]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>BACK TO PROFILE</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
