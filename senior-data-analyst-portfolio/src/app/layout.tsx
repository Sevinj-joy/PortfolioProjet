import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sevinj Rahimova | Senior Data Analyst",
  description: "Data analytics, business intelligence, market research and applied machine learning portfolio of Sevinj Rahimova.",
  openGraph: {
    title: "Sevinj Rahimova | Senior Data Analyst",
    description: "Turning complex data into clear decisions.",
    type: "website"
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body className={`${geist.variable} ${mono.variable}`}>{children}</body></html>;
}