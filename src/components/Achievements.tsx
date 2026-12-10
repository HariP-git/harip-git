import { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Award, Medal, Calendar, Building2, Sparkles, ZoomIn } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { ImageModal } from './ImageModal';

const AWARD_ICONS = [Trophy, Medal, Award];

export function Achievements() {
  const { achievements } = PORTFOLIO_DATA;
  const [previewImage, setPreviewImage] = useState<{
    src: string;
    alt: string;
    caption?: string;
  } | null>(null);

  return (
    <section id="awards" aria-labelledby="awards-heading" className="space-y-5">
      <div className="px-1">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#7653D6] dark:text-[#A68BEF]">
          <Trophy className="h-3.5 w-3.5" />
          <span>Proof of Work</span>
        </div>
        <h2
          id="awards-heading"
          className="mt-1 text-2xl font-bold tracking-tight text-[#25213D] sm:text-[26px] dark:text-white"
        >
          Awards &amp; Recognition
        </h2>
      </div>

      {/* Alternating Two-Column Achievement Cards */}
      <div className="space-y-4">
        {achievements.map((item, idx) => {
          const Icon = AWARD_ICONS[idx % AWARD_ICONS.length];
          const isVisualRight = idx % 2 === 1;

          return (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              whileHover={{ y: -3 }}
              className="group overflow-hidden rounded-[26px] border border-[#E6E0F7] bg-white p-5 shadow-cardPurple transition-shadow hover:shadow-cardHover sm:p-6 dark:border-[#342A58] dark:bg-[#1B1536]"
            >
              <div className="grid items-center gap-5 md:grid-cols-12">
                {/* Award / Certificate Image */}
                <div
                  className={`md:col-span-5 ${
                    isVisualRight ? 'md:order-2' : 'md:order-1'
                  }`}
                >
                  {item.image ? (
                    <button
                      type="button"
                      onClick={() =>
                        setPreviewImage({
                          src: item.image!,
                          alt: item.imageAlt || item.title,
                          caption: `${item.title} — ${item.subtitle}`,
                        })
                      }
                      aria-label={`View ${item.title} image`}
                      data-cursor="project"
                      data-cursor-label="VIEW"
                      className="relative block w-full overflow-hidden rounded-2xl border border-[#E6E0F7] bg-[#F7F6FC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7653D6] dark:border-[#342A58] dark:bg-[#231B42]"
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.imageAlt || item.title}
                          loading="lazy"
                          className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
                            item.id === 'sih-2025' ? 'object-cover' : 'object-contain p-1.5'
                          }`}
                        />
                      </div>
                      <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-[#25213D]/85 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-sm">
                        <Sparkles className="h-2.5 w-2.5 text-[#A68BEF]" />
                        {item.badgeLabel}
                      </span>
                      <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-[#25213D]/80 px-2.5 py-1 text-[10px] font-medium text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                        <ZoomIn className="h-3 w-3" />
                        <span>View</span>
                      </span>
                    </button>
                  ) : (
                    <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#E6E0F7] bg-gradient-to-br from-[#F0EBFF] via-[#F7F6FC] to-[#E6E0F7]/75 p-6 text-center dark:border-[#342A58] dark:from-[#2B1F54] dark:via-[#231B42] dark:to-[#1B1536]">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#4C1D95] to-[#7653D6] text-white shadow-[0_10px_24px_rgba(118,83,214,0.35)]">
                        <Icon className="h-8 w-8" />
                      </div>
                      <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold text-[#4C1D95] shadow-sm dark:bg-[#1B1536] dark:text-[#C4B5FD]">
                        <Sparkles className="h-3 w-3 text-[#7653D6]" />
                        {item.badgeLabel}
                      </span>
                    </div>
                  )}
                </div>

                {/* Award Details */}
                <div
                  className={`md:col-span-7 ${
                    isVisualRight ? 'md:order-1' : 'md:order-2'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    {item.date && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F0EBFF] px-3 py-1 text-[11px] font-semibold text-[#4C1D95] dark:bg-[#31255C] dark:text-[#C4B5FD]">
                        <Calendar className="h-3 w-3" />
                        <span>{item.date}</span>
                      </span>
                    )}
                    {item.prize && (
                      <span className="rounded-full bg-gradient-to-r from-[#4C1D95] to-[#7653D6] px-3 py-1 text-[11px] font-semibold text-white">
                        Prize: {item.prize}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-lg font-bold tracking-tight text-[#25213D] sm:text-xl dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-sm font-semibold text-[#7653D6] dark:text-[#A68BEF]">
                    {item.subtitle}
                  </p>

                  {item.organization && (
                    <div className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#77738A] dark:text-[#B5ADD3]">
                      <Building2 className="h-3.5 w-3.5 text-[#7653D6] dark:text-[#A68BEF]" />
                      <span>{item.organization}</span>
                    </div>
                  )}

                  <p className="mt-2.5 text-xs leading-relaxed text-[#77738A] sm:text-[13px] dark:text-[#C5BEE0]">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      <ImageModal image={previewImage} onClose={() => setPreviewImage(null)} />
    </section>
  );
}
