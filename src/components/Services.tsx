"use client";

import Link from "next/link";

import { Service } from "../utils/interface";
import { SlideIn, Transition } from "./ui/Transitions";
import { Container, SectionHeading, SectionLabel } from "./ui/Typography";
import { HoverImage } from "./ui/HoverImage";

interface ServiceProps {
  services: Service[];
}

function Services({ services }: ServiceProps) {
  return (
    <section
      className="relative overflow-hidden scroll-mt-24 py-20 md:py-28"
      id="services"
    >
      <span className="blob absolute top-[20%] -right-24 w-1/2 h-2/3 blur-[140px] -z-10 opacity-35" />
      <Container>
        <SectionLabel index="06">Services</SectionLabel>
        <SectionHeading className="pb-10">
          <SlideIn className="text-foreground/30">Here&apos;s how</SlideIn>{" "}
          <SlideIn>I can help you</SlideIn>
        </SectionHeading>
      </Container>
      <Container className="border-t border-border !px-0">
        {services.map((service) => (
          <Transition key={service._id}>
            <HoverImage
              heading={service.name}
              price={service.charge}
              imgSrc={service.image.url}
              subheading={service.desc}
            />
          </Transition>
        ))}
      </Container>
      <Transition className="flex items-center px-5 pt-8 md:hidden">
        <Link
          href={"#contact"}
          className="rounded-full border border-border px-6 py-3 transition-colors duration-300 hover:border-primary/60"
        >
          <span>Discuss the project</span>
        </Link>
      </Transition>
    </section>
  );
}

export default Services;
