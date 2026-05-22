import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
});
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-metrics",
});

export const metadata: Metadata = {
  title: "Revex - Engineered Revenue™ | Industrial Dry Ice Blasting",
  description:
    "Industrial dry ice blasting that eliminates teardown, recovers up to 90% of lost production time, and converts downtime directly into revenue.",
  keywords:
    "dry ice blasting, downtime reduction, industrial cleaning, revenue preservation",
  openGraph: {
    title: "Revex - Engineered Revenue™",
    description:
      "Convert downtime into revenue with industrial dry ice blasting.",
    type: "website",
    locale: "en_US",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0A0A0A",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${spaceGrotesk.variable}`}
    >
      <body
        suppressHydrationWarning
        className="font-body antialiased bg-background text-foreground"
      >
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
