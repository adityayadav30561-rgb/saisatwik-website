import Problems from "@/components/sap-page/Problems";
import ScreenTour from "@/components/sap-page/ScreenTour";
import Scope from "@/components/sap-page/Scope";
import Approach from "@/components/sap-page/Approach";
import Related from "@/components/sap-page/Related";
import SapFaq from "@/components/sap-page/Faq";
import { ProblemsB, ProblemsC } from "@/components/sap-page/alt/Problems";
import { ScreenTourB, ScreenTourC } from "@/components/sap-page/alt/ScreenTour";
import { ScopeB, ScopeC } from "@/components/sap-page/alt/Scope";
import { ApproachB, ApproachC } from "@/components/sap-page/alt/Approach";
import { RelatedB, RelatedC } from "@/components/sap-page/alt/Related";
import { FaqB as SapFaqB, FaqC as SapFaqC } from "@/components/sap-page/alt/Faq";
import { sapPage } from "@/content/sap-pages";
import SapPageView from "@/components/sap-page/SapPageView";
import IndustryView from "@/components/industry/IndustryView";
import ServiceView from "@/components/service/ServiceView";
import { FAMILIES, servicePage } from "@/content/services";
import { Band as SvcBand, More as SvcMore, Stack as SvcStack } from "@/components/service/Sections";
import { BandB as SvcBandB, BandC as SvcBandC, MoreB as SvcMoreB, MoreC as SvcMoreC, StackB as SvcStackB, StackC as SvcStackC } from "@/components/service/alt/Sections";
import { industryPage } from "@/content/industries";
import HeroA from "@/components/sections/hero/HeroA";
import HeroB from "@/components/sections/hero/HeroB";
import HeroC from "@/components/sections/hero/HeroC";
import SapA from "@/components/sections/sap/SapA";
import SapB from "@/components/sections/sap/SapB";
import SapC from "@/components/sections/sap/SapC";
import TrustA from "@/components/sections/trust/TrustA";
import TrustB from "@/components/sections/trust/TrustB";
import TrustC from "@/components/sections/trust/TrustC";
import EccA from "@/components/sections/ecc/EccA";
import EccB from "@/components/sections/ecc/EccB";
import EccC from "@/components/sections/ecc/EccC";
import ServicesA from "@/components/sections/services/ServicesA";
import ServicesB from "@/components/sections/services/ServicesB";
import ServicesC from "@/components/sections/services/ServicesC";
import WorkA from "@/components/sections/work/WorkA";
import WorkB from "@/components/sections/work/WorkB";
import WorkC from "@/components/sections/work/WorkC";
import MavroA from "@/components/sections/mavro/MavroA";
import MavroB from "@/components/sections/mavro/MavroB";
import MavroC from "@/components/sections/mavro/MavroC";
import IndustriesA from "@/components/sections/industries/IndustriesA";
import IndustriesB from "@/components/sections/industries/IndustriesB";
import IndustriesC from "@/components/sections/industries/IndustriesC";
import ProcessA from "@/components/sections/process/ProcessA";
import ProcessB from "@/components/sections/process/ProcessB";
import ProcessC from "@/components/sections/process/ProcessC";
import LocationsA from "@/components/sections/locations/LocationsA";
import LocationsB from "@/components/sections/locations/LocationsB";
import LocationsC from "@/components/sections/locations/LocationsC";
import TestimonialsA from "@/components/sections/testimonials/TestimonialsA";
import TestimonialsB from "@/components/sections/testimonials/TestimonialsB";
import TestimonialsC from "@/components/sections/testimonials/TestimonialsC";
import InsightsA from "@/components/sections/insights/InsightsA";
import InsightsB from "@/components/sections/insights/InsightsB";
import InsightsC from "@/components/sections/insights/InsightsC";
import FaqA from "@/components/sections/faq/FaqA";
import FaqB from "@/components/sections/faq/FaqB";
import FaqC from "@/components/sections/faq/FaqC";
import CtaA from "@/components/sections/cta/CtaA";
import CtaB from "@/components/sections/cta/CtaB";
import CtaC from "@/components/sections/cta/CtaC";
import { CtaD, CtaE, CtaF } from "@/components/sections/cta/CtaAlt";
import ContactA from "@/components/sections/contact/ContactA";
import ContactB from "@/components/sections/contact/ContactB";
import ContactC from "@/components/sections/contact/ContactC";

