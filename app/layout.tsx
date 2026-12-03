import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";

import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ProtiPay — Turn Daily Sales into Real Opportunities",
  description:
    "Track payments and cash sales for free, build a verified business profile, and get easier access to loans and financial services.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakartaSans.variable} data-scroll-behavior="smooth">
      <body className="min-h-screen bg-white text-[#172B4D] antialiased">
        {children}
      </body>
    </html>
  );
}
