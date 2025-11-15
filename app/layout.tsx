import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import "./globals.css";
import AOSProvider from "./components/providers/AOSProvider";
import FramerProvider from "./components/providers/FramerProvider";
import MetaPixelProvider from "./components/providers/MetaPixelProvider";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Deal&Design | Real Estate Marketing Materials",
  description:
    "Professional real estate marketing materials including OMs, brochures, social media content, and email marketing templates for commercial real estate teams.",
  keywords: [
    "real estate marketing",
    "offering memorandums",
    "leasing brochures",
    "commercial real estate",
    "property marketing",
    "real estate design",
    "investment sales",
    "capital markets",
  ],
  authors: [{ name: "Deal&Design" }],
  creator: "Deal&Design",
  openGraph: {
    title: "Deal&Design | Real Estate Marketing Materials",
    description:
      "OMs, brochures, social media, and email marketing–done for you",
    type: "website",
    locale: "en_US",
    url: "https://dealanddesign.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "Deal&Design | Real Estate Marketing Materials",
    description:
      "OMs, brochures, social media, and email marketing–done for you",
  },
  robots: {
    index: true,
    follow: true,
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${interTight.className} antialiased`}>
        <MetaPixelProvider
          config={{
            pixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID || "YOUR_PIXEL_ID",
            autoConfig: true,
            debug: process.env.NODE_ENV === "development",
            testMode: process.env.NODE_ENV === "development",
          }}
        >
          <FramerProvider>
            <AOSProvider>{children}</AOSProvider>
          </FramerProvider>
        </MetaPixelProvider>
      </body>
    </html>
  );
}
