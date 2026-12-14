import type { Metadata, Viewport } from "next";
import { Outfit, Monoton, Bricolage_Grotesque } from "next/font/google";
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

const display = Bricolage_Grotesque({
  variable: "--font-display",
  weight: ["600", "800"],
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
    default: `${site.name} | Condo cleaning in Downtown Vancouver`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_CA",
    siteName: site.name,
    title: `${site.name} | Condo cleaning in Downtown Vancouver`,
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
  themeColor: "#0B0B0F",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-CA" className={`${outfit.variable} ${display.variable} ${monoton.variable}`} data-scroll-behavior="smooth">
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
