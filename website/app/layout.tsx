import type { Metadata } from "next";
import Script from "next/script";
import { Fraunces, Plus_Jakarta_Sans, Anek_Telugu } from "next/font/google";
import "./globals.css";

const display = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz", "SOFT"], variable: "--display" });
const body = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--body" });
const telugu = Anek_Telugu({ subsets: ["telugu"], variable: "--telugu" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://matrubhasha.co.in"),
  title: "Matrubhasha: voice that understands the language you grew up with",
  description:
    "Voice unlocks and breaks India’s digital divide, but only if machines understand what you meant. We are building offline speech-to-text for everyday Telugu.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${body.variable} ${telugu.variable}`}>
      <body>
        {/* Hide reveal elements only when JavaScript runs, so the page stays readable without it. */}
        <Script id="js-flag" strategy="beforeInteractive">{"document.documentElement.classList.add('js')"}</Script>
        {children}
      </body>
    </html>
  );
}
