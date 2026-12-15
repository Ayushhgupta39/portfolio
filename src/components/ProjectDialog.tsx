"use client";

import Link from "next/link";
import { Dispatch, SetStateAction, useEffect } from "react";
import { motion } from "motion/react";

import { Project } from "../utils/interface";
import { ExternalLink, Github, XMark } from "./ui/Icons";

interface DialogProps {
  selectedProject: Project;
  setSelectedProject: Dispatch<SetStateAction<Project | null>>;
}

const ProjectDialog = ({
  selectedProject,
  setSelectedProject,
}: DialogProps) => {
  /* Escape closes, and the body shouldn't scroll behind the dialog */
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [setSelectedProject]);

  return (
    <motion.div
      layoutId={selectedProject._id}
      role="dialog"
      aria-modal="true"
      aria-label={selectedProject.title}
      className="fixed inset-0 z-[65] grid place-items-center bg-background/80 backdrop-blur-md p-4"
      onClick={(e) => e.target === e.currentTarget && setSelectedProject(null)}
    >
      <div className="relative w-full max-w-3xl max-h-[88dvh] overflow-y-auto rounded-2xl border border-border bg-secondary">
        <button
          className="absolute top-4 right-4 z-10 grid size-9 place-items-center rounded-full border border-border bg-background/70 backdrop-blur-sm text-foreground transition-colors duration-300 hover:border-primary/60 hover:text-primary"
          onClick={() => setSelectedProject(null)}
          aria-label="Close dialog"
        >
          <XMark />
        </button>

        <img
          src={selectedProject.image.url}
          width={900}
          height={450}
          alt={selectedProject.title}
          className="w-full aspect-video md:aspect-[12/5] object-cover object-center"
        />

        <div className="p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h5 className="font-display text-3xl md:text-4xl leading-none tracking-tight">
              {selectedProject.title}
            </h5>
            <div className="flex items-center gap-2">
              {selectedProject.githuburl && (
                <Link
                  href={selectedProject.githuburl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View source on GitHub"
                  className="grid size-9 place-items-center rounded-full border border-border transition-colors duration-300 hover:border-primary/60 hover:text-primary"
                >
                  <span className="[&>svg]:size-[18px]">
                    <Github />
                  </span>
                </Link>
              )}
              {selectedProject.liveurl && (
                <Link
                  href={selectedProject.liveurl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit live site"
                  className="grid size-9 place-items-center rounded-full border border-border transition-colors duration-300 hover:border-primary/60 hover:text-primary"
                >
                  <span className="[&>svg]:size-[18px]">
                    <ExternalLink />
                  </span>
                </Link>
              )}
            </div>
          </div>

          <ul className="flex flex-wrap gap-1.5 py-5">
            {selectedProject.techStack.map((tech, index) => (
              <li
                key={index}
                className="rounded-full border border-border px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-foreground/60"
              >
                {tech}
              </li>
            ))}
          </ul>

          <p className="text-sm md:text-base leading-relaxed text-foreground/60">
            {selectedProject.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectDialog;