// Hero B with each candidate background (the layout is fixed; only the backdrop changes).
const HeroPixels = () => <HeroB bg="pixels" />;
const HeroMap = () => <HeroB bg="map" />;
const HeroPhoto = () => <HeroB bg="photo" />;
const HeroVideo = () => <HeroB bg="video" />;

// SAP page template, shown with the EPPM page, one variant per hero design.
const Eppm = sapPage("eppm")!;
const SapPageA = () => <SapPageView page={Eppm} hero="a" />;
const SapPageB = () => <SapPageView page={Eppm} hero="b" />;
const SapPageC = () => <SapPageView page={Eppm} hero="c" />;
type SP = (p: { page: typeof Eppm }) => React.ReactElement;
const on = (C: SP) => function SapSection() { return <C page={Eppm} />; };

// Industry page template, shown with the Construction page, one variant per hero design.
const Construction = industryPage("construction")!;
const IndPageA = () => <IndustryView page={Construction} hero="a" />;
const IndPageB = () => <IndustryView page={Construction} hero="b" />;
const IndPageC = () => <IndustryView page={Construction} hero="c" />;

// Service page template, shown with the Custom Software page, one variant per hero design.
const Custom = servicePage("custom-software-development")!;
const SvcPageA = () => <ServiceView page={Custom} hero="a" />;
const SvcPageB = () => <ServiceView page={Custom} hero="b" />;
const SvcPageC = () => <ServiceView page={Custom} hero="c" />;
const CustomT = { ...Custom, topic: FAMILIES[Custom.family].topic } as const;
const SvcProblemsA = () => <Problems page={Custom} outcome="With SaiSatwik" />;
const SvcProblemsB = () => <ProblemsB page={Custom} outcome="With SaiSatwik" />;
const SvcProblemsC = () => <ProblemsC page={Custom} />;
const SvcScopeA = () => <Scope page={Custom} />;
const SvcScopeB = () => <ScopeB page={Custom} />;
const SvcScopeC = () => <ScopeC page={Custom} />;
const SvcApproachA = () => <Approach page={Custom} />;
const SvcApproachB = () => <ApproachB page={Custom} />;
const SvcApproachC = () => <ApproachC page={Custom} />;
const svc = (C: (p: { page: typeof Custom }) => React.ReactElement) => function SvcSection() { return <C page={Custom} />; };
const SvcFaqA = () => <SapFaq page={Custom} title={<>{Custom.name}: <span className="accent">straight answers.</span></>} />;
const SvcFaqB = () => <SapFaqB page={CustomT} />;
const SvcFaqC = () => <SapFaqC page={CustomT} />;

