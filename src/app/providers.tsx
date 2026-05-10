"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, Suspense } from "react";

interface PageTransitionProviderProps {
  children: React.ReactNode;
}

function PageTransitionInner({ children }: PageTransitionProviderProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [pathname, searchParams]);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname + searchParams.toString()}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

export default function PageTransitionProvider({ children }: PageTransitionProviderProps) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <PageTransitionInner>{children}</PageTransitionInner>
    </Suspense>
  );
}
