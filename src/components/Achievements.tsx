"use client";

import { Achievement } from "../utils/interface";
import { Container, SectionHeading, SectionLabel } from "./ui/Typography";
import { SlideIn, Transition } from "./ui/Transitions";

interface AchievementsProps {
  achievements: Achievement[];
}

const Achievements = ({ achievements }: AchievementsProps) => {
  const items = achievements
    .filter((a) => a.enabled)
    .sort((a, b) => a.sequence - b.sequence);

  if (items.length === 0) return null;

  return (
    <section
      className="relative overflow-hidden scroll-mt-24 py-20 md:py-28"
      id="achievements"
    >
      <Container>
        <span className="blob absolute bottom-0 -right-32 w-1/2 h-2/3 blur-[140px] -z-10 opacity-30" />

        <SectionLabel index="05">Achievements</SectionLabel>
        <SectionHeading className="pb-10">
          <SlideIn className="text-foreground/30">Beyond the</SlideIn>{" "}
          <SlideIn>day job</SlideIn>
        </SectionHeading>

        <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
          {items.map((item, index) => (
            <Transition
              key={item._id}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className="group bg-background p-6 md:p-8 transition-colors duration-500 hover:bg-secondary/40"
            >
              <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-primary/70">
                0{index + 1}
              </span>
              <h4 className="font-display text-2xl md:text-3xl leading-tight tracking-tight pt-3 transition-colors duration-400 group-hover:text-primary">
                {item.title}
              </h4>
              <p className="pt-3 text-sm md:text-[0.95rem] leading-relaxed text-foreground/55">
                {item.description}
              </p>
            </Transition>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Achievements;
