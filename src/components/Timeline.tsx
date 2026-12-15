"use client";

import { useState } from "react";
import { motion } from "motion/react";

import { Timeline as ITimeline } from "../utils/interface";
import { Container, SectionHeading, SectionLabel } from "./ui/Typography";
import { SlideIn, Transition } from "./ui/Transitions";
import { formatDate } from "../utils";

interface ExperienceProps {
  timeline: ITimeline[];
}

const Timeline = ({ timeline }: ExperienceProps) => {
  const experience = timeline
    .filter((line) => !line.forEducation && line.enabled === true)
    .sort((a, b) => a.sequence - b.sequence);

  /* First role expands by default — it's the one that matters most */
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      className="relative overflow-hidden scroll-mt-24 py-20 md:py-28"
      id="experience"
    >
      <span className="blob absolute top-[15%] -left-32 w-1/2 h-2/3 blur-[140px] -z-10 opacity-40" />

      <Container>
        <SectionLabel index="03">Experience</SectionLabel>
        <SectionHeading className="pb-10">
          <SlideIn className="text-foreground/30">Where I&apos;ve</SlideIn>{" "}
          <SlideIn>shipped</SlideIn>
        </SectionHeading>
      </Container>

      <Container className="border-t border-border !px-0">
        {experience.map((exp, index) => {
          const isOpen = openIndex === index;
          const isCurrent = !exp.endDate;

          return (
            <Transition
              key={exp._id}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.06 }}
              className="border-b border-border"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                aria-expanded={isOpen}
                className="group w-full px-5 py-6 text-left transition-colors duration-500 hover:bg-secondary/40 md:px-10 md:py-8"
              >
                <div className="flex items-start gap-4 md:gap-10">
                  <span className="hidden w-8 shrink-0 pt-3 font-mono text-xs text-primary/60 md:block">
                    0{index + 1}
                  </span>

                  <div className="min-w-0 flex-1">
                    {/* Dates sit above the name on mobile so the company
                        gets the full width instead of fighting a column */}
                    <div className="flex items-center gap-2 pb-1.5 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-foreground/40 md:hidden">
                      <span>
                        {formatDate(exp.startDate).year} &ndash;{" "}
                        {exp.endDate ? formatDate(exp.endDate).year : "Present"}
                      </span>
                      {isCurrent && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/35 bg-primary/10 px-2 py-0.5 text-[0.58rem] text-primary">
                          <span className="size-1 rounded-full bg-primary animate-pulse-dot" />
                          Current
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                      <h4 className="font-display text-[clamp(1.6rem,5.5vw,3rem)] leading-[1.1] tracking-tight transition-colors duration-500 group-hover:text-primary">
                        {exp.company_name}
                      </h4>
                      {isCurrent && (
                        <span className="hidden items-center gap-1.5 rounded-full border border-primary/35 bg-primary/10 px-2.5 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-primary md:inline-flex">
                          <span className="size-1 rounded-full bg-primary animate-pulse-dot" />
                          Current
                        </span>
                      )}
                    </div>

                    <p className="pt-2 font-mono text-[0.66rem] uppercase leading-relaxed tracking-[0.14em] text-foreground/45 md:pt-2.5 md:text-[0.72rem] md:tracking-[0.16em]">
                      {exp.jobTitle}
                      <span className="text-foreground/25"> · </span>
                      {exp.jobLocation}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-start gap-4 pt-1">
                    <span className="hidden whitespace-nowrap text-right font-mono text-xs uppercase tracking-[0.12em] text-foreground/40 md:inline">
                      {formatDate(exp.startDate).year}
                      {" — "}
                      {exp.endDate ? formatDate(exp.endDate).year : "Present"}
                    </span>
                    <div className="relative mt-0.5 flex size-5 items-center justify-center">
                      <span className="absolute h-px w-4 bg-foreground/50" />
                      <motion.span
                        initial={false}
                        animate={{ rotate: isOpen ? 0 : 90 }}
                        transition={{ duration: 0.3 }}
                        className="absolute h-px w-4 bg-foreground/50"
                      />
                    </div>
                  </div>
                </div>
              </button>

              <motion.div
                initial={false}
                animate={{
                  height: isOpen ? "auto" : 0,
                  opacity: isOpen ? 1 : 0,
                }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="px-5 pb-8 md:pl-[5.5rem] md:pr-10">
                  <ul className="space-y-3 max-w-3xl">
                    {exp.bulletPoints.map((point, i) => (
                      <li
                        key={i}
                        className="relative pl-5 text-sm md:text-[0.95rem] leading-relaxed text-foreground/65"
                      >
                        <span className="absolute left-0 top-[0.7em] size-1 rounded-full bg-primary/60" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </Transition>
          );
        })}
      </Container>
    </section>
  );
};

export default Timeline;
