"use client";

import Link from "next/link";
import { motion } from "motion/react";

import { About } from "../utils/interface";
import { SlideIn, Transition } from "./ui/Transitions";
import { Container, TextReveal } from "./ui/Typography";
import { ArrowUpRight } from "./ui/Icons";
import LoaderWrapper from "./LoaderWrapper";

interface HeroProps {
  about: About;
}

/* Small facts that sit under the name as a mono manifest */
const stats = [
  { label: "Currently", value: "Stride Real Estate" },
  { label: "Role", value: "Software Engineer" },
  { label: "Based", value: "Gurugram, IN" },
];

const Hero = ({ about }: HeroProps) => {
  return (
    <section className="min-h-dvh w-full overflow-hidden relative grid-paper">
      <Transition>
        <span className="blob size-[55%] absolute -top-28 left-[8%] blur-[150px] opacity-60" />
      </Transition>
      <LoaderWrapper>
        <Container className="relative flex min-h-dvh flex-col justify-center pt-28 pb-16">
          {/* Two columns on large screens so the right side isn't dead space */}
          <div className="grid lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end gap-x-14 gap-y-12">
            <div className="max-lg:flex max-lg:flex-col max-lg:items-center max-lg:text-center">
              {/* Availability pill */}
              <Transition transition={{ delay: 0.1, duration: 0.6 }}>
                <div className="inline-flex items-center gap-2.5 rounded-full border border-border bg-secondary/40 px-3.5 py-1.5 backdrop-blur-sm w-fit">
                  <span className="relative flex size-1.5">
                    <span className="absolute inline-flex size-full animate-pulse-dot rounded-full bg-primary" />
                    <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
                  </span>
                  <span className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-foreground/70">
                    Open to new opportunities
                  </span>
                </div>
              </Transition>

              {/* On mobile the portrait stacks above the name */}
              <Transition
                transition={{ delay: 0.15, duration: 0.8 }}
                className="pt-8 lg:hidden"
              >
                <img
                  src="/profile-photo.jpg"
                  alt={about.name}
                  className="size-28 rounded-full border border-border object-cover sm:size-32"
                />
              </Transition>

              <h1 className="whitespace-nowrap pt-6 font-display text-[clamp(2.5rem,8.5vw,8.5rem)] leading-[1] tracking-[-0.025em] lg:pt-7">
                <SlideIn transition={{ duration: 0.7, delay: 0.2 }}>
                  Ayush Gupta
                </SlideIn>
              </h1>

              {/* Role line, set in mono so it reads as a signature */}
              <Transition
                transition={{ delay: 0.45, duration: 0.7 }}
                className="pt-7"
              >
                <p className="font-mono text-sm md:text-base uppercase tracking-[0.2em] text-primary">
                  {about.title}
                </p>
              </Transition>

              <Transition
                transition={{ delay: 0.55, duration: 0.7 }}
                className="max-w-xl max-lg:mx-auto"
              >
                <p className="pt-4 text-base md:text-xl text-foreground/60 leading-relaxed">
                  {about.subTitle}
                </p>
              </Transition>

              {/* CTA row */}
              <Transition
                transition={{ delay: 0.65, duration: 0.7 }}
                className="pt-9"
              >
                <div className="flex flex-wrap items-center gap-3 max-lg:justify-center">
                  <Link
                    href="#contact"
                    className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-primary-foreground font-medium transition-transform duration-300 hover:scale-[1.03]"
                  >
                    <TextReveal>Let&apos;s talk</TextReveal>
                    <ArrowUpRight />
                  </Link>
                  <Link
                    href="#projects"
                    className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 transition-colors duration-300 hover:border-primary/60 hover:bg-secondary/50"
                  >
                    <TextReveal>View work</TextReveal>
                  </Link>
                </div>
              </Transition>
            </div>

            {/* Portrait — holds the right column on wide screens */}
            <Transition
              transition={{ delay: 0.75, duration: 0.8 }}
              className="max-lg:hidden"
            >
              <motion.div
                whileHover={{ rotate: 0, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 220, damping: 22 }}
                className="rotate-2"
              >
                <img
                  src="/profile-photo.jpg"
                  alt={about.name}
                  className="aspect-[4/5] w-[clamp(15rem,22vw,20rem)] rounded-2xl border border-border object-cover"
                />
              </motion.div>
            </Transition>
          </div>

          {/* Mono manifest strip */}
          <Transition
            transition={{ delay: 0.85, duration: 0.8 }}
            className="pt-14 md:pt-20"
          >
            <div className="hairline mb-5" />
            <dl className="flex flex-wrap gap-x-10 gap-y-5 max-lg:justify-center max-lg:text-center sm:gap-x-14 lg:justify-start lg:text-left">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col gap-1">
                  <dt className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-foreground/35">
                    {stat.label}
                  </dt>
                  <dd className="text-sm text-foreground/80">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </Transition>
        </Container>
      </LoaderWrapper>
    </section>
  );
};

export default Hero;
