import HeroA from "@/components/sections/hero/HeroA";
import HeroB from "@/components/sections/hero/HeroB";
import HeroC from "@/components/sections/hero/HeroC";
import SapA from "@/components/sections/sap/SapA";
import SapB from "@/components/sections/sap/SapB";
import SapC from "@/components/sections/sap/SapC";

export const LAB: Record<string, { name: string; variants: Record<string, { name: string; C: () => React.ReactElement; idea: string }> }> = {
  hero: {
    name: "Hero",
    variants: {
      a: { name: "Command centre", C: HeroA, idea: "Dark stage, headline left, layered SAP + MAVRO + app composition with mouse parallax and live chips." },
      b: { name: "Cinematic reveal", C: HeroB, idea: "Centred headline; a big SAP EPPM screen tilts flat and grows as you scroll, app phones slide in." },
      c: { name: "Editorial light", C: HeroC, idea: "Light paper look, rotating capability word, a deck of real screens that shuffles every few seconds." },
    },
  },
  sap: {
    name: "SAP showcase",
    variants: {
      a: { name: "Pinned stepper", C: SapA, idea: "Section pins; five modules on the left drive a stack of SAP screens on the right." },
      b: { name: "Horizontal reel", C: SapB, idea: "Dark stage, pinned; large SAP screens travel sideways with captions as you scroll." },
      c: { name: "Bento wall", C: SapC, idea: "All five screens at once in a bento grid; cards rise in, screens animate, 3D tilt on hover." },
    },
  },
};
