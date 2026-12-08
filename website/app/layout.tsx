import type { Metadata } from "next";
import Script from "next/script";
import { Poppins, Plus_Jakarta_Sans, Anek_Telugu } from "next/font/google";
import "./globals.css";

const display = Poppins({ subsets: ["latin"], weight: ["500", "600", "700"], style: ["normal", "italic"], variable: "--poppins" });
const body = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--jakarta" });
const telugu = Anek_Telugu({ subsets: ["telugu"], variable: "--telugu" });

// Each page (English at /, Telugu at /te) sets its own title and description.
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://matrubhasha.co.in"),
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
