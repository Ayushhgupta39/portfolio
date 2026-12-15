"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

import {
  Container,
  SectionHeading,
  SectionLabel,
  TextReveal,
} from "./ui/Typography";
import { Project } from "../utils/interface";
import ProjectDialog from "./ProjectDialog";
import { ArrowUpRight } from "./ui/Icons";
import Filters from "./filters";
import { useVariants } from "../utils/hooks";
import { SlideIn, Transition } from "./ui/Transitions";

interface ProjectsProps {
  projects: Project[];
}

function Projects({ projects }: ProjectsProps) {
  const [filteredProjects, setFilteredProjects] = useState(projects);
  const [filterValue, setFilterValue] = useState("");
  const [showMore, setShowMore] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const numProjectToShow = 6;

  useEffect(() => {
    const filtered = applyFilters(projects, filterValue);
    setFilteredProjects(filtered);
  }, [filterValue, projects]);

  const applyFilters = (data: Project[], filterValues: string) => {
    if (!filterValue || filterValues === "all") {
      return data;
    }

    return data.filter((project) =>
      project.techStack.some((tech) => filterValues === tech.trim()),
    );
  };

  return (
    <section className="relative scroll-mt-24 py-20 md:py-28" id="projects">
      <Container>
        <SectionLabel index="02">Selected Works</SectionLabel>
        <SectionHeading className="pb-6">
          <SlideIn className="text-foreground/30">Things I&apos;ve</SlideIn>{" "}
          <SlideIn>built</SlideIn>
        </SectionHeading>

        {/* Filters add noise on narrow screens where cards already stack */}
        <div className="max-md:hidden">
          <Filters
            projects={projects}
            filterValue={filterValue}
            setFilterValue={setFilterValue}
          />
        </div>
        <div className="pb-6 md:hidden" />

        <motion.div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 relative">
          {filteredProjects
            .slice(0, showMore ? filteredProjects.length : numProjectToShow)
            .map((project, index) => (
              <Transition
                transition={{ duration: 0.6, delay: 0.1 + index * 0.08 }}
                viewport={{ once: true }}
                key={project._id}
                layoutId={project._id}
              >
                <Card
                  project={project}
                  onOpen={() => setSelectedProject(project)}
                />
              </Transition>
            ))}
          <AnimatePresence>
            {selectedProject && (
              <div className="rounded-lg cursor-pointer absolute inset-0 h-1/2 w-full md:w-1/2 m-auto z-50 flex justify-center items-center flex-wrap flex-col">
                <ProjectDialog
                  selectedProject={selectedProject}
                  setSelectedProject={setSelectedProject}
                />
              </div>
            )}
          </AnimatePresence>
        </motion.div>

        <div className="grid place-items-center pt-10">
          {filteredProjects.length > numProjectToShow && (
            <button
              className="rounded-full border border-border px-7 py-3 transition-colors duration-300 hover:border-primary/60 hover:bg-secondary/50"
              onClick={() => setShowMore(!showMore)}
            >
              <TextReveal>{showMore ? "Show less" : "Show more"}</TextReveal>
            </button>
          )}
        </div>
      </Container>
    </section>
  );
}

export default Projects;

interface CardProps {
  project: Project;
  onOpen: () => void;
}

const Card = ({ project, onOpen }: CardProps) => {
  const { title, image, description, techStack } = project;
  const [hover, setHover] = useState(false);
  const { setVariant } = useVariants();

  const mouseEnter = () => {
    setHover(true);
    setVariant("PROJECT");
  };
  const mouseLeave = () => {
    setHover(false);
    setVariant("DEFAULT");
  };

  return (
    <motion.article
      layout
      onMouseEnter={mouseEnter}
      onMouseLeave={mouseLeave}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-secondary/25 transition-colors duration-500 hover:border-primary/40 focus-within:border-primary/40"
    >
      {/* The whole card opens the dialog — the GitHub and live links live
          inside it, so nothing here competes for the click. */}
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open details for ${title}`}
        className="flex h-full cursor-pointer flex-col text-left outline-none"
      >
        {/* Thumbnail */}
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <motion.img
            src={image.url}
            width={700}
            height={440}
            alt={title}
            animate={{ scale: hover ? 1.06 : 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full object-cover object-left-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col gap-3 p-5">
          <div className="flex items-start justify-between gap-3">
            <h4 className="font-display text-2xl md:text-[1.75rem] leading-tight tracking-tight transition-colors duration-400 group-hover:text-primary">
              {title}
            </h4>
            <span className="mt-1 grid size-7 shrink-0 place-items-center rounded-full border border-border text-foreground/50 transition-colors duration-300 group-hover:border-primary/60 group-hover:text-primary">
              <span className="block [&>svg]:size-4">
                <ArrowUpRight />
              </span>
            </span>
          </div>

          <p className="text-sm leading-relaxed text-foreground/55 line-clamp-3">
            {description}
          </p>

          {/* Tech stack chips */}
          <ul className="mt-auto flex flex-wrap gap-1.5 pt-2">
            {techStack.slice(0, 4).map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-border px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-foreground/50"
              >
                {tech}
              </li>
            ))}
            {techStack.length > 4 && (
              <li className="rounded-full px-2 py-1 font-mono text-[0.62rem] text-foreground/35">
                +{techStack.length - 4}
              </li>
            )}
          </ul>
        </div>
      </button>
    </motion.article>
  );
};
