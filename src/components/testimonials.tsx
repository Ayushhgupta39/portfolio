"use client";

import { Testimonial as ITestimonial } from "../utils/interface";
import { InfiniteScroll } from "./ui/InfiniteScroll";
import { SlideIn, Transition } from "./ui/Transitions";
import { SectionHeading, SectionLabel } from "./ui/Typography";

const Testimonials = ({ testimonials }: { testimonials: ITestimonial[] }) => {
  const items = testimonials.filter((t) => t.enabled);

  if (items.length === 0) return null;

  /* Split across two rows so the marquees don't mirror each other */
  const mid = Math.ceil(items.length / 2);
  const rowOne = items.slice(0, mid);
  const rowTwo = items.slice(mid).length ? items.slice(mid) : items;

  return (
    <section
      className="relative overflow-hidden py-24 md:py-32 scroll-mt-24"
      id="testimonials"
    >
      <span className="blob absolute -top-20 -left-32 w-1/2 h-2/3 blur-[140px] -z-10 opacity-30" />

      <div className="px-5 md:px-12 lg:px-20">
        <SectionLabel index="06">Testimonials</SectionLabel>
        <SectionHeading className="px-0 md:px-0 pb-14">
          <SlideIn className="text-foreground/30">What people</SlideIn>
          <br />
          <SlideIn>say</SlideIn>
        </SectionHeading>
      </div>

      <div className="space-y-4">
        <Row testimonials={rowOne} speed="slow" pauseOnHover />
        <Row testimonials={rowTwo} speed="slow" pauseOnHover direction="left" />
      </div>
    </section>
  );
};

export default Testimonials;

interface RowProps {
  testimonials: ITestimonial[];
  direction?: "left" | "right";
  speed?: "fast" | "normal" | "slow";
  pauseOnHover?: boolean;
}

const Row = ({ testimonials, direction, speed, pauseOnHover }: RowProps) => (
  <Transition viewport={{ once: true }}>
    <InfiniteScroll
      direction={direction}
      speed={speed}
      pauseOnHover={pauseOnHover}
    >
      {testimonials.map((val) => (
        <li
          key={val._id}
          className="group relative flex w-[320px] md:w-[460px] shrink-0 flex-col justify-between rounded-2xl border border-border bg-secondary/35 p-6 md:p-7 transition-colors duration-500 hover:border-primary/40"
        >
          {/* Open-quote mark, set in the display serif */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-5 top-2 font-display text-7xl leading-none text-primary/10 transition-colors duration-500 group-hover:text-primary/20"
          >
            &rdquo;
          </span>

          <blockquote className="relative text-sm md:text-[0.95rem] leading-relaxed text-foreground/70">
            {val.review}
          </blockquote>

          <figcaption className="flex items-center gap-3 pt-6">
            <span className="grid size-9 shrink-0 place-items-center rounded-full border border-primary/35 bg-primary/10 font-mono text-[0.7rem] font-medium uppercase text-primary">
              {initials(val.name)}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-foreground/90">
                {val.name}
              </p>
              <p className="truncate font-mono text-[0.62rem] uppercase tracking-[0.12em] text-foreground/40">
                {val.position}
              </p>
            </div>
          </figcaption>
        </li>
      ))}
    </InfiniteScroll>
  </Transition>
);

/* "Rohan Mehra" -> "RM" */
const initials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0] ?? "")
    .join("");
