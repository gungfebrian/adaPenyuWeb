/** iPhone app screenshots for field rangers shared by the desktop fan and mobile carousel. */
export const prototypeScreens = [
  {
    name: "app-camera",
    src: "/images/marketing/app-camera.webp",
    width: 675,
    height: 1380,
    title: "Field capture",
    alt: "Guided facial-pattern capture screen in the AdaPenyu iPhone app",
    position: "relative mt-[3.5%] w-[29%]",
  },
  {
    name: "app-map",
    src: "/images/marketing/app-map.webp",
    width: 675,
    height: 1380,
    title: "Sightings map",
    alt: "Coastal turtle sightings map across Bali beaches in the AdaPenyu iPhone app",
    position: "relative w-[33.5%]",
  },
  {
    name: "app-match",
    src: "/images/marketing/app-match.webp",
    width: 675,
    height: 1380,
    title: "Pattern match",
    alt: "Possible facial pattern matches showing a 94 percent match for Benjamin in the AdaPenyu iPhone app",
    position: "relative mt-[3.5%] w-[29%]",
  },
] as const;

export interface MacShowcaseScreen {
  id: string;
  label: string;
  src: string;
  width: number;
  height: number;
  caption: string;
  alt: string;
}

/** Curated Mac app views built for marine scientists and research teams. */
export const macShowcaseScreens: readonly MacShowcaseScreen[] = [
  {
    id: "h3-map",
    label: "H3 Grid",
    src: "/images/marketing/mac-h3-map.webp",
    width: 1600,
    height: 973,
    caption: "Aggregate coastal sightings into H3 hexagons to spot feeding and nesting hotspots.",
    alt: "AdaPenyu Mac app showing an H3 hexagonal density map of sea turtle sightings around Bali",
  },
  {
    id: "overview",
    label: "Overview",
    src: "/images/marketing/mac-overview.webp",
    width: 1600,
    height: 973,
    caption: "Track unique individuals, seasonal sighting trends, and export verified records.",
    alt: "AdaPenyu Mac app overview dashboard with 457 observed turtles, 2,033 confirmed sightings, trend chart, and data export controls",
  },
  {
    id: "global-map",
    label: "Global Map",
    src: "/images/marketing/mac-global-map.webp",
    width: 1600,
    height: 973,
    caption: "Follow clustered sighting records across partner regions and conservation networks.",
    alt: "AdaPenyu Mac app global sightings map with clustered encounters across 28 countries",
  },
] as const;

export interface WalkthroughScreen {
  id: string;
  step: string;
  src: string;
  width: number;
  height: number;
  title: string;
  description: string;
  alt: string;
}

/** Full 6-screen iOS ranger walkthrough shown inside the interactive Hero phone preview. */
export const appWalkthroughScreens: readonly WalkthroughScreen[] = [
  {
    id: "capture",
    step: "01",
    src: "/images/marketing/walkthrough/01-capture.webp",
    width: 720,
    height: 1565,
    title: "Take a face photo",
    description: "Rangers snap the left and right side of the turtle’s face using the dashed guide.",
    alt: "AdaPenyu guided camera screen framing the right side of a sea turtle's face",
  },
  {
    id: "matches",
    step: "02",
    src: "/images/marketing/walkthrough/02-possible-matches.webp",
    width: 720,
    height: 1565,
    title: "See close matches",
    description: "The app checks past sightings and suggests likely matches, like Calvin (92%).",
    alt: "AdaPenyu possible matches screen showing a 92% match with Calvin",
  },
  {
    id: "compare",
    step: "03",
    src: "/images/marketing/walkthrough/03-compare-pattern.webp",
    width: 720,
    height: 1565,
    title: "Check the scales",
    description: "Rangers check the numbered cheek scales side by side to be sure it’s the same turtle.",
    alt: "AdaPenyu scale comparison screen matching numbered facial scales against Calvin #101",
  },
  {
    id: "condition",
    step: "04",
    src: "/images/marketing/walkthrough/04-body-condition.webp",
    width: 720,
    height: 1565,
    title: "Log body condition",
    description: "Tap the shell or flipper to record injuries, barnacles, or recovery notes.",
    alt: "AdaPenyu body condition screen showing Miti with mapped injury pins on shell and flipper",
  },
  {
    id: "catalogue",
    step: "05",
    src: "/images/marketing/walkthrough/05-turtle-list.webp",
    width: 720,
    height: 1565,
    title: "Shared turtle list",
    description: "Every named turtle stays in one team list so rangers don’t count the same one twice.",
    alt: "AdaPenyu shared turtle list showing Taho, Chewie, Calvin, and Leo across Bali beaches",
  },
  {
    id: "map",
    step: "06",
    src: "/images/marketing/walkthrough/06-dashboard-map.webp",
    width: 720,
    height: 1565,
    title: "Spot sightings on the map",
    description: "See recent turtle sightings across Bali beaches like Kuta, Sanur, and Nusa Dua.",
    alt: "AdaPenyu Bali sightings map showing recent turtle sightings near Kuta and Nusa Dua",
  },
] as const;
