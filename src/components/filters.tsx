"use client";

import { motion } from "motion/react";
import { Dispatch, SetStateAction } from "react";

import { cn } from "../utils/cn";
import { Project } from "../utils/interface";
import { Transition } from "./ui/Transitions";

interface FilterProps {
  projects: Project[];
  filterValue: string;
  setFilterValue: Dispatch<SetStateAction<string>>;
}

const Filters = ({ projects, filterValue, setFilterValue }: FilterProps) => {
  const techStack = projects.flatMap((filter) =>
    filter.techStack.map((val) => val.trim()),
  );
  const filters = ["all", ...Array.from(new Set(techStack))];

  /* "all" is the resting state, including before anything is clicked */
  const active = filterValue || "all";

  return (
    <div className="flex flex-wrap items-center gap-2 pb-10">
      {filters.map((filter, index) => {
        const isActive = active === filter;

        return (
          <Transition
            key={filter}
            transition={{ duration: 0.5, delay: index * 0.04 }}
            viewport={{ once: true }}
          >
            <button
              onClick={() => setFilterValue(filter)}
              aria-pressed={isActive}
              className={cn(
                "relative rounded-full border px-4 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.14em] transition-colors duration-300",
                isActive
                  ? "border-transparent text-primary-foreground"
                  : "border-border text-foreground/55 hover:border-primary/40 hover:text-foreground",
              )}
            >
              {isActive && (
                <motion.span
                  transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                  layoutId="active-filter"
                  className="absolute inset-0 -z-10 rounded-full bg-primary"
                />
              )}
              {filter === "all" ? "All" : filter}
            </button>
          </Transition>
        );
      })}
    </div>
  );
};

export default Filters;
