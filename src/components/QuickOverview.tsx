import {
  BarChart3,
  Trophy,
  GraduationCap,
  Send,
  ArrowRight,
  Info,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface QuickOverviewProps {
  onGetInTouch: () => void;
  onJumpToSection: (id: string) => void;
}

export function QuickOverview({
  onGetInTouch,
  onJumpToSection,
}: QuickOverviewProps) {
  const { quickOverview } = PORTFOLIO_DATA;

  return (
    <aside aria-label="Quick Overview Sidebar" className="space-y-4">
      {/* CARD 1 — QUICK OVERVIEW */}
      <div className="rounded-[24px] border border-[#E6E0F7] bg-white p-5 shadow-cardPurple dark:border-[#342A58] dark:bg-[#1B1536]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F0EBFF] text-[#4C1D95] dark:bg-[#31255C] dark:text-[#C4B5FD]">
              <BarChart3 className="h-4 w-4" />
            </span>
            <h2 className="text-sm font-bold text-[#25213D] dark:text-white">
              Quick Overview
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onJumpToSection('skills')}
            title="View full skills"
            aria-label="Jump to Skills section"
            className="text-[#77738A] transition-colors hover:text-[#4C1D95] dark:text-[#A69DC7]"
          >
            <Info className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-3.5 text-xs font-semibold text-[#25213D] dark:text-[#E6E0F7]">
          Technical Expertise
        </p>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {quickOverview.expertise.map((item) => (
            <span
              key={item}
              className="rounded-full border border-[#E6E0F7] bg-[#F7F6FC] px-3 py-1 text-[11px] font-medium text-[#4C1D95] transition-colors hover:border-[#7653D6] hover:bg-[#F0EBFF] dark:border-[#342A58] dark:bg-[#231B42] dark:text-[#C4B5FD]"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* CARD 2 — LATEST ACHIEVEMENT */}
      <div className="rounded-[24px] border border-[#E6E0F7] bg-white p-5 shadow-cardPurple dark:border-[#342A58] dark:bg-[#1B1536]">
        <div className="flex items-center gap-2">
          <Trophy className="h-4 w-4 text-[#D97706]" />
          <h2 className="text-xs font-bold text-[#25213D] dark:text-white">
            Latest Achievement
          </h2>
        </div>

        <button
          type="button"
          onClick={() => onJumpToSection('awards')}
          className="mt-3 flex w-full items-center gap-3 rounded-2xl border border-[#E6E0F7] bg-gradient-to-r from-[#F0EBFF] to-[#F7F6FC] p-3 text-left transition-all hover:border-[#A68BEF] dark:border-[#342A58] dark:from-[#2C2056] dark:to-[#231B42]"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#D97706] shadow-sm dark:bg-[#1B1536]">
            <Trophy className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold leading-snug text-[#25213D] dark:text-white">
              {quickOverview.latestAchievement.title}
            </p>
            <p className="mt-0.5 text-[11px] text-[#77738A] dark:text-[#B5ADD3]">
              {quickOverview.latestAchievement.track}
            </p>
            <p className="mt-0.5 text-[11px] font-bold text-[#4C1D95] dark:text-[#A68BEF]">
              {quickOverview.latestAchievement.prize}
            </p>
          </div>
        </button>
      </div>

      {/* CARD 3 — EDUCATION */}
      <div className="rounded-[24px] border border-[#E6E0F7] bg-white p-5 shadow-cardPurple dark:border-[#342A58] dark:bg-[#1B1536]">
        <div className="flex items-center gap-2">
          <GraduationCap className="h-4 w-4 text-[#4C1D95] dark:text-[#A68BEF]" />
          <h2 className="text-xs font-bold text-[#25213D] dark:text-white">
            Education
          </h2>
        </div>

        <div className="mt-3 overflow-hidden rounded-xl border border-[#E6E0F7] dark:border-[#342A58]">
          <img
            src={quickOverview.education.bannerImage}
            alt="Engineering college campus visual"
            className="h-24 w-full object-cover"
          />
        </div>

        <div className="mt-3">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-xs font-bold leading-snug text-[#25213D] dark:text-white">
              {quickOverview.education.degree}
            </h3>
            <span className="shrink-0 rounded-full bg-[#F0EBFF] px-2 py-0.5 text-[10px] font-semibold text-[#4C1D95] dark:bg-[#31255C] dark:text-[#C4B5FD]">
              {quickOverview.education.duration}
            </span>
          </div>
          <p className="mt-1 text-[11px] text-[#77738A] dark:text-[#B5ADD3]">
            {quickOverview.education.institution}
          </p>
          <p className="mt-1.5 text-[11px] font-bold text-[#7653D6] dark:text-[#A68BEF]">
            {quickOverview.education.cgpa}
          </p>
        </div>
      </div>

      {/* CARD 4 — LET'S CONNECT */}
      <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#4C1D95] via-[#6030B8] to-[#7653D6] p-5 text-white shadow-softPurple">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/10"
        />
        <div className="relative z-10 flex items-center justify-between gap-3">
          <div>
            <Send className="h-4 w-4 text-[#E6E0F7]" />
            <h2 className="mt-2 text-base font-bold text-white">
              {quickOverview.connectCard.title}
            </h2>
            <p className="mt-0.5 text-[11px] text-[#E6E0F7]/90">
              {quickOverview.connectCard.subtitle}
            </p>
            <button
              type="button"
              onClick={onGetInTouch}
              className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1.5 text-[11px] font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/25"
            >
              <span>{quickOverview.connectCard.buttonLabel}</span>
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>

          <button
            type="button"
            onClick={onGetInTouch}
            aria-label="Get in Touch"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#4C1D95] shadow-md transition-transform hover:scale-105"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
