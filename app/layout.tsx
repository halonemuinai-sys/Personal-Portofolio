import type { Metadata } from "next";
import Script from "next/script";
import AccessTracker from "@/components/AccessTracker";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aris Setiyono, S.Kom — IT Business Partner & IT Manager Portfolio",
  description: "IT professional with 9+ years of experience in infrastructure, digital transformation, NetSuite/Retailsoft ERP, CRM, and omnichannel retail platforms.",
  keywords: ["Aris Setiyono", "IT Business Partner", "IT Manager", "Holding MRA Group", "NetSuite ERP", "Retailsoft ERP", "Bvlgari Clienteling", "Portfolio"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <AccessTracker />
        {children}
        <Script
          defer
          src="https://analytics.arissetiyono.com/script.js"
          data-website-id="62654f25-5fde-4e4a-972b-61e15bc355ab"
          data-domains="arissetiyono.com,www.arissetiyono.com"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
