"use client";
/* eslint-disable @next/next/no-img-element -- preserve direct WebP specimen photos inside interactive hero strip cards */

import { useState } from "react";
import { FigmaImage } from "@/features/marketing/components/figma-image";
import reefElements from "../../../../public/images/Screen/detached-ocean-elements/positions.json";

export const GALLERY_OPEN_TURTLE_EVENT = "penyu-gallery:open-turtle";
export const GALLERY_OPEN_MATCH_DEMO_EVENT = "penyu-gallery:open-match-demo";

export function dispatchOpenTurtle(turtleId: string) {
  window.dispatchEvent(
    new CustomEvent<{ turtleId: string }>(GALLERY_OPEN_TURTLE_EVENT, {
      detail: { turtleId },
    }),
  );
}

export function dispatchOpenMatchDemo(turtleId?: string) {
  window.dispatchEvent(
    new CustomEvent<{ turtleId?: string }>(GALLERY_OPEN_MATCH_DEMO_EVENT, {
      detail: { turtleId },
    }),
  );
}

const ASSET_ROOT = "/images/Screen/detached-ocean-elements";
const OMITTED_HERO_ELEMENTS = new Set([9, 10, 11, 20, 22, 23, 24, 25]);

function ReefLayerSvg({
  from,
  to,
  sway = false,
}: {
  from: number;
  to: number;
  sway?: boolean;
}) {
  const selection = reefElements.filter(
    (el) =>
      el.collection === "01-ocean-reef" &&
      el.layerOrder >= from &&
      el.layerOrder <= to &&
      !OMITTED_HERO_ELEMENTS.has(el.layerOrder),
  );
  if (!selection.length) return null;

  return (
    <svg
      viewBox={selection[0].originalViewBox}
      preserveAspectRatio="none"
      className="h-full w-full overflow-visible"
    >
      {selection.map((el) => {
        const { x, y, width, height } = el.bounds;
        const isPlant =
          sway && (el.label === "left seaweed" || el.label === "right coral");
        const isFrontWave = el.layerOrder === 13;
        const isForegroundWave = el.layerOrder === 12;

        const href = isFrontWave
          ? "/images/marketing/hero-frontmost-wave.svg"
          : isForegroundWave
            ? "/images/marketing/hero-foreground-wave.svg"
            : `${ASSET_ROOT}/${el.file}`;

        return (
          <g
            key={el.file}
            className={isPlant ? "gallery-reef-sway" : undefined}
            style={
              isPlant
                ? ({
                    "--sway-dur": `${3.8 + (el.layerOrder % 4) * 0.6}s`,
                    "--sway-delay": `${-(el.layerOrder % 5) * 0.7}s`,
                  } as React.CSSProperties)
                : undefined
            }
          >
            <image
              href={href}
              x={x}
              y={y - (isFrontWave ? 6 : 0)}
              width={width}
              height={height + (isFrontWave || isForegroundWave ? 90 : 0)}
              preserveAspectRatio="none"
            />
          </g>
        );
      })}
    </svg>
  );
}

