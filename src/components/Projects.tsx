import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  LayoutGrid,
  CheckCircle2,
  Github,
  ExternalLink,
  Lock,
  ZoomIn,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { ImageModal } from './ImageModal';

export function Projects() {
  const { projects } = PORTFOLIO_DATA;
  const [previewImage, setPreviewImage] = useState<{
    src: string;
    alt: string;
    caption?: string;
  } | null>(null);

  return (
    <section id="projects" aria-labelledby="projects-heading" className="space-y-5">
      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-1">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#7653D6] dark:text-[#A68BEF]">
            <LayoutGrid className="h-3.5 w-3.5" />
            <span>Things I&apos;ve Built</span>
          </div>
          <h2
            id="projects-heading"
            className="mt-1 text-2xl font-bold tracking-tight text-[#25213D] sm:text-[26px] dark:text-white"
          >
            Featured Projects
          </h2>
        </div>

        <span className="rounded-full border border-[#E6E0F7] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#4C1D95] shadow-sm dark:border-[#342A58] dark:bg-[#1B1536] dark:text-[#C4B5FD]">
          {projects.length} Engineering Builds
        </span>
      </div>

      {/* Alternating Two-Column Horizontal Showcase Cards */}
      <div className="space-y-5">
        {projects.map((project, index) => {
          const isImageRight = index % 2 === 1;

          return (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.14 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ y: -3 }}
              className="group overflow-hidden rounded-[26px] border border-[#E6E0F7] bg-white p-5 shadow-cardPurple transition-shadow hover:shadow-cardHover sm:p-6 dark:border-[#342A58] dark:bg-[#1B1536]"
            >
              <div className="grid items-center gap-6 lg:grid-cols-12">
                {/* Project Visual */}
                <button
                  type="button"
                  onClick={() =>
                    setPreviewImage({
                      src: project.image,
                      alt: project.imageAlt,
                      caption: project.title,
                    })
                  }
                  aria-label={`Inspect ${project.title} screenshot`}
                  data-cursor="project"
                  data-cursor-label="VIEW"
                  className={`relative block w-full overflow-hidden rounded-2xl border border-[#E6E0F7] bg-[#161224] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7653D6] lg:col-span-5 dark:border-[#342A58] ${
                    isImageRight ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="aspect-[16/11] w-full overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <span className="absolute left-3 top-3 rounded-full bg-[#25213D]/85 px-2.5 py-1 text-[10px] font-bold tracking-wider text-white backdrop-blur-sm">
                    #{project.number}
                  </span>
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-[#25213D]/80 px-2.5 py-1 text-[10px] font-medium text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                    <ZoomIn className="h-3 w-3" />
                    <span>Expand</span>
                  </span>
                </button>

                {/* Project Info */}
                <div
                  className={`lg:col-span-7 ${
                    isImageRight ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#F0EBFF] px-3 py-1 text-[11px] font-semibold text-[#4C1D95] dark:bg-[#31255C] dark:text-[#C4B5FD]">
                      {project.category}
                    </span>
                    {project.role && (
                      <span className="rounded-full border border-[#E6E0F7] px-3 py-1 text-[11px] font-medium text-[#77738A] dark:border-[#342A58] dark:text-[#B5ADD3]">
                        {project.role}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-lg font-bold tracking-tight text-[#25213D] sm:text-xl dark:text-white">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-[#77738A] sm:text-[13px] dark:text-[#C5BEE0]">
                    {project.description}
                  </p>

                  {/* Key Features */}
                  <ul className="mt-3.5 grid gap-1.5 sm:grid-cols-2">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-1.5 text-[11.5px] text-[#25213D] dark:text-[#E6E0F7]"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7653D6] dark:text-[#A68BEF]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Technology Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[#E6E0F7] bg-[#F7F6FC] px-2.5 py-1 text-[11px] font-medium text-[#4C1D95] transition-colors hover:border-[#7653D6] hover:bg-[#F0EBFF] dark:border-[#342A58] dark:bg-[#231B42] dark:text-[#C4B5FD]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links (Rendered only when valid URLs exist; otherwise non-broken availability note) */}
                  <div className="mt-4 flex flex-wrap items-center gap-3 pt-1">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title} GitHub repository`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#A68BEF]/70 bg-[#F0EBFF] px-4 py-1.5 text-xs font-semibold text-[#4C1D95] transition-all hover:-translate-y-0.5 hover:border-[#7653D6] hover:bg-[#E6E0F7] dark:border-[#4C1D95] dark:bg-[#2E2257] dark:text-[#D8CEFF] dark:hover:bg-[#3A2B6E]"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>Repo</span>
                        <ExternalLink className="h-3 w-3 opacity-75" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6E0F7] bg-[#F7F6FC] px-3 py-1.5 text-[11px] font-medium text-[#77738A] dark:border-[#342A58] dark:bg-[#231B42] dark:text-[#B5ADD3]">
                        <Lock className="h-3 w-3 text-[#7653D6] dark:text-[#A68BEF]" />
                        <span>Private / Demo on Request</span>
                      </span>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#4C1D95] to-[#7653D6] px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition-all hover:brightness-110"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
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
