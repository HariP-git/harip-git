import { ArrowUp, Github, Linkedin, Mail, Code2 } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface FooterProps {
  onBackToTop: () => void;
}

export function Footer({ onBackToTop }: FooterProps) {
  const { brand, socials } = PORTFOLIO_DATA;

  return (
    <footer className="mt-10 border-t border-[#E6E0F7] bg-white/80 py-6 dark:border-[#302652] dark:bg-[#191430]/80">
      <div className="mx-auto flex max-w-[1480px] flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="text-xs font-semibold text-[#25213D] dark:text-white">
            {brand.fullName} <span className="text-[#7653D6]">•</span>{' '}
            <span className="font-normal text-[#77738A] dark:text-[#A69DC7]">
              {brand.designation}
            </span>
          </p>
          <p className="mt-0.5 text-[11px] text-[#77738A] dark:text-[#A69DC7]">
            Built with React, TypeScript, Tailwind CSS &amp; Framer Motion.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6E0F7] bg-[#F7F6FC] text-[#4C1D95] transition-colors hover:bg-[#F0EBFF] dark:border-[#342A58] dark:bg-[#231B42] dark:text-[#C4B5FD]"
          >
            <Github className="h-3.5 w-3.5" />
          </a>
          <a
            href={socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6E0F7] bg-[#F7F6FC] text-[#4C1D95] transition-colors hover:bg-[#F0EBFF] dark:border-[#342A58] dark:bg-[#231B42] dark:text-[#C4B5FD]"
          >
            <Linkedin className="h-3.5 w-3.5" />
          </a>
          <a
            href={socials.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LeetCode"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6E0F7] bg-[#F7F6FC] text-[#4C1D95] transition-colors hover:bg-[#F0EBFF] dark:border-[#342A58] dark:bg-[#231B42] dark:text-[#C4B5FD]"
          >
            <Code2 className="h-3.5 w-3.5" />
          </a>
          <a
            href={socials.email}
            aria-label="Email"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6E0F7] bg-[#F7F6FC] text-[#4C1D95] transition-colors hover:bg-[#F0EBFF] dark:border-[#342A58] dark:bg-[#231B42] dark:text-[#C4B5FD]"
          >
            <Mail className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={onBackToTop}
            aria-label="Back to top"
            className="ml-1 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#4C1D95] to-[#7653D6] px-3.5 py-1.5 text-[11px] font-semibold text-white shadow-sm transition-transform hover:-translate-y-0.5"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
