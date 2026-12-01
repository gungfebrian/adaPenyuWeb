import { OceanBubbles } from "../components/ocean-artwork";
import { MacShowcase } from "../components/mac-showcase";

export function MacAppSection() {
  return (
    <section
      id="mac-app"
      data-motion-section
      aria-labelledby="mac-app-title"
      className="relative px-[var(--page-gutter)] pt-6 pb-16 text-primary md:pt-[2.5cqw] md:pb-[5cqw]"
    >
      <OceanBubbles className="top-[18%] -left-10 opacity-30 md:left-[1.5%]" />
      <OceanBubbles className="-right-10 bottom-[16%] -scale-x-100 opacity-30 md:right-[1.5%]" />

      <div className="relative mx-auto w-full max-w-[1352px]">
        <div data-reveal className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 font-detail text-sm font-semibold text-secondary md:text-base">
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="size-4">
              <rect x="3" y="4" width="14" height="9.5" rx="1.6" stroke="currentColor" strokeWidth="1.7" />
              <path d="M1.75 15.5H18.25" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
            <span>Mac app</span>
          </p>
          <h2
            id="mac-app-title"
            className="mt-2.5 font-display text-[clamp(28px,3.6vw,46px)] leading-[1.18] font-medium tracking-[-0.02em] text-primary"
          >
            Built for marine scientists
          </h2>
          <p className="mx-auto mt-3 max-w-[50ch] font-body text-base leading-relaxed text-secondary md:text-lg">
            Explore coastal density with H3 hex grids, track population trends, and export verified sighting records.
          </p>
        </div>

        <MacShowcase />
      </div>
    </section>
  );
}
