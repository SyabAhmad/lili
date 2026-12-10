import localFont from "next/font/local";
import "./globals.css";

/* Fonts are self-hosted in app/fonts (SIL Open Font License) so builds
   never depend on Google Fonts at deploy time. */

const cormorant = localFont({
  src: [
    { path: "./fonts/cormorant-300-normal.woff2", weight: "300", style: "normal" },
    { path: "./fonts/cormorant-300-italic.woff2", weight: "300", style: "italic" },
    { path: "./fonts/cormorant-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/cormorant-400-italic.woff2", weight: "400", style: "italic" },
    { path: "./fonts/cormorant-500-normal.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

/* Lora: screen-first literary serif for all reading text */
const bodySerif = localFont({
  src: [
    { path: "./fonts/lora-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/lora-400-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-body",
  display: "swap",
});

const inter = localFont({
  src: [
    { path: "./fonts/inter-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/inter-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/inter-600-normal.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: "Lili — Poet & Writer",
  description:
    "The writing of Lili — poems, quotes, short stories and novels in progress. English literature, kept quietly and beautifully.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${bodySerif.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
