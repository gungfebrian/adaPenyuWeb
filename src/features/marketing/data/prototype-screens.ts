/** iOS app screenshots shared by the desktop fan, mobile carousel, and modal gallery. */
export const prototypeScreens = [
  {
    name: "app-photo",
    src: "/images/marketing/app-photo.webp",
    width: 378,
    height: 780,
    title: "Photograph",
    alt: "Guided facial-pattern capture screen in the AdaPenyu iOS app",
    position: "relative mt-[3.5%] w-[29%]",
  },
  {
    name: "app-catalogue",
    src: "/images/marketing/app-catalogue.webp",
    width: 378,
    height: 780,
    title: "Shared catalogue",
    alt: "Sea Turtle Group shared catalogue in the AdaPenyu iOS app",
    position: "relative w-[33.5%]",
  },
  {
    name: "app-record",
    src: "/images/marketing/app-record.webp",
    width: 378,
    height: 780,
    title: "Turtle record",
    alt: "Individual turtle profile and body condition history in the AdaPenyu iOS app",
    position: "relative mt-[3.5%] w-[29%]",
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
