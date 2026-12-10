import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, Calendar, Building2, CheckCircle2 } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const { experience } = PORTFOLIO_DATA;

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0, transformOrigin: 'top center' },
          {
            scaleY: 1,
            duration: 0.9,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 78%',
              once: true,
            },
          }
        );
      }

      gsap.from('.exp-timeline-item', {
        opacity: 0,
        x: -20,
        duration: 0.6,
        stagger: 0.18,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      aria-labelledby="experience-heading"
      className="rounded-[26px] border border-[#E6E0F7] bg-white p-6 shadow-cardPurple sm:p-8 dark:border-[#342A58] dark:bg-[#1B1536]"
    >
      <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#7653D6] dark:text-[#A68BEF]">
        <Briefcase className="h-3.5 w-3.5" />
        <span>My Journey</span>
      </div>
      <h2
        id="experience-heading"
        className="mt-1.5 text-2xl font-bold tracking-tight text-[#25213D] sm:text-[26px] dark:text-white"
      >
        Professional Experience
      </h2>

      {/* Vertical Timeline */}
      <div className="relative mt-7 pl-7 sm:pl-9">
        {/* Static track */}
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-3 top-2 w-[2px] rounded-full bg-[#E6E0F7] dark:bg-[#342A58]"
        />
        {/* Animated GSAP gradient rail */}
        <div
          ref={lineRef}
          aria-hidden="true"
          className="absolute bottom-2 left-3 top-2 w-[2px] rounded-full bg-gradient-to-b from-[#4C1D95] via-[#7653D6] to-[#A68BEF]"
        />

        <div className="space-y-6">
          {experience.map((item) => (
            <div key={item.id} className="exp-timeline-item relative">
              {/* Timeline Dot */}
              <span
                aria-hidden="true"
                className="absolute -left-[25px] top-5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-[#4C1D95] to-[#7653D6] shadow-[0_0_0_4px_rgba(230,224,247,0.9)] sm:-left-[33px] dark:border-[#1B1536] dark:shadow-[0_0_0_4px_rgba(52,42,88,0.8)]"
              />

              <div className="rounded-2xl border border-[#E6E0F7] bg-[#F7F6FC]/70 p-5 transition-all hover:border-[#A68BEF] hover:bg-white hover:shadow-softPurple dark:border-[#342A58] dark:bg-[#231B42]/75 dark:hover:border-[#7653D6] dark:hover:bg-[#271F4A]">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    {/* Organization Logo Placeholder */}
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E6E0F7] bg-white text-[#4C1D95] shadow-sm dark:border-[#3B3066] dark:bg-[#1B1536] dark:text-[#C4B5FD]">
                      <Building2 className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#25213D] dark:text-white">
                        {item.role}
                      </h3>
                      <p className="text-xs font-semibold text-[#7653D6] dark:text-[#A68BEF]">
                        {item.organization}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#F0EBFF] px-3 py-1 text-[11px] font-semibold text-[#4C1D95] dark:bg-[#31255C] dark:text-[#C4B5FD]">
                      {item.badge}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6E0F7] bg-white px-3 py-1 text-[11px] font-medium text-[#77738A] dark:border-[#342A58] dark:bg-[#1B1536] dark:text-[#C5BEE0]">
                      <Calendar className="h-3 w-3 text-[#7653D6] dark:text-[#A68BEF]" />
                      <span>{item.duration}</span>
                    </span>
                  </div>
                </div>

                <ul className="mt-4 space-y-2">
                  {item.responsibilities.map((resp) => (
                    <li
                      key={resp}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[#25213D] dark:text-[#E6E0F7]"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7653D6] dark:text-[#A68BEF]" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
