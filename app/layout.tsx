import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import MotionProvider from "@/components/shared/motion-provider";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
  display: "swap",
});

const siteUrl = "https://www.vriddhiassociates.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Vriddhi Associates | End-to-End Property Solutions in Chennai",
    template: "%s | Vriddhi Associates",
  },
  description:
    "Vriddhi Associates offers end-to-end property solutions, branding and marketing services, MSME business consulting, and multi-level car parking solutions in Chennai and Tamil Nadu.",
  applicationName: "Vriddhi Associates",
  authors: [{ name: "Vriddhi Associates" }],
  category: "business",
  alternates: {
    canonical: siteUrl,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Vriddhi Associates",
    title: "Vriddhi Associates | Your Trusted Property Partner in Chennai",
    description:
      "End-to-end property solutions, branding and marketing, MSME business consulting, and multi-level car parking in Chennai and Tamil Nadu.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Vriddhi Associates — Property, Branding, MSME Consulting and Parking Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vriddhi Associates | Your Trusted Property Partner in Chennai",
    description:
      "Property solutions, branding and marketing, MSME business consulting, and multi-level car parking in Chennai and Tamil Nadu.",
    images: ["/og-image.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#14213D",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${jakarta.variable} ${inter.variable} font-body bg-cream text-navy antialiased`}
      >
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
