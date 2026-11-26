import type { Metadata } from "next";
import { Fraunces, Noto_Serif_Devanagari, Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
});

const devanagari = Noto_Serif_Devanagari({
  subsets: ["devanagari"],
  weight: ["500", "700"],
  variable: "--font-devanagari",
});

export const metadata: Metadata = {
  title: "Karz Mukt — Loan settlement guidance in India",
  description:
    "Karz Mukt helps borrowers in India organise personal loans and credit cards, record recovery harassment, and ask a lender for a written settlement or a revised EMI. Not a bank. No guaranteed reduction.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} ${fraunces.variable} ${devanagari.variable} km antialiased`}>
        {children}
      </body>
    </html>
  );
}