function AmbientBubbles({ className = "" }: { className?: string }) {
  const selection = reefElements.filter((el) => el.collection === "06-bubbles");
  if (!selection.length) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute h-[200px] w-[130px] opacity-65 sm:h-[260px] sm:w-[170px] ${className}`}
    >
      <svg
        viewBox={selection[0].originalViewBox}
        preserveAspectRatio="none"
        className="h-full w-full overflow-visible"
      >
        {selection.map((el) => (
          <g
            key={el.file}
            className="gallery-bubble-rise"
            style={
              {
                "--bubble-dur": `${5.4 + el.layerOrder * 0.4}s`,
                "--bubble-delay": `${-(el.layerOrder * 0.85)}s`,
              } as React.CSSProperties
            }
          >
            <image
              href={`${ASSET_ROOT}/${el.file}`}
              x={el.bounds.x}
              y={el.bounds.y}
              width={el.bounds.width}
              height={el.bounds.height}
              preserveAspectRatio="none"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}

type HoveredCard = "center" | "left" | "right" | null;

export interface GalleryHeroProps {
  turtleCount: number;
  photoCount: number;
  firstYear: number;
  lastYear: number;
}

/**
 * Deep-Ocean Gallery Hero for the AdaPenyu Penyu Gallery:
 * - Adaptive dark theme (`data-header-theme="dark"`) turns floating header crisp white cleanly.
 * - Left: Coral CTA + 1-click "Spot the Match Demo" trigger + concise Réunion summary.
 * - Right: Fanned AdaPenyu specimen strips ("Same turtle, years apart!") with curved coral arrow.
 */
export function GalleryHero({
  turtleCount,
  photoCount,
  firstYear,
  lastYear,
}: GalleryHeroProps) {
  const [hoveredCard, setHoveredCard] = useState<HoveredCard>(null);

  const activePrompt: [string, string] = (() => {
    if (hoveredCard === "left") return ["Louisiane", "12 years apart"];
    if (hoveredCard === "center") return ["Calvin", "7 years apart"];
    if (hoveredCard === "right") return ["Song", "11 years apart"];
    return ["Same turtle,", "years apart!"];
  })();

  const arrowTarget = hoveredCard ?? "center";
  const arrowSpec =
    arrowTarget === "left"
      ? {
          shaft: "M 132 82 C 126 112, 108 128, 92 142",
          head: "M 94 121 L 89 144 L 112 139",
        }
      : arrowTarget === "right"
        ? {
            shaft: "M 192 48 C 340 -8, 550 -2, 646 126",
            head: "M 624 120 L 648 129 L 645 104",
          }
        : {
            shaft: "M 190 52 C 254 10, 322 24, 362 124",
            head: "M 341 115 L 364 127 L 365 102",
          };

  return (
    <section
      id="gallery-hero"
      data-header-theme="dark"
      aria-labelledby="penyu-gallery-title"
      className="relative isolate w-full overflow-hidden bg-[#00263C] px-[var(--page-gutter)] pt-24 pb-32 text-[#FFF7F7] sm:pt-28 sm:pb-40 lg:pt-32 lg:pb-44 min-[1512px]:left-1/2 min-[1512px]:w-screen min-[1512px]:-translate-x-1/2"
    >
      {/* Subtle AdaPenyu Organic Waves on Deep Ocean Navy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <img
          src="/images/marketing/hero-pattern.svg"
          alt=""
          className="h-full w-full object-cover opacity-[0.14] brightness-0 invert mix-blend-screen"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 68% 60% at 68% 48%, rgba(74, 144, 205, 0.26) 0%, rgba(0, 38, 60, 0) 72%)",
          }}
        />
      </div>

      {/* Rising Bubbles + Multi-Layer Ocean Reef */}
      <AmbientBubbles className="bottom-24 left-[3%] sm:left-[7%]" />
      <AmbientBubbles className="right-[3%] bottom-28 -scale-x-100 sm:right-[7%] sm:bottom-34" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-px h-[155px] opacity-85 sm:h-[200px] md:h-[235px]"
      >
        <div className="absolute inset-0">
          <ReefLayerSvg from={1} to={3} />
        </div>
        <div className="absolute inset-0">
          <ReefLayerSvg from={4} to={11} />
        </div>
        <div className="absolute inset-0">
          <ReefLayerSvg from={12} to={12} />
        </div>
        <div className="absolute inset-0">
          <ReefLayerSvg from={14} to={25} sway />
        </div>
        <div className="absolute inset-0">
          <ReefLayerSvg from={13} to={13} />
        </div>
      </div>

      {/* Main Two-Column Hero Stage */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1352px] grid-cols-12 items-center gap-8 lg:gap-12">
        {/* Left Column: Official White AdaPenyu Logo + Display Headline + Clean CTAs */}
        <div className="col-span-12 min-w-0 flex flex-col items-start md:col-span-5">
          <div className="mb-5">
            <img
              src="/images/marketing/turtle-mark-white.png"
              alt="AdaPenyu"
              className="gallery-float-slow h-14 w-14 object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.4)] sm:h-16 sm:w-16"
            />
          </div>

          <h1
            id="penyu-gallery-title"
            className="font-display text-[clamp(2.35rem,4.3vw,3.9rem)] leading-[1.06] font-bold tracking-[-0.02em] text-[#FFF7F7]"
          >
            Every face has
            <br />
            its own story
          </h1>

          <p className="mt-5 max-w-full font-body text-[15px] leading-relaxed text-[#A2C9E2] sm:max-w-[38ch] sm:text-lg">
            {turtleCount} green sea turtles from Réunion ({firstYear}–{lastYear}), photographed across {photoCount} facial profiles.
          </p>

          <div className="mt-8 flex w-full flex-wrap items-center gap-3.5">
            <a
              href="#penyu-catalog"
              className="group inline-flex min-h-[56px] items-center gap-2.5 rounded-full bg-[#EF765F] px-8 py-3 font-display text-base font-bold text-white shadow-[0_18px_36px_-10px_rgba(239,118,95,0.65)] transition hover:brightness-105 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A2C9E2] sm:min-h-[60px] sm:text-lg"
            >
              <span>Explore {turtleCount} Turtles</span>
              <svg
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
                className="size-[18px] shrink-0 transition-transform duration-200 group-hover:translate-y-0.5"
              >
                <path
                  d="M10 4v12m0 0-4.5-4.5M10 16l4.5-4.5"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>

            <button
              type="button"
              onClick={() => dispatchOpenMatchDemo("green-calvin")}
              className="inline-flex min-h-[56px] cursor-pointer items-center rounded-full border-2 border-[#A2C9E2]/35 bg-[#0B253A]/85 px-7 py-3 font-display text-base font-bold text-[#F7F4EA] shadow-[0_14px_30px_-10px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all hover:border-[#EF765F] hover:bg-[#133045] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A2C9E2] sm:min-h-[60px]"
            >
              <span>Spot the Match</span>
            </button>
          </div>
        </div>

        {/* Right Column: Playful Callout + Curved Coral Arrow + Interactive Fanned Turtle Strips */}
        <div className="relative col-span-12 min-w-0 flex items-center justify-center md:col-span-7">
          <div className="relative flex h-[340px] w-full max-w-[350px] items-center justify-center pt-14 sm:h-[480px] sm:max-w-[740px] sm:pt-16 lg:h-[510px]">
            {/* Hand-Lettered Callout */}
            <div className="pointer-events-none absolute top-[1%] left-[1%] z-40 sm:left-[-1%]">
              <div className="gallery-callout-bob relative">
                {hoveredCard === null && (
                  <svg
                    viewBox="0 0 56 26"
                    fill="none"
                    aria-hidden="true"
                    className="absolute -top-5 left-1 h-4 w-9 overflow-visible sm:-top-6 sm:h-5 sm:w-11"
                  >
                    <g stroke="#F7F4EA" strokeWidth="2.8" strokeLinecap="round">
                      <path d="M 14 20 L 8 11" />
                      <path d="M 27 16 L 27 4" />
                      <path d="M 40 20 L 47 12" />
                    </g>
                  </svg>
                )}
                <div
                  key={arrowTarget}
                  className="text-left font-display font-bold leading-[1.06] tracking-tight"
                  style={{ textShadow: "0 6px 20px rgba(0, 20, 34, 0.72)" }}
                >
                  <span className="block whitespace-nowrap text-[17px] text-[#F7F4EA] sm:text-[25px]">
                    {activePrompt[0]}
                  </span>
                  <span className="block whitespace-nowrap text-[19px] text-[#A2C9E2] sm:text-[28px]">
                    {activePrompt[1]}
                  </span>
                </div>
              </div>
            </div>

            {/* Dynamic Curved Coral Arrow Retargeting Hovered Card */}
            <svg
              viewBox="0 0 760 210"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-40 hidden h-[195px] w-full overflow-visible sm:block"
              style={{ filter: "drop-shadow(0 6px 14px rgba(0, 18, 32, 0.5))" }}
            >
              <g key={arrowTarget}>
                <path
                  d={arrowSpec.shaft}
                  stroke="#EF765F"
                  strokeWidth="4.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="gallery-arrow-draw"
                />
                <path
                  d={arrowSpec.head}
                  stroke="#EF765F"
                  strokeWidth="4.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="gallery-arrow-draw"
                />
              </g>
            </svg>

            {/* Back-Left Tilted White Resighting Strip: Louisiane (2011 & 2023 — 12 Years Apart!) */}
            <button
              type="button"
              onMouseEnter={() => setHoveredCard("left")}
              onMouseLeave={() => setHoveredCard(null)}
              onClick={() => dispatchOpenTurtle("green-louisiane")}
              aria-label="Inspect Louisiane — spotted in 2011 and 2023 (12 years apart)"
              className="group absolute top-[20%] left-[0%] z-10 w-[132px] -rotate-[8deg] cursor-pointer text-left transition-transform duration-300 hover:z-30 hover:scale-[1.06] focus-visible:z-30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EF765F] sm:left-[1%] sm:w-[202px]"
            >
              <div className="gallery-float-reverse rounded-[22px] border border-[#00263C]/10 bg-white p-3 text-[#00263C] shadow-[0_24px_56px_-14px_rgba(0,12,24,0.62)]">
                <p className="text-center font-display text-xs font-bold tracking-tight text-[#00263C] sm:text-sm">
                  Louisiane
                </p>
                <div className="mt-2 flex flex-col gap-2">
                  <div className="relative aspect-[5/4] overflow-hidden rounded-[12px] bg-[#DCEEE7]">
                    <img
                      src="/turtles/Green/Louisiane/2011/Louisiane_2011_L.webp"
                      alt="Louisiane left facial profile in 2011"
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute right-1.5 bottom-1.5 rounded-full bg-[#00263C]/80 px-2 py-0.5 font-detail text-[10px] font-bold text-white backdrop-blur-xs">
                      2011
                    </span>
                  </div>
                  <div className="relative aspect-[5/4] overflow-hidden rounded-[12px] bg-[#DCEEE7]">
                    <img
                      src="/turtles/Green/Louisiane/2023/Louisiane_2023_L.webp"
                      alt="Louisiane left facial profile in 2023"
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute right-1.5 bottom-1.5 rounded-full bg-[#EF765F] px-2 py-0.5 font-detail text-[10px] font-bold text-white shadow-xs">
                      2023
                    </span>
                  </div>
                </div>
                <div className="mt-2.5 flex items-center justify-center">
                  <img
                    src="/images/marketing/wordmark.svg"
                    alt="AdaPenyu"
                    className="h-3.5 w-auto opacity-80"
                  />
                </div>
              </div>
            </button>

            {/* Back-Right Tilted Warm Bali Sand Strip: Song (2012 & 2023 — 11 Years Apart!) */}
            <button
              type="button"
              onMouseEnter={() => setHoveredCard("right")}
              onMouseLeave={() => setHoveredCard(null)}
              onClick={() => dispatchOpenTurtle("green-song")}
              aria-label="Inspect Song — spotted in 2012 and 2023 (11 years apart)"
              className="group absolute top-[21%] right-[0%] z-10 w-[132px] rotate-[7.5deg] cursor-pointer text-left transition-transform duration-300 hover:z-30 hover:scale-[1.06] focus-visible:z-30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EF765F] sm:right-[1%] sm:w-[202px]"
            >
              <div className="gallery-float-reverse rounded-[22px] border border-[#00263C]/12 bg-[#F7F4EA] p-3 text-[#00263C] shadow-[0_24px_56px_-14px_rgba(0,12,24,0.62)]">
                <p className="text-center font-display text-xs font-bold tracking-tight text-[#00263C] sm:text-sm">
                  Song
                </p>
                <div className="mt-2 flex flex-col gap-2">
                  <div className="relative aspect-[5/4] overflow-hidden rounded-[12px] bg-[#E5DEC9]">
                    <img
                      src="/turtles/Green/Song/2012/Song_2012_L.webp"
                      alt="Song left facial profile in 2012"
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute right-1.5 bottom-1.5 rounded-full bg-[#00263C]/80 px-2 py-0.5 font-detail text-[10px] font-bold text-white backdrop-blur-xs">
                      2012
                    </span>
                  </div>
                  <div className="relative aspect-[5/4] overflow-hidden rounded-[12px] bg-[#E5DEC9]">
                    <img
                      src="/turtles/Green/Song/2023/Song_2023_L.webp"
                      alt="Song left facial profile in 2023"
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute right-1.5 bottom-1.5 rounded-full bg-[#EF765F] px-2 py-0.5 font-detail text-[10px] font-bold text-white shadow-xs">
                      2023
                    </span>
                  </div>
                </div>
                <div className="mt-2.5 flex items-center justify-center">
                  <img
                    src="/images/marketing/wordmark.svg"
                    alt="AdaPenyu"
                    className="h-3.5 w-auto opacity-80"
                  />
                </div>
              </div>
            </button>

            {/* Front & Center Hero Ocean-Navy Frame: Calvin (2014 vs 2021) */}
            <button
              type="button"
              onMouseEnter={() => setHoveredCard("center")}
              onMouseLeave={() => setHoveredCard(null)}
              onClick={() => dispatchOpenTurtle("green-calvin")}
              aria-label="Inspect Calvin — spotted in 2014 and 2021 (7 years apart)"
              className="group relative z-20 mt-8 w-[260px] -rotate-[1.2deg] cursor-pointer text-left transition-transform duration-300 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EF765F] sm:mt-10 sm:w-[410px]"
            >
              <div className="gallery-float-slow relative rounded-[24px] border border-white/18 bg-[#133045] p-4 text-white shadow-[0_32px_68px_-14px_rgba(0,10,20,0.75)] sm:rounded-[30px] sm:p-5">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="font-display text-xl font-bold text-[#FFF7F7] sm:text-2xl">
                    Calvin
                  </p>
                  <span className="font-detail text-xs font-semibold text-[#A2C9E2] sm:text-sm">
                    2014 → 2021
                  </span>
                </div>

                <div className="mt-3.5 grid grid-cols-2 gap-3">
                  <div>
                    <div className="relative aspect-[5/4] overflow-hidden rounded-[14px] bg-[#0B253A] ring-1 ring-white/15 sm:rounded-[16px]">
                      <img
                        src="/turtles/Green/Calvin/2014/Calvin_2014_L.webp"
                        alt="Calvin left facial profile photographed in 2014"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <p className="mt-2 font-detail text-xs font-medium text-[#A2C9E2]">
                      2014
                    </p>
                  </div>
                  <div>
                    <div className="relative aspect-[5/4] overflow-hidden rounded-[14px] bg-[#0B253A] ring-1 ring-white/15 sm:rounded-[16px]">
                      <img
                        src="/turtles/Green/Calvin/2021/Calvin_2021_L.webp"
                        alt="Calvin left facial profile photographed in 2021"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <p className="mt-2 font-detail text-xs font-medium text-[#F7F4EA]">
                      2021
                    </p>
                  </div>
                </div>

                <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-white/12 pt-3 pr-20 sm:pr-28">
                  <img
                    src="/images/marketing/footer-wordmark.svg"
                    alt="AdaPenyu"
                    className="h-4 w-auto opacity-95 sm:h-5"
                  />
                  <span className="font-detail text-xs font-semibold text-[#A2C9E2] transition-colors group-hover:text-white">
                    Compare scales →
                  </span>
                </div>
              </div>

              {/* Signature Playful Sea Turtle Mascot Sticker Over Corner */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-5 -bottom-6 z-30 w-28 rotate-6 drop-shadow-[0_14px_24px_rgba(0,0,0,0.48)] sm:-right-9 sm:-bottom-8 sm:w-40"
              >
                <FigmaImage
                  name="banner-turtle"
                  width={437}
                  height={310}
                  loading="eager"
                  className="h-auto w-full"
                />
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
