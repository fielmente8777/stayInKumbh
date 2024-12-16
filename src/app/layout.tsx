import type { Metadata } from "next";
// import localFont from "next/font/local";
import "./globals.scss";
import { Call, Footer, NavBar, Whatsapp } from "@/components";
// import { Prompt } from "next/font/google"
// const geistSans = localFont({
//   src: "./fonts/GeistVF.woff",
//   variable: "--font-geist-sans",
//   weight: "100 900",
// });
// const geistMono = localFont({
//   src: "./fonts/GeistMonoVF.woff",
//   variable: "--font-geist-mono",
//   weight: "100 900",
// });


export const metadata: Metadata = {
  title: "Best Tents & Luxurious Accommodations in Mahakumbh Mela 2025",
  description: "Best & comfortable tent accommodations in MahaKumbh Mela for an authentic Kumbh experience. Book your stay for memorable moments with Era Camps Hospitality",
  alternates: {
    canonical: "https://tentinkumbh.com/",
    languages: {
      "en-US": "/",
      "hi-IN": "/hi",
    },
  },
  openGraph: {
    title: "Best Tents & Luxurious Accommodations in Mahakumbh Mela 2025",
    description: "Best & comfortable tent accommodations in MahaKumbh Mela for an authentic Kumbh experience. Book your stay for memorable moments with Era Camps Hospitality",
    url: "https://tentinkumbh.com/",
    images: [
      {
        url: "https://tentinkumbh.com/og.png",
        width: 800,
        height: 600,
        alt: "Best Tents &amp; Luxurious Accommodations in Mahakumbh Mela 2025",
      }
    ]
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`font-prompt antialiased`}
        suppressHydrationWarning={true}
      >
        <NavBar />
        {children}
        <Footer />
        <Whatsapp />
        <Call />
      </body>
    </html>
  );
}
