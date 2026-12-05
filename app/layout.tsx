import "./globals.css";
import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import QuickExit from "@/components/QuickExit";

const serif = Fraunces({ subsets: ["latin"], variable: "--font-serif" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "HerShield — Play the Change. Stop the Harm.",
  description: "An interactive game that teaches teens to prevent gender-based violence and support each other safely.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <QuickExit />
        {children}
      </body>
    </html>
  );
}
