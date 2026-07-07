import type { Metadata } from "next";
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
        {children}
      </body>
    </html>
  );
}
