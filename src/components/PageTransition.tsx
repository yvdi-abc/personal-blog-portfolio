"use client";

import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  return <motion.div key={pathname}
    initial={reduce ? false : { opacity: 0.55, y: 5 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: reduce ? 0 : .28, ease: [.2,.8,.2,1] }}>
    {!pathname.startsWith("/admin") && <div className="stage-wings" aria-hidden="true"/>}
    {children}
  </motion.div>;
}
