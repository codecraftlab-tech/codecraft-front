import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface FramerMotionProps {
  children: React.ReactNode;
  delay?: number;
}

export function FramerMotion({ children, delay = 0 }: FramerMotionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: false,
    margin: "0px 0px -100px 0px",
  });

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, ease: "easeOut", delay }}
    >
      {children}
    </motion.section>
  );
}
