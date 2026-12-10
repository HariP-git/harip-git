import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface HeroProps {
  onExploreProjects: () => void;
}

export function Hero({ onExploreProjects }: HeroProps) {
  const { hero } = PORTFOLIO_DATA;

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden rounded-[26px] border border-[#E6E0F7] bg-gradient-to-br from-[#EFEAFD] via-[#F7F6FC] to-[#E6E0F7]/75 p-6 shadow-cardPurple sm:p-8 lg:p-9 dark:border-[#342A58] dark:from-[#231946] dark:via-[#1D153A] dark:to-[#2C1F59]"
    >
      {/* Floating geometric purple accents */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [-6, 8, -6], rotate: [0, 8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute right-[44%] top-6 h-8 w-8 rounded-xl border border-[#A68BEF]/40 bg-white/40 backdrop-blur-sm dark:bg-white/5"
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [6, -8, 6], rotate: [0, -10, 0] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-6 left-[42%] h-6 w-6 rounded-lg bg-[#A68BEF]/25"
      />

      <div className="relative z-10 grid items-center gap-6 md:grid-cols-12">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="md:col-span-7"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A68BEF]/40 bg-white/80 px-3 py-1 text-[11px] font-semibold text-[#4C1D95] shadow-sm dark:border-[#4C1D95] dark:bg-[#2B2054] dark:text-[#C4B5FD]">
            <Sparkles className="h-3 w-3 text-[#7653D6] dark:text-[#A68BEF]" />
            <span>{hero.badge}</span>
          </span>

          <h2
            id="hero-heading"
            className="mt-4 text-3xl font-extrabold leading-[1.15] tracking-tight text-[#25213D] sm:text-4xl dark:text-white"
          >
            {hero.heading}
          </h2>

          <p className="mt-3 max-w-md text-sm leading-relaxed text-[#77738A] sm:text-[15px] dark:text-[#C5BEE0]">
            {hero.subtitle}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03, x: 2 }}
              whileTap={{ scale: 0.98 }}
              onClick={onExploreProjects}
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#4C1D95] to-[#7653D6] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_22px_rgba(118,83,214,0.34)] transition-shadow hover:shadow-[0_14px_28px_rgba(118,83,214,0.48)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7653D6]"
            >
              <span>{hero.ctaLabel}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </motion.button>
          </div>
        </motion.div>

        {/* Right Laptop Coding Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.12, ease: 'easeOut' }}
          className="md:col-span-5"
        >
          <div className="relative overflow-hidden rounded-2xl border border-white/70 bg-white/50 shadow-[0_14px_32px_rgba(76,29,149,0.12)] dark:border-[#3A2F63] dark:bg-[#191334]/60">
            <img
              src={hero.illustration}
              alt="Stylized purple laptop with glowing code brackets"
              className="h-52 w-full object-cover sm:h-56 md:h-60"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
