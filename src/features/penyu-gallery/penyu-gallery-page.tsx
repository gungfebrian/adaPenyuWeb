import { MarketingFooter } from "@/features/marketing/sections/community-section";
import { GalleryHero } from "./components/gallery-hero";
import { PenyuCatalog } from "./components/penyu-catalog";
import turtlesData from "./data/turtles.json";
import type { GalleryTurtle } from "./types";

export function PenyuGalleryPage() {
  const turtles = turtlesData as GalleryTurtle[];
  const photoCount = turtles.reduce(
    (total, turtle) => total + turtle.sightings.reduce(
      (count, sighting) => count + Object.keys(sighting.photos).length, 0,
    ), 0,
  );
  const firstYear = Math.min(...turtles.map((turtle) => turtle.firstYear));
  const lastYear = Math.max(...turtles.map((turtle) => turtle.lastYear));

  return (
    <main id="main-content" tabIndex={-1} className="bg-paper text-primary outline-none">
      <GalleryHero
        turtleCount={turtles.length}
        photoCount={photoCount}
        firstYear={firstYear}
        lastYear={lastYear}
      />

      <PenyuCatalog turtles={turtles} />

      <aside
        id="gallery-photo-credits"
        aria-labelledby="gallery-credits-heading"
        className="scroll-mt-28 bg-paper px-[var(--page-gutter)] pt-4 pb-16 sm:pb-20"
      >
        <div className="mx-auto grid w-full max-w-[1352px] gap-4 rounded-[24px] bg-surface px-6 py-7 sm:grid-cols-[0.85fr_1.5fr] sm:gap-10 sm:rounded-[28px] sm:px-9 sm:py-8">
          <div>
            <p className="font-detail text-sm font-medium text-secondary">Photo credits</p>
            <h2
              id="gallery-credits-heading"
              className="mt-1.5 font-display text-2xl font-medium text-primary"
            >
              Behind the photographs
            </h2>
          </div>
          <div className="max-w-2xl font-detail text-sm leading-relaxed text-secondary">
            <p>
              This selection of {turtles.length} green sea turtle profiles and {photoCount} photographs
              comes from ReunionTurtles, shared by WildlifeDatasets on Kaggle. Photographs © Kelonia,
              Réunion. The dataset lists Claire Jean as the owner’s contact. Photo use is subject to
              the dataset’s usage terms.
            </p>
            <a
              href="https://www.kaggle.com/datasets/wildlifedatasets/reunionturtles"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-11 items-center gap-1.5 rounded-sm font-body text-sm font-semibold text-primary underline decoration-primary/35 underline-offset-4 transition-colors hover:text-secondary hover:decoration-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
            >
              Dataset &amp; usage terms <span aria-hidden="true">↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </aside>

      <MarketingFooter homeHref="/" />
    </main>
  );
}
