import { Sora, Public_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";
import { site } from "@/lib/site";

const heading = Sora({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
});

const body = Public_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "ParallaxRCM | Medical Billing and Revenue Cycle Management",
    template: "%s | ParallaxRCM",
  },
  description:
    "ParallaxRCM provides end to end medical billing, coding, credentialing and revenue cycle management for U.S. healthcare practices.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "ParallaxRCM | Medical Billing and Revenue Cycle Management",
    description:
      "End to end medical billing, coding, credentialing and revenue cycle management for U.S. healthcare practices.",
  },
};

export const viewport = {
  themeColor: "#0b2a4a",
};

export default function RootLayout({ children }) {
  const org = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    email: site.email,
    telephone: site.phone,
    description: site.tagline,
  };

  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <ChatWidget />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }}
        />
      </body>
    </html>
  );
}
