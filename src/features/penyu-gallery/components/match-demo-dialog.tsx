"use client";
/* eslint-disable @next/next/no-img-element -- direct fast WebP comparison inside interactive demo dialog */

import { useEffect, useMemo, useRef, useState } from "react";
import type { GalleryTurtle } from "../types";

export interface MatchDemoRound {
  target: GalleryTurtle;
  candidates: GalleryTurtle[];
  earlyYear: number;
  earlyPhoto: string;
  earlyPo: number | null;
  lateYear: number;
  latePhoto: string;
  latePo: number | null;
}

function buildDemoRounds(
  turtles: GalleryTurtle[],
  preferredTurtleId?: string,
): MatchDemoRound[] {
  const multiYear = turtles.filter(
    (t) =>
      t.sightings.length >= 2 &&
      Boolean(t.sightings[0]?.photos.left?.path) &&
      Boolean(t.sightings[t.sightings.length - 1]?.photos.left?.path),
  );

  const pool = multiYear.length >= 3 ? multiYear : turtles;
  // Prioritize memorable turtles with dramatic year spans for instant demo clarity
  const curatedOrder = [
    "green-calvin",
    "green-louisiane",
    "green-oma",
    "green-adelotte",
    "green-song",
    "green-benjamin",
    "green-xavier",
    "green-enzo",
  ];

  const ordered: GalleryTurtle[] = [];
  if (preferredTurtleId) {
    const first = pool.find((t) => t.id === preferredTurtleId);
    if (first) ordered.push(first);
  }
  for (const id of curatedOrder) {
    const match = pool.find((t) => t.id === id);
    if (match && !ordered.some((o) => o.id === match.id)) {
      ordered.push(match);
    }
  }
  for (const item of pool) {
    if (!ordered.some((o) => o.id === item.id)) {
      ordered.push(item);
    }
  }

  return ordered.slice(0, 12).map((target, roundIdx) => {
    const earliest = target.sightings[target.sightings.length - 1] ?? target.sightings[0];
    const latest = target.sightings[0];
    const earlyPhoto = earliest?.photos.left?.path ?? target.primaryPhoto;
    const latePhoto = latest?.photos.left?.path ?? target.primaryPhoto;

    // Pick 2 distinct non-matching distractors with different visual indices deterministically
    const distractors: GalleryTurtle[] = [];
    const targetIdx = pool.findIndex((t) => t.id === target.id);
    for (let offset = 1; distractors.length < 2 && offset < pool.length; offset++) {
      const cand = pool[(targetIdx + offset * 7 + roundIdx * 3) % pool.length];
      if (
        cand &&
        cand.id !== target.id &&
        !distractors.some((d) => d.id === cand.id)
      ) {
        distractors.push(cand);
      }
    }

    // Rotate answer slot across Left / Middle / Right evenly
    const slot = (roundIdx + 1) % 3;
    const candidates = [...distractors];
    candidates.splice(slot, 0, target);

    return {
      target,
      candidates,
      earlyYear: earliest?.year ?? target.firstYear,
      earlyPhoto,
      earlyPo: earliest?.photos.left?.po ?? null,
      lateYear: latest?.year ?? target.lastYear,
      latePhoto,
      latePo: latest?.photos.left?.po ?? null,
    };
  });
}

export interface MatchDemoDialogProps {
  open: boolean;
  initialTurtleId?: string;
  turtles: GalleryTurtle[];
  onClose: () => void;
  onInspectTurtle: (turtleId: string) => void;
}

/**
 * Interactive "Spot the Match" Challenge for live demos and outreach:
 * Lets guests match an earlier sighting photo against real Réunion individuals
 * using their post-ocular facial scale patterns.
 */
