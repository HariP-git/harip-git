import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  Award,
  Calendar,
  MapPin,
  BadgeCheck,
  ZoomIn,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { ImageModal } from './ImageModal';

export function Education() {
  const { education, certifications } = PORTFOLIO_DATA;
  const [previewImage, setPreviewImage] = useState<{
    src: string;
    alt: string;
    caption?: string;
  } | null>(null);

  return (
    <motion.section
      id="education"
      aria-labelledby="education-heading"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5 }}
      className="space-y-6 rounded-[26px] border border-[#E6E0F7] bg-white p-6 shadow-cardPurple sm:p-8 dark:border-[#342A58] dark:bg-[#1B1536]"
    >
      <div>
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#7653D6] dark:text-[#A68BEF]">
          <GraduationCap className="h-3.5 w-3.5" />
          <span>Learning Lab</span>
        </div>
        <h2
          id="education-heading"
          className="mt-1.5 text-2xl font-bold tracking-tight text-[#25213D] sm:text-[26px] dark:text-white"
        >
          Education &amp; Certifications
        </h2>
      </div>

      {/* Education Subsection */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#4C1D95] dark:text-[#C4B5FD]">
          Education
        </h3>
        <div className="mt-3 grid gap-4 md:grid-cols-2">
          {education.map((edu) => (
            <motion.div
              key={edu.id}
              whileHover={{ y: -3 }}
              className="flex flex-col justify-between rounded-2xl border border-[#E6E0F7] bg-[#F7F6FC]/75 p-5 transition-all hover:border-[#A68BEF] hover:bg-white hover:shadow-softPurple dark:border-[#342A58] dark:bg-[#231B42]/75 dark:hover:border-[#7653D6]"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#4C1D95] to-[#7653D6] text-white shadow-sm">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-[#4C1D95] shadow-sm ring-1 ring-[#E6E0F7] dark:bg-[#1B1536] dark:text-[#C4B5FD] dark:ring-[#3B3066]">
                    {edu.metricLabel}: {edu.metricValue}
                  </span>
                </div>

                <h4 className="mt-3.5 text-sm font-bold leading-snug text-[#25213D] dark:text-white">
                  {edu.qualification}
                </h4>
                <p className="mt-1 text-xs font-semibold text-[#7653D6] dark:text-[#A68BEF]">
                  {edu.institution}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-[#E6E0F7] pt-3 text-[11px] font-medium text-[#77738A] dark:border-[#342A58] dark:text-[#B5ADD3]">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3 w-3 text-[#7653D6]" />
                  {edu.duration}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3 w-3 text-[#7653D6]" />
                  {edu.location}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Certifications Subsection — Alternating Two-Column Layout */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#4C1D95] dark:text-[#C4B5FD]">
          Certifications
        </h3>
        <div className="mt-3 space-y-3.5">
          {certifications.map((cert, idx) => {
            const isVisualRight = idx % 2 === 1;
            return (
              <motion.div
                key={cert.id}
                whileHover={{ y: -2 }}
                className="group grid items-center gap-4 rounded-2xl border border-[#E6E0F7] bg-[#F7F6FC]/65 p-4 transition-all hover:border-[#A68BEF] hover:bg-white hover:shadow-softPurple md:grid-cols-12 dark:border-[#342A58] dark:bg-[#231B42]/75 dark:hover:border-[#7653D6]"
              >
                {/* Certificate Image / Emblem Frame */}
                <div
                  className={`md:col-span-4 ${
                    isVisualRight ? 'md:order-2' : 'md:order-1'
                  }`}
                >
                  {cert.image ? (
                    <button
                      type="button"
                      onClick={() =>
                        setPreviewImage({
                          src: cert.image!,
                          alt: cert.imageAlt || cert.title,
                          caption: `${cert.title} (${cert.date})`,
                        })
                      }
                      aria-label={`View ${cert.title} certificate`}
                      data-cursor="project"
                      data-cursor-label="VIEW"
                      className="relative block w-full overflow-hidden rounded-xl border border-[#E6E0F7] bg-white p-1.5 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7653D6] dark:border-[#3B3066] dark:bg-[#1B1536]"
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#F7F6FC] dark:bg-[#130F26]">
                        <img
                          src={cert.image}
                          alt={cert.imageAlt || cert.title}
                          loading="lazy"
                          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-[#25213D]/80 px-2 py-0.5 text-[10px] font-medium text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                        <ZoomIn className="h-3 w-3" />
                        <span>View</span>
                      </span>
                    </button>
                  ) : (
                    <div className="flex flex-col items-center justify-center rounded-xl border border-[#E6E0F7] bg-gradient-to-br from-[#F0EBFF] to-white px-4 py-4 text-center dark:border-[#3B3066] dark:from-[#2C2056] dark:to-[#1B1536]">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#4C1D95] text-white shadow-sm">
                        <BadgeCheck className="h-5 w-5" />
                      </div>
                      <span className="mt-2 text-[10px] font-bold uppercase tracking-wider text-[#7653D6] dark:text-[#C4B5FD]">
                        {cert.category}
                      </span>
                    </div>
                  )}
                </div>

                {/* Certificate Details */}
                <div
                  className={`md:col-span-8 ${
                    isVisualRight ? 'md:order-1' : 'md:order-2'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#7653D6] dark:text-[#A68BEF]">
                      <Award className="h-3.5 w-3.5" />
                      {cert.issuer}
                    </span>
                    <span className="rounded-full bg-[#F0EBFF] px-2.5 py-0.5 text-[11px] font-semibold text-[#4C1D95] dark:bg-[#31255C] dark:text-[#C4B5FD]">
                      {cert.date}
                    </span>
                  </div>
                  <h4 className="mt-1.5 text-sm font-bold text-[#25213D] dark:text-white">
                    {cert.title}
                  </h4>
                  <p className="mt-1 text-xs text-[#77738A] dark:text-[#C5BEE0]">
                    {cert.detail}
                  </p>
                  {cert.image && (
                    <button
                      type="button"
                      onClick={() =>
                        setPreviewImage({
                          src: cert.image!,
                          alt: cert.imageAlt || cert.title,
                          caption: `${cert.title} (${cert.date})`,
                        })
                      }
                      className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[#7653D6] underline decoration-[#A68BEF]/60 underline-offset-4 hover:text-[#4C1D95] dark:text-[#A68BEF] dark:hover:text-white"
                    >
                      <ZoomIn className="h-3 w-3" />
                      <span>Inspect Certificate</span>
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <ImageModal image={previewImage} onClose={() => setPreviewImage(null)} />
    </motion.section>
  );
}
