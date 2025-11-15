'use client';

import { ReactNode, useEffect, useState, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname, useSearchParams } from 'next/navigation';

interface PageTransitionProps {
  children: ReactNode;
}

const pageVariants = {
  initial: {
    opacity: 0,
    y: 20,
    filter: 'blur(10px)',
  },
  animate: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1], // Custom easing
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    filter: 'blur(10px)',
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function PageTransitionInner({ children }: PageTransitionProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isNavigating, setIsNavigating] = useState(false);

  useEffect(() => {
    setIsNavigating(true);
    const timer = setTimeout(() => {
      setIsNavigating(false);
    }, 600);

    return () => clearTimeout(timer);
  }, [pathname, searchParams]);

  // Используем pathname + searchParams для уникального ключа
  const pageKey = `${pathname}${searchParams ? searchParams.toString() : ''}`;

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          key={pageKey}
          initial="initial"
          animate="animate"
          exit="exit"
          variants={pageVariants}
          className="mil-page-transition-wrapper"
        >
          {children}
        </motion.div>
      </AnimatePresence>
      
      {/* Индикатор загрузки при переходах */}
      <AnimatePresence>
        {isNavigating && (
          <motion.div
            className="mil-page-loading-indicator"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="mil-page-loading-bar" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default function PageTransition({ children }: PageTransitionProps) {
  return (
    <Suspense fallback={<div className="mil-page-transition-wrapper">{children}</div>}>
      <PageTransitionInner>{children}</PageTransitionInner>
    </Suspense>
  );
}

