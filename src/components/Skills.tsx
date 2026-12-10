import { motion } from 'framer-motion';
import {
  Terminal,
  Globe,
  Brain,
  Database,
  Cloud,
  Wrench,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

const CATEGORY_ICONS: Record<string, typeof Terminal> = {
  programming: Terminal,
  'web-backend': Globe,
  'ai-data': Brain,
  database: Database,
  'cloud-devops': Cloud,
  tools: Wrench,
};

export function Skills() {
  const { skills } = PORTFOLIO_DATA;

  return (
    <motion.section
      id="skills"
      aria-labelledby="skills-heading"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55 }}
      className="rounded-[26px] border border-[#E6E0F7] bg-white p-6 shadow-cardPurple sm:p-8 dark:border-[#342A58] dark:bg-[#1B1536]"
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#7653D6] dark:text-[#A68BEF]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#7653D6]" />
            <span>{skills.badge}</span>
          </div>
          <h2
            id="skills-heading"
            className="mt-1.5 text-2xl font-bold tracking-tight text-[#25213D] sm:text-[26px] dark:text-white"
          >
            {skills.heading}
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-[#77738A] dark:text-[#B5ADD3]">
            {skills.subtitle}
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {skills.categories.map((category, idx) => {
          const Icon = CATEGORY_ICONS[category.id] || Terminal;
          return (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{ y: -3 }}
              className="group rounded-2xl border border-[#E6E0F7] bg-[#F7F6FC]/65 p-4 transition-all hover:border-[#A68BEF] hover:bg-white hover:shadow-softPurple dark:border-[#342A58] dark:bg-[#231B42]/75 dark:hover:border-[#7653D6] dark:hover:bg-[#261E48]"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#4C1D95] to-[#7653D6] text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
                  <Icon className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#25213D] dark:text-white">
                    {category.title}
                  </h3>
                  <p className="mt-0.5 text-[11.5px] leading-snug text-[#77738A] dark:text-[#B5ADD3]">
                    {category.description}
                  </p>
                </div>
              </div>

              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[#E6E0F7] bg-white px-2.5 py-1 text-[11px] font-medium text-[#4C1D95] transition-colors hover:border-[#7653D6] hover:bg-[#F0EBFF] dark:border-[#3B3066] dark:bg-[#1B1536] dark:text-[#D8CEFF] dark:hover:bg-[#31255C]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.section>
  );
}
