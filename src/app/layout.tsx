import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./../styles/MilAdditions.css"
import "./../styles/BootstrapGrid.css"
import RightButtons from "@/components/RightButtons";
import GlobalLoader from "@/components/GlobalLoader";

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
        <GlobalLoader />
        <div className="mil-body-isolation">
          {children}
          <RightButtons />
        </div>
      </body>
    </html>
  );
}
