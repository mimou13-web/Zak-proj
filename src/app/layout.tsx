import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageTransitionProvider from "./providers";
import BackToTop from "@/components/BackToTop";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "iptvprimego",
  description: "Best IPTV Service Subscription - iptvprimego",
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
    <html lang="en" id="top">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gradient-to-br from-[#201047] via-[#2a1f66] to-[#4b1f7a] min-h-screen text-white`}
            >
        <Navbar />
        <main className="pt-16">
          <PageTransitionProvider>{children}</PageTransitionProvider>
        </main>
        <BackToTop />
        <Footer />
      </body>
    </html>
  );
}
