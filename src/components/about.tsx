"use client";

import { About as IAbout, Timeline } from "../utils/interface";
import { OpacityTextReveal, SlideIn, Transition } from "./ui/Transitions";
import { Container, SectionLabel } from "./ui/Typography";

interface AboutProps {
  about: IAbout;
  timeline: Timeline[];
}

const About = ({ about }: AboutProps) => {
  return (
    <section className="relative scroll-mt-24 py-20 md:py-28" id="about">
      <Container>
        <SectionLabel index="01" className="max-md:justify-center">
          About
        </SectionLabel>

        {/* Photo is a supporting element, so it gets the narrower column */}
        <div className="grid items-start gap-x-14 gap-y-10 md:grid-cols-[1.9fr_0.9fr]">
          <div className="max-md:text-center">
            <h3 className="font-display text-[clamp(2rem,4.5vw,3.75rem)] leading-[1.15] tracking-tight pb-8">
              <SlideIn>{about.quote}</SlideIn>
            </h3>

            <Transition
              viewport={{ once: true }}
              className="text-lg md:text-2xl leading-[1.5] tracking-tight"
            >
              <OpacityTextReveal>{about.description}</OpacityTextReveal>
            </Transition>
          </div>

          {/* Portrait card — framed, labelled, sticky */}
          <div className="relative max-md:row-start-1 max-md:mx-auto max-md:w-full max-md:max-w-[20rem]">
            <div className="md:sticky md:top-24">
              <Transition viewport={{ once: true }}>
                <figure className="rounded-2xl border border-border bg-secondary/30 p-2 backdrop-blur-sm">
                  <img
                    src="/profile-photo.jpg"
                    width={420}
                    height={520}
                    alt={about.name}
                    className="aspect-[4/5] w-full rounded-xl object-cover"
                  />
                  <figcaption className="flex items-center justify-between px-2 pt-3 pb-1 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-foreground/40">
                    <span>{about.name}</span>
                    <span className="text-primary">IN</span>
                  </figcaption>
                </figure>
              </Transition>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default About;
