"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState, type RefObject } from "react";
import { AnimatePresence, animate, motion, useReducedMotion } from "motion/react";
import { appWalkthroughScreens } from "../data/prototype-screens";

const AUTOPLAY_MS = 3800;

export function PrototypeGallery({
  dialogRef,
  open,
  onClose,
}: {
  dialogRef: RefObject<HTMLDialogElement | null>;
  open: boolean;
  onClose: () => void;
}) {
  const titleId = useId();
  const reduceMotion = useReducedMotion();
  const animationRef = useRef<ReturnType<typeof animate> | null>(null);
  const closingRef = useRef(false);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progressKey, setProgressKey] = useState(0);

  const total = appWalkthroughScreens.length;
  const activeScreen = appWalkthroughScreens[activeIndex] ?? appWalkthroughScreens[0];

  const goTo = useCallback((nextIndex: number, keepPlaying = true) => {
    setActiveIndex(((nextIndex % total) + total) % total);
    setProgressKey((k) => k + 1);
    if (!keepPlaying) setIsPlaying(false);
  }, [total]);

  const handleDialogClose = useCallback(() => {
    setActiveIndex(0);
    setIsPlaying(!reduceMotion);
    setProgressKey((k) => k + 1);
    onClose();
  }, [onClose, reduceMotion]);

  // Preload all 6 lightweight WebP screens when opened so transitions feel like a 60fps video
  useEffect(() => {
    if (!open) return;
    for (const screen of appWalkthroughScreens) {
      const preload = new window.Image();
      preload.src = screen.src;
    }
  }, [open]);

  // Auto-advance timer (mock-video playback)
  useEffect(() => {
    if (!open || !isPlaying || reduceMotion) return;
    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % total);
      setProgressKey((k) => k + 1);
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [open, isPlaying, reduceMotion, activeIndex, total]);

  // Smooth iOS app-launch scale entrance
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog || reduceMotion) return;
    animationRef.current = animate(
      dialog,
      { opacity: [0, 1], scale: [0.94, 1], y: [14, 0] },
      { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
    );
    return () => {
      animationRef.current?.stop();
    };
  }, [open, dialogRef, reduceMotion]);

  const close = useCallback(async () => {
    const dialog = dialogRef.current;
    if (!dialog || closingRef.current) return;
    closingRef.current = true;
    animationRef.current?.stop();
    if (!reduceMotion) {
      animationRef.current = animate(
        dialog,
        { opacity: 0, scale: 0.96, y: 10 },
        { duration: 0.16, ease: "easeIn" },
      );
      await animationRef.current;
    }
    dialog.close();
    dialog.style.removeProperty("opacity");
    dialog.style.removeProperty("transform");
    closingRef.current = false;
  }, [dialogRef, reduceMotion]);

  // Lock body scroll & wire arrow keys + spacebar while open
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        goTo(activeIndex + 1, false);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goTo(activeIndex - 1, false);
      } else if (event.key === " ") {
        const tag = (event.target as HTMLElement | null)?.tagName;
        if (tag !== "BUTTON") {
          event.preventDefault();
          setIsPlaying((p) => !p);
          setProgressKey((k) => k + 1);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, activeIndex, goTo]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={handleDialogClose}
      onCancel={(event) => {
        event.preventDefault();
        void close();
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const rect = event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        ) {
          void close();
        }
      }}
      className="fixed inset-0 z-110 m-auto max-h-[calc(100dvh-28px)] w-[calc(100%-24px)] max-w-[940px] overflow-y-auto overscroll-contain rounded-[30px] border border-primary/10 bg-[#fafcfe] p-5 text-primary shadow-[0_32px_90px_-16px_rgba(0,38,60,0.42)] backdrop:bg-primary/65 backdrop:backdrop-blur-sm md:p-8"
    >
      {/* Clean Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 id={titleId} className="font-display text-2xl font-medium text-primary md:text-[30px]">
            How rangers use AdaPenyu
          </h2>
          <p className="mt-1 font-body text-sm text-secondary">
            Real screens from the iOS app — tap any step or let it play.
          </p>
        </div>
        <button
          type="button"
          aria-label="Close app walkthrough"
          onClick={() => void close()}
          className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-primary/6 text-xl text-primary transition-colors hover:bg-primary/12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          ×
        </button>
      </div>

      {/* Main Two-Column Walkthrough Stage */}
      <div className="mt-6 grid grid-cols-1 items-center gap-6 md:grid-cols-[minmax(260px,310px)_1fr] md:gap-9">
        {/* Left: Realistic iPhone Frame playing through all 6 full app screens */}
        <div className="flex flex-col items-center">
          {/* Segmented Story-style playback progress bar */}
          <div className="mb-3 flex w-full max-w-[270px] gap-1.5" aria-hidden="true">
            {appWalkthroughScreens.map((screen, idx) => {
              const isPast = idx < activeIndex;
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={screen.id}
                  type="button"
                  tabIndex={-1}
                  onClick={() => goTo(idx, false)}
                  className="relative h-1 flex-1 cursor-pointer overflow-hidden rounded-full bg-primary/12"
                >
                  {isPast && <span className="absolute inset-0 bg-primary" />}
                  {isCurrent && (
                    <motion.span
                      key={`${progressKey}-${isPlaying}`}
                      initial={{ scaleX: isPlaying ? 0 : 1 }}
                      animate={{ scaleX: 1 }}
                      transition={
                        isPlaying && !reduceMotion
                          ? { duration: AUTOPLAY_MS / 1000, ease: "linear" }
                          : { duration: 0 }
                      }
                      className="absolute inset-0 origin-left bg-[#175C8B]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* iPhone Titanium Bezel */}
          <div className="relative w-full max-w-[286px] rounded-[44px] bg-[#0B1824] p-[10px] shadow-[0_26px_60px_-14px_rgba(0,38,60,0.42),0_0_0_1px_rgba(255,255,255,0.12)_inset]">
            {/* Subtle Dynamic Island */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[18px] left-1/2 z-20 h-[18px] w-[76px] -translate-x-1/2 rounded-full bg-[#060D14]"
            />

            {/* Full App Screen Viewport */}
            <div className="relative aspect-[720/1565] w-full overflow-hidden rounded-[34px] bg-[#081520]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeScreen.id}
                  initial={reduceMotion ? false : { opacity: 0, scale: 1.015 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduceMotion ? undefined : { opacity: 0, scale: 0.99 }}
                  transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={activeScreen.src}
                    width={activeScreen.width}
                    height={activeScreen.height}
                    alt={activeScreen.alt}
                    unoptimized
                    priority
                    className="h-full w-full object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Simple Playback Controls */}
          <div className="mt-4 flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous screen"
              onClick={() => goTo(activeIndex - 1, false)}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-primary/12 bg-white text-primary transition hover:bg-primary/6"
            >
              <svg viewBox="0 0 20 20" fill="none" className="size-4" aria-hidden="true">
                <path d="M12.5 15L7.5 10L12.5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => {
                setIsPlaying((p) => !p);
                setProgressKey((k) => k + 1);
              }}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-primary/12 bg-white px-4 text-xs font-semibold text-primary transition hover:bg-primary/6"
            >
              {isPlaying ? (
                <>
                  <svg viewBox="0 0 16 16" fill="currentColor" className="size-3" aria-hidden="true">
                    <rect x="3.5" y="2.5" width="3" height="11" rx="1" />
                    <rect x="9.5" y="2.5" width="3" height="11" rx="1" />
                  </svg>
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <svg viewBox="0 0 16 16" fill="currentColor" className="size-3" aria-hidden="true">
                    <path d="M4.5 2.8a.8.8 0 0 1 1.2-.68l7.5 4.7a.8.8 0 0 1 0 1.36l-7.5 4.7A.8.8 0 0 1 4.5 12.2V2.8Z" />
                  </svg>
                  <span>Play</span>
                </>
              )}
            </button>

            <button
              type="button"
              aria-label="Next screen"
              onClick={() => goTo(activeIndex + 1, false)}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-primary/12 bg-white text-primary transition hover:bg-primary/6"
            >
              <svg viewBox="0 0 20 20" fill="none" className="size-4" aria-hidden="true">
                <path d="M7.5 5L12.5 10L7.5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>

        {/* Right: Simple Plain-English 6-Step Ranger Guide */}
        <div className="flex flex-col gap-2">
          {appWalkthroughScreens.map((screen, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={screen.id}
                type="button"
                onClick={() => goTo(idx, false)}
                className={`group flex w-full cursor-pointer items-start gap-3.5 rounded-2xl border p-3.5 text-left transition-all ${
                  isActive
                    ? "border-[#175C8B]/25 bg-[#eef5fb] shadow-[0_6px_20px_-10px_rgba(0,38,60,0.18)]"
                    : "border-transparent bg-transparent hover:bg-primary/[0.04]"
                }`}
              >
                <span
                  className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-detail text-xs font-bold transition-colors ${
                    isActive
                      ? "bg-primary text-white"
                      : "bg-primary/8 text-secondary group-hover:bg-primary/14"
                  }`}
                >
                  {screen.step}
                </span>
                <div className="min-w-0">
                  <div className={`font-body text-[15px] font-semibold leading-snug ${isActive ? "text-primary" : "text-primary/80"}`}>
                    {screen.title}
                  </div>
                  <p className={`mt-1 font-body text-[13.5px] leading-relaxed ${isActive ? "text-secondary" : "text-secondary/75"}`}>
                    {screen.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </dialog>
  );
}
