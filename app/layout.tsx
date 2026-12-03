import type { Metadata, Viewport } from "next";
import { Fraunces, Inter, Noto_Naskh_Arabic, Noto_Nastaliq_Urdu } from "next/font/google";
import "./globals.css";
import AnnouncementBar from "@/components/AnnouncementBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import CookieBanner from "@/components/CookieBanner";
import { site } from "@/lib/content";

// Only the Latin fonts are preloaded. The Arabic and Urdu faces are large (the Urdu one is about 240 KB), so they
// load on demand when a page actually shows that script, with a system fallback in the meantime.
const heading = Fraunces({ subsets: ["latin"], weight: ["600"], variable: "--font-heading", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const naskh = Noto_Naskh_Arabic({ subsets: ["arabic"], variable: "--font-arabic", display: "swap", preload: false });
const nastaliq = Noto_Nastaliq_Urdu({ subsets: ["arabic"], variable: "--font-urdu", display: "swap", preload: false });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#4e0303",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Online Istikhara and Islamic Guidance | Istikhara Today",
  description: "Online istikhara and Islamic guidance by phone and WhatsApp.",
  openGraph: {
    siteName: site.brand,
    locale: "en_GB",
    type: "website",
    images: [{ url: `${site.url}/uploads/2021/07/istikharatoday.com.webp?v=3`, width: 1200, height: 630, alt: "Istikhara Today — Online Istikhara and Islamic Guidance" }],
  },
  twitter: {
    card: "summary_large_image",
    images: [`${site.url}/uploads/2021/07/istikharatoday.com.webp?v=3`],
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
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable} ${naskh.variable} ${nastaliq.variable}`}>
      <head>
        <link rel="sitemap" type="application/xml" title="Sitemap" href="/sitemap.xml" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
var c = null;
try { c = localStorage.getItem('cookie-consent-v1'); } catch (e) {}
var s = c === 'accepted' ? 'granted' : 'denied';
gtag('consent', 'default', {
  analytics_storage: s,
  ad_storage: s,
  ad_user_data: s,
  ad_personalization: s,
  functionality_storage: 'granted',
  security_storage: 'granted',
  wait_for_update: 500
});
gtag('js', new Date());`,
          }}
        />
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-P3W5R3DD"
        />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <AnnouncementBar />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingContact />
        <CookieBanner />
      </body>
    </html>
  );
}
