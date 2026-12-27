import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import { Toaster } from "sonner";
import StructuredData from "@/components/seo/StructuredData";
import PageLoadering from "@/components/PageLoader";
import { ChatWidget } from "@/components/ai-chat/ChatWidget";
import Script from "next/script";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import { Suspense } from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
const BASE_URL = "https://www.dassdev.agency";

export const metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "DASS DEV. builds — Websites, Web Apps & Agentic AI",
    template: "%s | DASS DEV.",
  },
  description:
    "DASS DEV builds, designs, and maintains modern websites, web applications, and AI-powered digital solutions.",
  manifest: "/site.webmanifest",
  verification: {
    google: "RcNyzzvd_HOyBN3luWVtfRqBpV9nTSHYnpOSJmr_4Qc",
  },
  keywords: [
    "DASS DEV",
    "web development",
    "web design",
    "website development",
    "web applications",
    "agentic AI",
    "AI development",
    "startup websites",
  ],
  authors: [
    {
      name: "DASS DEV.",
    },
  ],
  creator: "DASS DEV.",
  publisher: "DASS DEV.",
  applicationName: "DASS DEV.",

  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "DASS DEV. builds - Websites, Web Apps & Agentic AI",
    description:
      "DASS DEV builds, designs, and maintains modern websites, web applications, and AI-powered digital solutions.",
    url: "/",
    siteName: "DASS DEV.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "DASS DEV. builds — Websites, Web Apps & Agentic AI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DASS DEV. builds — Websites, Web Apps & Agentic AI",
    description:
      "DASS DEV builds, designs, and maintains modern websites, web applications, and AI-powered digital solutions.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      {
        url: "/favicon.ico",
      },
      {
        url: "/web-app-manifest-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        url: "/web-app-manifest-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
    apple: "/web-app-manifest-192x192.png",
  },
};

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />

            <Script id="google-analytics" strategy="afterInteractive">
              {`

        window.dataLayer = window.dataLayer || [];

        function gtag(){dataLayer.push(arguments);}

        window.gtag = gtag;

        gtag('js', new Date());

        gtag('config', '${GA_ID}', {

          send_page_view: false

        });

      `}
            </Script>
                <Suspense fallback={<div/>}>

            <GoogleAnalytics />
                </Suspense>
          </>
        )}
        <PageLoadering />
        <ThemeProvider>
          <StructuredData />
          {children}
          <Toaster />
          <ChatWidget />
        </ThemeProvider>
      </body>
    </html>
  );
}
