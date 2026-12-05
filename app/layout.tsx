import "./globals.css";
import type { Metadata } from "next";
import { Fraunces, Inter, Noto_Sans_Ethiopic } from "next/font/google";
import QuickExit from "@/components/QuickExit";
import { LanguageProvider } from "@/lib/i18n";
import { ThemeProvider } from "@/lib/theme";

const serif = Fraunces({ subsets: ["latin"], variable: "--font-serif" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const ethiopic = Noto_Sans_Ethiopic({ subsets: ["ethiopic"], variable: "--font-ethiopic", weight: ["400", "600", "700"] });

export const metadata: Metadata = {
  title: "HerShield — From Awareness to Action. From Reaction to Prevention.",
  description:
    "An interactive, multilingual GBV prevention and digital empowerment platform built for the BRUH-ENAT Women's Tech Innovation Hackathon 2026.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${ethiopic.variable}`}>
      <body>
        <ThemeProvider>
          <LanguageProvider>
            <QuickExit />
            {children}
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
