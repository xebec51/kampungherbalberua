import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SkipLink } from "@/components/layout/SkipLink";
import { StructuredData } from "@/components/seo/StructuredData";
import { SiteChrome } from "@/components/SiteChrome";
import { createRootMetadata } from "@/lib/metadata";
import "./globals.css";

export const metadata: Metadata = createRootMetadata();

const poppins = localFont({
  display: "swap",
  src: [
    {
      path: "../assets/fonts/poppins/Poppins-Regular.ttf",
      style: "normal",
      weight: "400",
    },
    {
      path: "../assets/fonts/poppins/Poppins-Medium.ttf",
      style: "normal",
      weight: "500",
    },
  ],
  variable: "--font-poppins",
});

const lora = localFont({
  display: "swap",
  src: "../assets/fonts/lora/Lora-Variable.ttf",
  weight: "400 700",
  variable: "--font-lora",
  fallback: ["Georgia"],
});

export const viewport: Viewport = {
  initialScale: 1,
  width: "device-width",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className={`${poppins.variable} ${lora.variable}`} data-scroll-behavior="smooth" lang="id">
      <body>
        <SiteChrome
          footer={<Footer />}
          header={<Header />}
          skipLink={<SkipLink />}
          structuredData={<StructuredData />}
        >
          {children}
        </SiteChrome>
      </body>
    </html>
  );
}
