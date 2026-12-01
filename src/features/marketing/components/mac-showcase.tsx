"use client";

import Image from "next/image";
import { useEffect, useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { macShowcaseScreens } from "../data/prototype-screens";

export function MacShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const tabPrefix = useId();

  const activeScreen = macShowcaseScreens[activeIndex] ?? macShowcaseScreens[0];

  // Preload alternate Mac views so switching tabs feels instantaneous with zero flicker.
  useEffect(() => {
    for (const screen of macShowcaseScreens) {
      const img = new window.Image();
      img.src = screen.src;
    }
  }, []);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const count = macShowcaseScreens.length;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % count);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + count) % count);
    } else if (event.key === "Home") {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setActiveIndex(count - 1);
    }
  };

  return (
    <div className="mt-6 md:mt-7">
      {/* Clean single-row segmented view switcher */}
      <div className="flex justify-center">
        <div
          role="tablist"
          aria-label="AdaPenyu Mac app views"
          onKeyDown={handleKeyDown}
          className="inline-flex max-w-full items-center justify-center gap-1 rounded-full bg-surface p-1.5 ring-1 ring-primary/8"
        >
          {macShowcaseScreens.map((screen, index) => {
            const isActive = index === activeIndex;
            const tabId = `${tabPrefix}-tab-${screen.id}`;
            const panelId = `${tabPrefix}-panel`;
            return (
              <button
                key={screen.id}
                id={tabId}
                role="tab"
                type="button"
                aria-selected={isActive}
                aria-controls={panelId}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveIndex(index)}
                className={`relative min-h-10 shrink-0 cursor-pointer whitespace-nowrap rounded-full px-3.5 py-2 font-body text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-5 sm:text-sm ${
                  isActive ? "text-white" : "text-secondary hover:text-primary"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={reduceMotion ? undefined : "mac-showcase-tab-pill"}
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-primary shadow-[0_6px_18px_rgba(0,38,60,0.2)]"
                  />
                )}
                <span className="relative z-1">{screen.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Pixel-locked MacBook Pro hardware stage */}
      <div
        id={`${tabPrefix}-panel`}
        role="tabpanel"
        aria-labelledby={`${tabPrefix}-tab-${activeScreen.id}`}
        className="mx-auto mt-6 w-full max-w-[860px] md:mt-7"
      >
        <div className="relative aspect-[1600/973] w-full">
          <AnimatePresence mode="sync" initial={false}>
            <motion.figure
              key={activeScreen.id}
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 m-0"
            >
              <Image
                src={activeScreen.src}
                width={activeScreen.width}
                height={activeScreen.height}
                alt={activeScreen.alt}
                sizes="(max-width: 900px) 94vw, 860px"
                unoptimized
                className="h-full w-full object-contain drop-shadow-[0_24px_48px_rgba(0,38,60,0.14)]"
              />
            </motion.figure>
          </AnimatePresence>
        </div>

        <p
          aria-live="polite"
          className="mx-auto mt-4 min-h-[2.5rem] max-w-[54ch] text-center font-detail text-sm leading-relaxed text-secondary sm:text-base"
        >
          {activeScreen.caption}
        </p>
      </div>
    </div>
  );
}
