import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageTransitionProvider from "./providers";
import BackToTop from "@/components/BackToTop";
import { SpeedInsights } from "@vercel/speed-insights/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "iptvprimego - Premium 4K Web Player",
  description: "Experience the best 4K Web Player access on all your devices.",
  icons: {
    icon: "/favicon-circle.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-PP4T8WCDPE"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-PP4T8WCDPE');
          `}
        </Script>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gradient-to-br from-[#201047] via-[#2a1f66] to-[#4b1f7a] min-h-screen text-white`}
      >
        <Navbar />
        <main className="pt-16">
          <PageTransitionProvider>{children}</PageTransitionProvider>
        </main>
        <BackToTop />
        <Footer />
        <SpeedInsights />
      </body>
    </html>
  );
}