export function MatchDemoDialog({
  open,
  initialTurtleId,
  turtles,
  onClose,
  onInspectTurtle,
}: MatchDemoDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const rounds = useMemo(
    () => buildDemoRounds(turtles, initialTurtleId),
    [turtles, initialTurtleId],
  );
  const [roundIdx, setRoundIdx] = useState(0);
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [solvedCount, setSolvedCount] = useState(0);
  const [attemptsOnRound, setAttemptsOnRound] = useState(0);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (!dialog.open) dialog.showModal();
    closeBtnRef.current?.focus({ preventScroll: true });
    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const currentRound = rounds[roundIdx % Math.max(1, rounds.length)];
  const isMatched = pickedId !== null && pickedId === currentRound?.target.id;

  function handlePickCandidate(candidateId: string) {
    if (!currentRound || isMatched) return;
    setPickedId(candidateId);
    setAttemptsOnRound((n) => n + 1);
    if (candidateId === currentRound.target.id && attemptsOnRound === 0) {
      setSolvedCount((c) => c + 1);
    }
  }

  function handleNextRound() {
    setRoundIdx((i) => (i + 1) % Math.max(1, rounds.length));
    setPickedId(null);
    setAttemptsOnRound(0);
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="match-demo-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 m-auto max-h-[calc(100dvh_-_2rem)] w-[calc(100%_-_2rem)] max-w-[980px] overflow-y-auto overscroll-contain rounded-[28px] border border-[#A2C9E2]/25 bg-[#00263C] p-0 text-[#FFF7F7] shadow-[0_28px_100px_rgba(0,12,24,0.75)] backdrop:bg-[#001422]/75 backdrop:backdrop-blur-sm"
    >
      {currentRound && (
        <div className="p-5 sm:p-8">
          <header className="flex flex-wrap items-start justify-between gap-4 border-b border-white/12 pb-5">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EF765F] px-3 py-0.5 font-detail text-[11px] font-bold uppercase tracking-wider text-white">
                  Spot the Match Demo
                </span>
                <span className="font-detail text-xs font-semibold text-[#A2C9E2]">
                  Challenge {(roundIdx % rounds.length) + 1} of {rounds.length}
                  {solvedCount > 0 ? ` · ${solvedCount} first-try match${solvedCount > 1 ? "es" : ""}` : ""}
                </span>
              </div>
              <h2
                id="match-demo-title"
                className="mt-2 font-display text-2xl font-bold text-[#FFF7F7] sm:text-3xl"
              >
                Can you find this same turtle {currentRound.lateYear - currentRound.earlyYear || 1} years later?
              </h2>
              <p className="mt-1 font-detail text-sm text-[#A2C9E2]">
                Look closely at the mosaic of scales right behind the eye — they stay identical for life.
              </p>
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close match demo"
              className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-white/15 bg-[#0B253A] text-white transition hover:bg-[#133045] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A2C9E2]"
            >
              ×
            </button>
          </header>

          <div className="mt-6 grid items-start gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            {/* Left: Earlier Field Photo */}
            <div className="rounded-[24px] border border-white/15 bg-[#0B253A] p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <span className="font-detail text-xs font-semibold uppercase tracking-wider text-[#A2C9E2]">
                  Field Photo · {currentRound.earlyYear}
                </span>
                {currentRound.earlyPo !== null && (
                  <span className="rounded-full bg-[#133045] px-2.5 py-0.5 font-detail text-xs font-bold text-[#DCEEE7]">
                    PO {currentRound.earlyPo} Scales
                  </span>
                )}
              </div>

              <div className="relative mt-3 aspect-[5/4] overflow-hidden rounded-[18px] bg-[#061B28] ring-1 ring-white/15">
                <img
                  src={currentRound.earlyPhoto}
                  alt={`Field observation photographed in ${currentRound.earlyYear}`}
                  className="h-full w-full object-cover"
                />
                {/* Subtle Non-Obstructive Corner Reticle on Scale Region */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[18%] right-[16%] h-[48%] w-[46%] rounded-2xl border-2 border-dashed border-[#EF765F]/85 shadow-[0_0_0_9999px_rgba(0,22,36,0.14)]"
                />
              </div>

              <p className="mt-3 font-detail text-xs leading-relaxed text-[#A2C9E2]/90">
                Compare the post-ocular scales inside the dashed region against the three {currentRound.lateYear} candidates on the right.
              </p>
            </div>

            {/* Right: 3 Candidate Matches */}
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {currentRound.candidates.map((cand) => {
                  const candPhoto =
                    cand.sightings[0]?.photos.left?.path ?? cand.primaryPhoto;
                  const candYear = cand.sightings[0]?.year ?? cand.lastYear;
                  const pickedThis = pickedId === cand.id;
                  const candIsTarget = cand.id === currentRound.target.id;

                  let cardBorder = "border-white/15 bg-[#0B253A] hover:border-[#4A90CD]";
                  if (pickedThis && candIsTarget) {
                    cardBorder = "border-[#DCEEE7] bg-[#133045] ring-2 ring-[#DCEEE7]/70";
                  } else if (pickedThis && !candIsTarget) {
                    cardBorder = "border-[#EF765F] bg-[#301E28]";
                  } else if (isMatched && candIsTarget) {
                    cardBorder = "border-[#DCEEE7] bg-[#133045]";
                  }

                  return (
                    <button
                      key={cand.id}
                      type="button"
                      onClick={() => handlePickCandidate(cand.id)}
                      className={`group flex cursor-pointer flex-col overflow-hidden rounded-[20px] border-2 p-2.5 text-left transition ${cardBorder}`}
                    >
                      <div className="relative aspect-[5/4] w-full overflow-hidden rounded-[12px] bg-[#061B28]">
                        <img
                          src={candPhoto}
                          alt={`Candidate turtle ${cand.name}`}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                        />
                        <span className="absolute top-2 left-2 rounded-full bg-[#00263C]/85 px-2 py-0.5 font-detail text-[10px] font-bold text-[#F7F4EA]">
                          {candYear}
                        </span>
                      </div>
                      <div className="mt-2.5 flex items-center justify-between px-1">
                        <span className="font-body text-sm font-bold text-[#FFF7F7]">
                          {cand.name}
                        </span>
                        <span className="font-detail text-[11px] font-semibold text-[#A2C9E2]">
                          PO {cand.sightings[0]?.photos.left?.po ?? "—"}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Instant Verification Feedback Banner */}
              {pickedId && (
                <div
                  className={`rounded-[20px] border p-4 ${
                    isMatched
                      ? "border-[#DCEEE7]/40 bg-[#133045]"
                      : "border-[#EF765F]/50 bg-[#1D2434]"
                  }`}
                >
                  {isMatched ? (
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <p className="font-display text-lg font-bold text-[#DCEEE7]">
                          Match Confirmed! It’s {currentRound.target.name} ({currentRound.earlyYear} → {currentRound.lateYear})
                        </p>
                        <p className="mt-1 font-detail text-xs text-[#A2C9E2]">
                          Matched across {currentRound.lateYear - currentRound.earlyYear} years by its unique facial scale fingerprint.
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2.5">
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onInspectTurtle(currentRound.target.id);
                          }}
                          className="min-h-10 cursor-pointer rounded-full border border-white/25 bg-white/10 px-4 font-body text-xs font-bold text-white transition hover:bg-white/20"
                        >
                          Compare Full Years
                        </button>
                        <button
                          type="button"
                          onClick={handleNextRound}
                          className="min-h-10 cursor-pointer rounded-full bg-[#EF765F] px-5 font-body text-xs font-bold text-white transition hover:brightness-105"
                        >
                          Next Match →
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="font-detail text-sm font-medium text-[#F7F4EA]">
                      Not quite — compare the row of large scales directly behind the eye and try another candidate!
                    </p>
                  )}
                </div>
              )}

              {!pickedId && (
                <div className="flex items-center justify-between rounded-[18px] border border-white/10 bg-[#0B253A]/70 px-4 py-3">
                  <p className="font-detail text-xs text-[#A2C9E2]">
                    Tap one of the 3 candidates above to test your eye.
                  </p>
                  <button
                    type="button"
                    onClick={handleNextRound}
                    className="cursor-pointer font-detail text-xs font-semibold text-[#F7F4EA] underline underline-offset-4 hover:text-white"
                  >
                    Skip →
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
