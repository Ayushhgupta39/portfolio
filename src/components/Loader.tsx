"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { OpacityTransition, Transition } from "./ui/Transitions";

interface PageLoadProps {
  setHideLoader: (value: boolean) => void;
}

const Loader = ({ setHideLoader }: PageLoadProps) => {
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    const count = setInterval(() => {
      if (counter < 100) {
        setCounter(counter + 2);
      } else {
        clearInterval(count);
      }
    }, 25);

    return () => {
      clearInterval(count);
    };
  }, [counter]);

  return (
    <motion.div
      initial={{ y: 0 }}
      animate={{ y: "-100%" }}
      transition={{ delay: 2.5, duration: 1, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => setHideLoader(false)}
      className="fixed top-0 left-0 z-[9999] w-full h-full bg-background grid-paper"
    >
      <div className="mx-auto flex h-full w-full max-w-[1400px] flex-col justify-between gap-8 px-5 py-10 md:px-10 md:py-12">
        <Transition transition={{ delay: 0.2 }}>
          <div className="flex items-center gap-2">
            <span className="grid size-7 place-items-center rounded-full bg-primary font-mono text-[0.7rem] font-bold text-primary-foreground">
              A
            </span>
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-foreground/50">
              Ayush Gupta
            </span>
          </div>
        </Transition>

        <div className="flex flex-col gap-10">
          <Transition transition={{ delay: 0.4 }}>
            <div className="w-full font-display text-3xl leading-[1.15] tracking-tight md:w-3/5 md:text-5xl">
              <OpacityTransition>
                Software engineer building production systems across web,
                mobile, and cloud
              </OpacityTransition>
            </div>
          </Transition>

          <div>
            {/* Progress rule — reads as a build step, matching the mono register */}
            <div className="h-px w-full bg-border overflow-hidden">
              <motion.div
                className="h-full bg-primary"
                animate={{ width: `${counter}%` }}
                transition={{ ease: "linear", duration: 0.025 }}
              />
            </div>
            <div className="flex items-end justify-between pt-4">
              <span className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-foreground/35">
                Loading
              </span>
              <motion.span className="font-display text-6xl md:text-8xl leading-none tabular-nums">
                {counter}
                <span className="text-primary">%</span>
              </motion.span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Loader;
