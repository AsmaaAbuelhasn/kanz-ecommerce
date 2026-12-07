import type { Metadata } from "next";
import { Cormorant_Garamond, IBM_Plex_Sans_Arabic, Inter, Geist } from "next/font/google";
import "./globals.css";
import Navbar from "../component/Navbar/Navbar";
import Footer from './../component/Footer/Footer';
import { cn } from "@/lib/utils";
import { Suspense } from "react";
import Providers from "@/app/Providers"
import ScrollToTop from "@/scroll/ScrollToTop";
import { SessionProvider } from "next-auth/react";
import CartCountProvider from "@/Context/Cart";


const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-plex-arabic",
  subsets: ["arabic"],
  weight: ["400", "500"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const title = "KANZ | Luxury Fashion, Home & Beauty";
const description =
  "Shop KANZ, a world of treasures. Discover women's fashion, men's style, home, and beauty — curated luxury with worldwide shipping.";

export const metadata: Metadata = {
  title: {
    default: title,
    template: "%s | KANZ",
  },
  description,
  applicationName: "KANZ",
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  openGraph: {
    title,
    description,
    siteName: "KANZ",
    locale: "en_US",
    type: "website",
    ...(siteUrl ? { url: siteUrl } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", cormorant.variable, inter.variable, plexArabic.variable, "font-sans", geist.variable)}
    >
      <body className="flex min-h-full flex-col bg-brand-ivory font-body text-brand-charcoal">
        <CartCountProvider>
      <Providers>
      <Suspense fallback={<div className="h-20" />}>
      <Navbar />
      </Suspense>
       <ScrollToTop/>
     {children}

     <Footer/>

     </Providers>
     </CartCountProvider>
      </body>
    </html>
  );
}
