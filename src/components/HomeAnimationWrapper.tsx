"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";

interface HomeAnimationWrapperProps {
  children: ReactNode;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 15,
    },
  },
};

export function HomeAnimationWrapper({ children }: HomeAnimationWrapperProps) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      variants={containerVariants}
      initial={reduce ? false : "hidden"}
      animate="visible"
      className="flex flex-col gap-5 w-full mt-7"
    >
      {children}
    </motion.div>
  );
}

export function HomeSection({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <motion.div variants={itemVariants}>
      {children}
    </motion.div>
  );
}