type Variant = { name: string; C: () => React.ReactElement; idea: string };
/** `page: true` entries are whole pages (header and footer included), shown without lab spacers. */
export const LAB: Record<string, { name: string; winner?: string; page?: boolean; variants: Record<string, Variant> }> = {
  herobg: {
    name: "1b · Hero background", winner: "d",
    variants: {
      a: { name: "Pixel field", C: HeroPixels, idea: "The logo's dissolving chevron built from live pixels: dense at the tip, scattering left, twinkling, brightening near the cursor." },
      b: { name: "Network map", C: HeroMap, idea: "The GCC and India dot map behind the headline; arcs fly from Greater Noida to Riyadh, Dubai and Doha." },
      c: { name: "Project photo", C: HeroPhoto, idea: "A site photograph from saisatwik.com, graded into brand navy." },
      d: { name: "Video", C: HeroVideo, idea: "The saisatwik.com homepage video, compressed to under 1 MB, greyscale and graded navy, with a scrim only behind the headline." },
    },
  },
  sappage: {
    name: "SAP page · 1 · Hero", winner: "a", page: true,
    variants: {
      a: { name: "Dark stage", C: SapPageA, idea: "Like the homepage hero: dark, headline and facts, the main SAP screen tilting flat as you scroll into a white page." },
      b: { name: "Light split", C: SapPageB, idea: "Paper background, copy left, the SAP screen in perspective on the right, facts below." },
      c: { name: "Editorial", C: SapPageC, idea: "White page, large headline, facts row, the SAP screen full width in a paper tray." },
    },
  },
  industrypage: {
    name: "Industry page · 1 · Hero", winner: "b", page: true,
    variants: {
      a: { name: "Photo card", C: IndPageA, idea: "Dark page; copy left, a navy-graded photo on the right with an SAP screen overlapping its corner and status chips on top; facts row below." },
      b: { name: "Full bleed", C: IndPageB, idea: "The photo fills the first screen behind a large headline; the SAP screen floats over its bottom edge into the white page, with the facts beside it." },
      c: { name: "Collage", C: IndPageC, idea: "Light page; copy and facts left; two photos and the SAP screen overlap like a pinned board on the right, each layer drifting at its own speed." },
    },
  },
  servicepage: {
    name: "Service page · 1 · Hero", winner: "a", page: true,
    variants: {
      a: { name: "Dark split", C: SvcPageA, idea: "Dark stage like the homepage: copy left, the product screen right in a browser frame, facts row below." },
      b: { name: "Full bleed", C: SvcPageB, idea: "Like the industry pages: the service photo fills the first screen behind the headline; the product screen floats over its bottom edge, facts beside it." },
      c: { name: "Centred stage", C: SvcPageC, idea: "Light paper page, centred headline and buttons, the product screen full width below, tilting flat as you scroll; facts underneath." },
    },
  },
  "svc-problems": {
    name: "Service page · 2 · Problems → outcomes", winner: "a",
    variants: {
      a: { name: "Ruled list", C: SvcProblemsA, idea: "As on the SAP pages: today on the left, the outcome in serif on the right, joined by a line that draws in." },
      b: { name: "Before / after cards", C: SvcProblemsB, idea: "Cards with a paper 'Today' half and a white 'With SaiSatwik' half that slides up into place." },
      c: { name: "Struck through", C: SvcProblemsC, idea: "Sticky heading; each problem is crossed out by a red line as you scroll and the outcome rises beneath it." },
    },
  },
  "svc-scope": {
    name: "Service page · 3 · What's included", winner: "a",
    variants: {
      a: { name: "Navy grid", C: SvcScopeA, idea: "Navy band, groups in a ruled grid with short dash bullets." },
      b: { name: "Index with chips", C: SvcScopeB, idea: "White page, sticky heading; each group a large serif name with its items as chips." },
      c: { name: "Navigator", C: SvcScopeC, idea: "Navy band; group names as a vertical tab list, the chosen group's items shown large on the right." },
    },
  },
  "svc-approach": {
    name: "Service page · 4 · How we work", winner: "b",
    variants: {
      a: { name: "Timeline", C: SvcApproachA, idea: "Numbered steps on a line that draws across (down on phones), with duration, title and description." },
      b: { name: "Plan as a Gantt", C: SvcApproachB, idea: "A project-plan table: phases on the left, bars stepping down a timeline grid." },
      c: { name: "Stacked cards", C: SvcApproachC, idea: "Sticky heading; each step is a big card that sticks and stacks over the previous one as you scroll." },
    },
  },
  "svc-stack": {
    name: "Service page · 5 · Tools & client quote", winner: "b",
    variants: {
      a: { name: "Chips + quote card", C: svc(SvcStack), idea: "Tools as chips on the left, the client quote in a navy card on the right." },
      b: { name: "Quote first", C: svc(SvcStackB), idea: "The client quote large and centred, words lighting up as it enters; the tools drift underneath as a wall of logo tiles (SAP products as names only)." },
      c: { name: "Ruled index", C: svc(SvcStackC), idea: "Tools in a numbered four-column ruled grid whose rules draw in; the quote in a narrow column with a brand bar." },
    },
  },
  "svc-band": {
    name: "Service page · 6 · Photo band", winner: "a",
    variants: {
      a: { name: "Full bleed", C: svc(SvcBand), idea: "The family photo across the full width with a parallax drift, the line in serif over a dark gradient." },
      b: { name: "Split", C: svc(SvcBandB), idea: "Photo wipes in on one half; a navy panel on the other with the line and the page's three facts." },
      c: { name: "Framed", C: svc(SvcBandC), idea: "White page; the photo opens from a small rounded window to full width as you scroll; the line is a serif caption beneath." },
    },
  },
  "svc-more": {
    name: "Service page · 7 · More services & industries", winner: "b",
    variants: {
      a: { name: "Cards + lists", C: svc(SvcMore), idea: "The family's other services as icon cards; related services as a ruled list and industries as chips." },
      b: { name: "Photo cards", C: svc(SvcMoreB), idea: "The family's services as a sideways-scrolling row of tall photo cards; related services and industries in two ruled columns." },
      c: { name: "Dark index", C: svc(SvcMoreC), idea: "Navy band; the family's services as a big numbered serif list with sliding arrows; related services and industries in a side column." },
    },
  },
  "svc-faq": {
    name: "Service page · 8 · FAQ", winner: "a",
    variants: {
      a: { name: "Sticky accordion", C: SvcFaqA, idea: "Sticky heading and contact card, ruled serif accordion." },
      b: { name: "Open answers", C: SvcFaqB, idea: "No accordion: every question and answer visible in two columns, with an 'Ask your own question' button." },
      c: { name: "Centred accordion", C: SvcFaqC, idea: "Narrow centred column of rounded question cards on paper, contact lines underneath." },
    },
  },
  "sap-problems": {
    name: "SAP page · 2 · Problems → outcomes", winner: "a",
    variants: {
      a: { name: "Ruled list", C: on(Problems), idea: "Two columns on rules: today on the left, the outcome in serif on the right, joined by a short line that draws in." },
      b: { name: "Before / after cards", C: on(ProblemsB), idea: "A 2×2 grid of cards: a paper 'Today' half and a white outcome half that slides up into place." },
      c: { name: "Struck through", C: on(ProblemsC), idea: "Sticky heading; each problem is crossed out by a red line as you scroll, and the outcome rises beneath it." },
    },
  },
  "sap-screens": {
    name: "SAP page · 3 · Screen tour", winner: "a",
    variants: {
      a: { name: "Pinned stepper", C: on(ScreenTour), idea: "The homepage pattern: section pins, the list of screens on the left drives a stack of SAP screens on the right." },
      b: { name: "Tabbed viewer", C: on(ScreenTourB), idea: "Tabs above one large screen; they advance every 7 seconds with a filling bar and pause on hover. Caption and points beside." },
      c: { name: "Alternating rows", C: on(ScreenTourC), idea: "No pinning: each screen gets its own row, text and screen swap sides, the screen unmasks top-down as it enters." },
    },
  },
  "sap-scope": {
    name: "SAP page · 4 · Scope", winner: "a",
    variants: {
      a: { name: "Navy grid", C: on(Scope), idea: "Navy band, groups in a 3×2 ruled grid with short dash bullets." },
      b: { name: "Index with chips", C: on(ScopeB), idea: "White page, sticky heading; each group a large serif name with its items as chips." },
      c: { name: "Navigator", C: on(ScopeC), idea: "Navy band; group names as a vertical tab list, the chosen group's items shown large on the right." },
    },
  },
  "sap-approach": {
    name: "SAP page · 5 · Approach", winner: "a",
    variants: {
      a: { name: "Timeline", C: on(Approach), idea: "Numbered steps on a line that draws across (down on phones), with duration, title and description." },
      b: { name: "Plan as a Gantt", C: on(ApproachB), idea: "A project-plan table: phases on the left, bars stepping down a timeline grid and growing into place." },
      c: { name: "Stacked cards", C: on(ApproachC), idea: "Sticky heading; each step is a big card that sticks and stacks over the previous one as you scroll." },
    },
  },
  "sap-related": {
    name: "SAP page · 6 · Industries & related", winner: "a",
    variants: {
      a: { name: "Ruled lists", C: on(Related), idea: "Industries as a ruled list with notes beside the heading; related pages as four cards." },
      b: { name: "Industry tiles", C: on(RelatedB), idea: "Industries as tiles with their colour band; related pages as a ruled list with type labels." },
      c: { name: "Dark band", C: on(RelatedC), idea: "Dark navy band: industries as big serif words with notes, related pages as glass cards." },
    },
  },
  "sap-faq": {
    name: "SAP page · 7 · FAQ", winner: "a",
    variants: {
      a: { name: "Sticky accordion", C: on(SapFaq), idea: "The homepage FAQ: sticky heading and contact card, ruled serif accordion." },
      b: { name: "Open answers", C: on(SapFaqB), idea: "No accordion: every question and answer visible in two columns, with an 'Ask your own question' button." },
      c: { name: "Centred accordion", C: on(SapFaqC), idea: "Narrow centred column of rounded question cards on paper, contact lines underneath." },
    },
  },
  hero: {
    name: "1 · Hero", winner: "b",
    variants: {
      a: { name: "Command centre", C: HeroA, idea: "Dark stage, headline left, layered SAP + MAVRO + app composition with mouse parallax and live chips." },
      b: { name: "Cinematic reveal", C: HeroB, idea: "Centred headline; a big SAP EPPM screen tilts flat and grows as you scroll, app phones slide in." },
      c: { name: "Editorial light", C: HeroC, idea: "Light paper look, rotating capability word, a deck of real screens that shuffles every few seconds." },
    },
  },
  trust: {
    name: "2 · Trust bar", winner: "a",
    variants: {
      a: { name: "Marquee", C: TrustA, idea: "Rating on the left, an endless client marquee that slows down on hover." },
      b: { name: "Proof grid", C: TrustB, idea: "Big 4.8/5 rating card with stars popping in, beside a 3×3 client grid that lights up in sequence." },
      c: { name: "Dark proof strip", C: TrustC, idea: "Continues the dark hero: two counter-scrolling client rows and a rotating one-line client quote." },
    },
  },
  sap: {
    name: "3 · SAP showcase", winner: "a",
    variants: {
      a: { name: "Pinned stepper", C: SapA, idea: "Section pins; five modules on the left drive a stack of SAP screens on the right." },
      b: { name: "Horizontal reel", C: SapB, idea: "Dark stage, pinned; large SAP screens travel sideways with captions as you scroll." },
      c: { name: "Bento wall", C: SapC, idea: "All five screens at once in a bento grid; cards rise in, screens animate, 3D tilt on hover." },
    },
  },
  ecc: {
    name: "4 · ECC → S/4HANA 2027", winner: "a",
    variants: {
      a: { name: "Live countdown", C: EccA, idea: "Navy band with a ticking days/hours/minutes/seconds countdown and a 4-step migration plan." },
      b: { name: "Scroll timeline", C: EccB, idea: "A 2024–2030 support timeline fills up to 'today' as you scroll, then the three migration paths." },
      c: { name: "Giant number + path diagram", C: EccC, idea: "A huge day count and a diagram that draws ECC → Brownfield / Greenfield / Selective → S/4HANA." },
    },
  },
  services: {
    name: "5 · Services", winner: "a",
    variants: {
      a: { name: "Index list", C: ServicesA, idea: "Big numbered rows; hovering a row opens its sub-services with an accent line sweeping across." },
      b: { name: "Spotlight cards", C: ServicesB, idea: "Dark 3×2 card grid; a light follows your cursor across the card borders; cards rise in a wave." },
      c: { name: "Sticky split", C: ServicesC, idea: "Sticky heading and counter on the left; each service is a tall card with its own mini visual." },
    },
  },
  work: {
    name: "6 · Our work", winner: "a",
    variants: {
      a: { name: "Project switcher", C: WorkA, idea: "Tabs swap a 3D stage of fanned phones between the two apps, with the case summary beside it." },
      b: { name: "Case rows with parallax", C: WorkB, idea: "Each project is a full-bleed coloured row; its phones drift at different speeds as you scroll." },
      c: { name: "One phone, many screens", C: WorkC, idea: "One big phone pins in the centre; scrolling swaps through 8 real screens, Apple-style." },
    },
  },
  mavro: {
    name: "7 · MAVRO", winner: "b",
    variants: {
      a: { name: "Dashboard tour", C: MavroA, idea: "Tabs with progress bars auto-cycle MAVRO's five role dashboards inside a browser." },
      b: { name: "Works with your ERP", C: MavroB, idea: "Animated integration diagram: SAP / Oracle / Tally → MAVRO Database → MAVRO App, with data pulses." },
      c: { name: "Module constellation", C: MavroC, idea: "Central dashboard with 16 module chips that fly into orbit and drift." },
    },
  },
  industries: {
    name: "8 · Industries", winner: "a",
    variants: {
      a: { name: "Hover-reveal list", C: IndustriesA, idea: "Big industry names in two columns; a preview card follows the cursor and swaps per industry." },
      b: { name: "Expanding panels", C: IndustriesB, idea: "The five SAP-focus industries as tall panels that widen on hover; the rest as chips." },
      c: { name: "Photo grid", C: IndustriesC, idea: "Bento of photo / tinted cards with inner parallax; construction leads as the big tile." },
    },
  },
  process: {
    name: "9 · How we deliver", winner: "c",
    variants: {
      a: { name: "Drawn path", C: ProcessA, idea: "A centre line draws as you scroll; the six SAP Activate phases alternate sides and light up as it reaches them." },
      b: { name: "Horizontal track", C: ProcessB, idea: "The section pins and the phases slide past as one wide strip with a progress rail." },
      c: { name: "Live project plan", C: ProcessC, idea: "A real-looking 52-week programme Gantt; phases auto-advance and a detail panel shows what you sign off." },
    },
  },
  locations: {
    name: "10 · Where we work", winner: "b",
    variants: {
      a: { name: "Live map", C: LocationsA, idea: "Dark dot-matrix map of the GCC and India; arcs fly from HQ to Riyadh, Dubai and Doha; all city pages linked." },
      b: { name: "Two regions", C: LocationsB, idea: "GCC and India as two cards with cropped maps; hovering a city lights its dot." },
      c: { name: "Same working day", C: LocationsC, idea: "Live clocks for each office and bars showing the 8 hours every team shares." },
    },
  },
  testimonials: {
    name: "11 · Testimonials", winner: "a",
    variants: {
      a: { name: "Spotlight quote", C: TestimonialsA, idea: "One big quote at a time with words rising in; a client list with progress bars drives autoplay." },
      b: { name: "Quote wall", C: TestimonialsB, idea: "Two rows of full quotes drift in opposite directions and stop on hover." },
      c: { name: "Card deck", C: TestimonialsC, idea: "A fanned stack of tinted quote cards; the top card tucks behind on next." },
    },
  },
  insights: {
    name: "12 · Insights", winner: "a",
    variants: {
      a: { name: "Editorial index", C: InsightsA, idea: "A lead story with a cover drawn in code, then a ruled index of the other posts with small covers." },
      b: { name: "Cover rail", C: InsightsB, idea: "Tall cards with drawn covers on a rail that drifts sideways as you scroll down." },
      c: { name: "Broadsheet", C: InsightsC, idea: "No images: three ruled newspaper columns with big serif headlines and a topic filter." },
    },
  },
  faq: {
    name: "13 · FAQ", winner: "a",
    variants: {
      a: { name: "Sticky accordion", C: FaqA, idea: "Heading and a contact card stay put while a numbered accordion scrolls beside them." },
      b: { name: "Topic tabs", C: FaqB, idea: "Pick SAP, Services or Working with us; every answer in that topic is shown open." },
      c: { name: "Ask anything", C: FaqC, idea: "A search box filters questions live and highlights matches, with suggestion chips." },
    },
  },
  cta: {
    name: "14 · Final CTA & footer", winner: "a",
    variants: {
      a: { name: "Statement", C: CtaA, idea: "A large serif promise revealed line by line on dark, two actions and direct contact." },
      b: { name: "Three ways to start", C: CtaB, idea: "Readiness check, consultant call or hiring: three free first steps as cards." },
      c: { name: "Write to us", C: CtaC, idea: "The email address is the headline: letters rise in, it underlines on hover." },
      d: { name: "What happens next", C: () => <CtaD />, idea: "Light paper page: the promise and actions on the left; a white card with a consultant photo and the three steps after you get in touch." },
      e: { name: "Photo band", C: () => <CtaE />, idea: "A meeting-room photo graded navy fills the section; the promise rises over it, actions and direct lines on a frosted strip." },
      f: { name: "Brand panel", C: () => <CtaF />, idea: "A rounded brand-blue panel on a white page; promise and actions left, a real SAP launchpad rising out of its corner." },
    },
  },
  contact: {
    name: "Page · /contact/", winner: "a", page: true,
    variants: {
      a: { name: "Split", C: ContactA, idea: "Light page: the promise, direct lines and next steps stay beside a white form card; offices with live local time below." },
      b: { name: "Pick a starting point", C: ContactB, idea: "Dark top with four intents (consultant, readiness check, hire, MAVRO) that preselect the form; topic chips; map of the four cities." },
      c: { name: "Letter", C: ContactC, idea: "One dark page: a large serif line with the live time at head office, direct lines set large, the form beside them." },
    },
  },
};
