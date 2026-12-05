import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageTransitionProvider from "./providers";
import BackToTop from "@/components/BackToTop";
import React from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://iptvprimego.com'),
  title: "iptvprimego - Premium 4K Web Player",
  description: "Experience the best 4K Web Player access on all your devices. Stream premium content in ultra-high definition with our advanced web player technology.",
  keywords: ["IPTV", "4K streaming", "web player", "premium content", "streaming service"],
  authors: [{ name: "iptvprimego" }],
  creator: "iptvprimego",
  publisher: "iptvprimego",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon-180x180.png", sizes: "180x180", type: "image/png" },
      { url: "/apple-touch-icon-152x152.png", sizes: "152x152", type: "image/png" },
      { url: "/apple-touch-icon-144x144.png", sizes: "144x144", type: "image/png" },
      { url: "/apple-touch-icon-120x120.png", sizes: "120x120", type: "image/png" },
      { url: "/apple-touch-icon-114x114.png", sizes: "114x114", type: "image/png" },
      { url: "/apple-touch-icon-76x76.png", sizes: "76x76", type: "image/png" },
      { url: "/apple-touch-icon-72x72.png", sizes: "72x72", type: "image/png" },
      { url: "/apple-touch-icon-60x60.png", sizes: "60x60", type: "image/png" },
      { url: "/apple-touch-icon-57x57.png", sizes: "57x57", type: "image/png" },
    ],
  },
  manifest: "/manifest.json",
  openGraph: {
    title: "iptvprimego - Premium 4K Web Player",
    description: "Experience the best 4K Web Player access on all your devices. Stream premium content in ultra-high definition.",
    url: "https://iptvprimego.com",
    siteName: "iptvprimego",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "iptvprimego Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "iptvprimego - Premium 4K Web Player",
    description: "Experience the best 4K Web Player access on all your devices. Stream premium content in ultra-high definition.",
    images: ["/logo.png"],
    creator: "@iptvprimego",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    // Prefer reading verification code from environment; leave blank if unset
    google: process.env.GOOGLE_SITE_VERIFICATION || "",
  },
};

const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "iptvprimego",
  url: "https://iptvprimego.com",
  logo: "https://iptvprimego.com/logo.png",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#00E58F" />
        <meta name="msapplication-TileColor" content="#201047" />
        <meta name="msapplication-TileImage" content="/favicon-144x144.png" />
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <link rel="mask-icon" href="/favicon-circle.png" color="#00E58F" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gradient-to-br from-[#201047] via-[#2a1f66] to-[#4b1f7a] min-h-screen text-white`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:inline-block p-2 bg-white text-black rounded z-50"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main-content" role="main" className="pt-16">
          <PageTransitionProvider>{children}</PageTransitionProvider>
        </main>
        <BackToTop />
        <Footer />
      </body>
    </html>
  );
}
