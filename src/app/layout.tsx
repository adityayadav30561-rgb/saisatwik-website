import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, Newsreader } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

// Editorial pairing: a display serif for headlines, IBM Plex for reading and data.
const head = Newsreader({ variable: "--font-head", subsets: ["latin"], axes: ["opsz"] });
const body = IBM_Plex_Sans({ variable: "--font-body", subsets: ["latin"], weight: ["400", "500", "600"] });
const code = IBM_Plex_Mono({ variable: "--font-code", subsets: ["latin"], weight: ["400", "500"] });

export const metadata: Metadata = {
  title: "SaiSatwik Technologies | SAP Consulting, Software & Cloud",
  description:
    "SAP S/4HANA, EPPM and DRC consulting for the GCC and India, plus the web, mobile and cloud software around it.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${head.variable} ${body.variable} ${code.variable} antialiased`}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
