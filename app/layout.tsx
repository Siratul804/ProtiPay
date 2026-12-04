import type { Metadata } from "next";
import { Hind_Siliguri, Plus_Jakarta_Sans } from "next/font/google";

import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

/** Bangla glyphs for the dashboard's Bangla mode. Not preloaded: it only downloads when Bangla text appears. */
const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bangla",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "ProtiPay — Turn Daily Sales into Real Opportunities",
  description:
    "Track payments and cash sales for free, build a verified business profile, and get easier access to loans and financial services.",
  icons: {
    icon: [{ url: "/brand/favicon.png", type: "image/png" }],
    shortcut: "/brand/favicon.png",
    apple: "/brand/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${hindSiliguri.variable}`} data-scroll-behavior="smooth">
      <body className="min-h-screen bg-white text-[#172B4D] antialiased">
        {children}
      </body>
    </html>
  );
}
