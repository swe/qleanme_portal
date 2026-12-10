import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./../styles/MilAdditions.css"
import "./../styles/BootstrapGrid.css"
import RightButtons from "@/components/RightButtons";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
<<<<<<< Updated upstream
  title: "QleanMe Cleaning Technologies Inc.",
  description: "Professional and eco-friendly cleaning solutions for homes and businesses.",
  openGraph: {
    title: "QleanMe Cleaning Technologies Inc.",
    description: "Professional and eco-friendly cleaning solutions for homes and businesses.",
    images: [
      {
        url: "https://qlean.me/img/qleanme-og.jpg",
        width: 1200,
        height: 630,
        alt: "QleanMe Cleaning Technologies Inc.",
      },
    ],
=======
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Home cleaning services in Metro Vancouver`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_CA",
    siteName: site.name,
    title: `${site.name} | Home cleaning services in Metro Vancouver`,
    description: site.description,
    url: "/",
>>>>>>> Stashed changes
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="mil-tp-invert antialiased" suppressHydrationWarning>
        <div className="mil-body-isolation">
          {children}
          <RightButtons />
        </div>
      </body>

    </html>
  );
}
