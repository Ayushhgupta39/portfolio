"use client";

import { motion, HTMLMotionProps } from "motion/react";
import React, { useState } from "react";

import { cn } from "../../utils/cn";

interface SectionHeadingProps extends HTMLMotionProps<"h3"> {}

export const SectionHeading = ({
  className,
  ...props
}: SectionHeadingProps) => {
  return (
    <motion.h3
      className={cn(
        "font-display text-[clamp(2.5rem,5.5vw,4.5rem)] font-normal leading-[1.08] tracking-tight pb-10",
        className,
      )}
      {...props}
    />
  );
};

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

/* One shared measure for every section — without it, wide screens
   strand the content against the left edge. */
export const Container = ({ children, className }: ContainerProps) => (
  <div className={cn("mx-auto w-full max-w-[1400px] px-5 md:px-10", className)}>
    {children}
  </div>
);

interface SectionLabelProps {
  index: string;
  children: string;
  className?: string;
}

/* Mono eyebrow — "02 / Selected Works" — sets the engineering register */
export const SectionLabel = ({
  index,
  children,
  className,
}: SectionLabelProps) => (
  <motion.div
    initial={{ opacity: 0, y: 8 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className={cn("flex items-center gap-3 pb-4", className)}
  >
    <span className="eyebrow">{index}</span>
    <span className="h-px w-8 bg-primary/40" />
    <span className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-foreground/45">
      {children}
    </span>
  </motion.div>
);

interface TextRevealProps {
  children: string;
  className?: string;
}
export const TextReveal = ({ children, className }: TextRevealProps) => {
  const [hover, setHover] = useState(false);

  return (
    <motion.div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className={cn("relative overflow-hidden whitespace-pre", className)}
    >
      <div className="overflow-hidden">
        {children.split("").map((char, i) => (
          <motion.span
            initial={{ y: 0 }}
            animate={{ y: hover ? "-100%" : 0 }}
            layout
            transition={{ delay: i * 0.02, ease: [0.215, 0.61, 0.355, 1] }}
            exit={{
              y: 0,
              transition: { delay: i * 0.02, ease: [0.215, 0.61, 0.355, 1] },
            }}
            key={i}
            className="inline-block whitespace-"
          >
            {char}
          </motion.span>
        ))}
      </div>
      <motion.div className="absolute left-0 top-0">
        {children.split("").map((char, i) => (
          <motion.span
            initial={{ y: "100%" }}
            animate={{ y: hover ? 0 : "100%" }}
            layout
            transition={{ delay: i * 0.02, ease: [0.215, 0.61, 0.355, 1] }}
            exit={{
              y: 0,
              transition: { delay: i * 0.02, ease: [0.215, 0.61, 0.355, 1] },
            }}
            key={i}
            className="inline-block whitespace-"
          >
            {char}
          </motion.span>
        ))}
      </motion.div>
    </motion.div>
  );
};

export function PerspectiveText({
  children,
  hover,
}: {
  children: string;
  hover?: boolean;
}) {
  return (
    <motion.div className="relative overflow-hidden whitespace-pre">
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: hover ? "-100%" : 0 }}
        layout
        transition={{ delay: 0.2, ease: [0.215, 0.61, 0.355, 1] }}
        className="py-2"
      >
        {children}
      </motion.div>
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: hover ? 0 : "100%" }}
        layout
        transition={{ delay: 0.2, ease: [0.215, 0.61, 0.355, 1] }}
        className="absolute left-0 top-0 py-2"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
