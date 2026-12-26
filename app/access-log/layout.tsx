import type { ReactNode } from "react";
import { Geist, Inter } from "next/font/google";
import "@/components/arc/foundation.css";

const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-geist",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
});

export default function AccessLogLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`${geist.variable} ${inter.variable}`}>
      {children}
    </div>
  );
}
