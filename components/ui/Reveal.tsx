"use client";
import { useInView } from "react-intersection-observer";
import { motion, Variants } from "framer-motion";
import { ReactNode } from "react";

interface Props {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "scale";
  className?: string;
}

export default function Reveal({ children, delay = 0, direction = "up", className = "" }: Props) {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  const variants: Variants = {
    hidden: {
      opacity: 0,
      y:     direction === "up"    ? 40  : direction === "down"  ? -40 : 0,
      x:     direction === "left"  ? 40  : direction === "right" ? -40 : 0,
      scale: direction === "scale" ? 0.9 : 1,
    },
    visible: {
      opacity: 1, y: 0, x: 0, scale: 1,
      transition: { duration: 0.75, delay, ease: [0.23, 1, 0.32, 1] },
    },
  };

  return (
    <motion.div ref={ref} variants={variants} initial="hidden" animate={inView ? "visible" : "hidden"} className={className}>
      {children}
    </motion.div>
  );
}
