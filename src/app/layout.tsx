import type { Metadata, Viewport } from "next";
import "./globals.css";
import { DISCLAIMER, FEEDBACK_EMAIL } from "@/data/taxRules2026";
import RegisterSW from "@/components/RegisterSW";

export const metadata: Metadata = {
  title: "TaxCheck PK — Pakistani tax reality checker",
  description:
    "Zero-jargon FBR take-home pay, the salaried side-hustle tax trap, and what you lose as a Non-Filer. No login, no data leaves your browser.",
  openGraph: {
    title: "TaxCheck PK",
    description: "See your exact FBR take-home pay and Non-Filer losses in 10 seconds.",
    type: "website",
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#073a26" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <RegisterSW />
        <footer className="mx-auto max-w-5xl px-4 pb-10 pt-6 text-xs leading-relaxed text-muted">
          {DISCLAIMER}
          {FEEDBACK_EMAIL && (
            <>{" "}<a className="no-print font-semibold text-brand underline" href={`mailto:${FEEDBACK_EMAIL}?subject=${encodeURIComponent("TaxCheck PK: was this accurate?")}`}>Was this accurate? Tell us.</a></>
          )}
        </footer>
      </body>
    </html>
  );
}
