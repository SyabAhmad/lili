import { Cormorant_Garamond, Lora, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-cormorant",
});

/* Lora: screen-first literary serif — tall x-height, warm, effortless at 19-20px */
const bodySerif = Lora({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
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
