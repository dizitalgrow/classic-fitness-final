'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { EASE_IN_OUT } from '@/components/motion/tokens';

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 280, damping: 32, restDelta: 0.001 });
  return <motion.div className="scroll-progress-bar" style={{ scaleX }} aria-hidden="true" />;
}

export function MotionProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const reduced = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      <AnimatePresence initial={false} mode="wait">
        <motion.div
          key={pathname}
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? undefined : { opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.14, ease: EASE_IN_OUT }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </MotionConfig>
  );
}
