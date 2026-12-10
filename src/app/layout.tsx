import type { Metadata, Viewport } from "next";
import { Outfit, Monoton } from "next/font/google";
import "@fortawesome/fontawesome-free/css/fontawesome.min.css";
import "@fortawesome/fontawesome-free/css/solid.min.css";
import "@fortawesome/fontawesome-free/css/regular.min.css";
import "@fortawesome/fontawesome-free/css/brands.min.css";
import "../styles/MilAdditions.css";
import "./globals.css";
import "../styles/BootstrapGrid.css";
import "../styles/site.css";
import RightButtons from "@/components/RightButtons";
import RevealOnScroll from "@/components/RevealOnScroll";
import { site } from "@/content/site";
import { localBusinessJsonLd } from "@/lib/seo";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const monoton = Monoton({
  variable: "--font-monoton",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Home cleaning in Metro Vancouver`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_CA",
    siteName: site.name,
    title: `${site.name} | Home cleaning in Metro Vancouver`,
    description: site.description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#5A8CF5",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-CA" className={`${outfit.variable} ${monoton.variable}`} data-scroll-behavior="smooth">
      <body className="mil-tp-invert antialiased" suppressHydrationWarning>
        <a href="#main" className="q-skip-link">
          Skip to content
        </a>
        <div className="mil-body-isolation">
          {children}
          <RightButtons />
        </div>
        <RevealOnScroll />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd()) }}
        />
      </body>
    </html>
  );
}
