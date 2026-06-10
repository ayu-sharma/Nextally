import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const display = Instrument_Serif({
  variable: "--font-display",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nextally — Theatre Revenue & GST, on autopilot",
  description:
    "Nextally turns your nightly box-office numbers into clean revenue and GST reports. Managers log shows in seconds, owners see exactly what they earned and what GST they owe.",
  keywords: [
    "theatre management",
    "box office GST",
    "cinema revenue dashboard",
    "GST reporting",
    "ticket sales tracking",
  ],
  openGraph: {
    title: "Nextally — Theatre Revenue & GST, on autopilot",
    description:
      "From notebooks to numbers. Daily, monthly and yearly revenue with GST calculated automatically for independent theatres.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${display.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
