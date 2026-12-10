import { motion } from 'framer-motion';
import { Code2, Compass, Cpu, Lightbulb } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

const DETAIL_ICONS = [Code2, Lightbulb, Cpu, Compass];

export function About() {
  const { about } = PORTFOLIO_DATA;

  return (
    <motion.section
      id="about"
      aria-labelledby="about-heading"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55 }}
      className="overflow-hidden rounded-[26px] border border-[#E6E0F7] bg-white p-6 shadow-cardPurple sm:p-8 dark:border-[#342A58] dark:bg-[#1B1536]"
    >
      {/* Top Header & Intro */}
      <div>
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#7653D6] dark:text-[#A68BEF]">
          <span className="h-2.5 w-2.5 rounded-full bg-[#7653D6]" />
          <span>{about.badge}</span>
        </div>

        <h2
          id="about-heading"
          className="mt-2 text-2xl font-bold tracking-tight text-[#25213D] sm:text-[28px] dark:text-white"
        >
          {about.heading}
        </h2>

        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-[#77738A] dark:text-[#C5BEE0]">
          {about.introduction}
        </p>
      </div>

      {/* Two-Column Split: 2x2 Cards on Left, Full-Height Architecture Image on Right */}
      <div className="mt-5 grid items-stretch gap-5 lg:grid-cols-12">
        <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
          {about.details.map((item, index) => {
            const Icon = DETAIL_ICONS[index % DETAIL_ICONS.length];
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E6E0F7] bg-[#F7F6FC]/70 p-3.5 transition-all hover:border-[#A68BEF] hover:bg-[#F0EBFF]/70 dark:border-[#342A58] dark:bg-[#231B42]/80 dark:hover:border-[#7653D6]"
              >
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#E6E0F7] text-[#4C1D95] dark:bg-[#31255C] dark:text-[#C4B5FD]">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <h3 className="text-xs font-semibold text-[#25213D] dark:text-white">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-2 text-[11.5px] leading-relaxed text-[#77738A] dark:text-[#B5ADD3]">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>

        {/* Right Full-Height 3D Architecture Visual */}
        <div className="lg:col-span-5">
          <div className="h-full min-h-[260px] overflow-hidden rounded-2xl border border-[#E6E0F7] bg-[#F5F3FB] shadow-softPurple dark:border-[#342A58] dark:bg-[#231B42]">
            <img
              src={about.illustration}
              alt="Isometric software engineering architecture connecting backend code, AI neural core, database, API gateway, and cloud containers"
              className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
            />
          </div>
        </div>
      </div>
    </motion.section>
  );
}
