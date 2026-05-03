import type { Metadata } from "next";
import { Inter } from "next/font/google";
import type { ReactNode } from "react";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rabindradigital.com"),
  title: "Rabindra - Digital Marketing Specialist | Grow Your Business Online",
  description:
    "Helping Nepali business owners get consistent customers using proven digital marketing systems. Book your free strategy call today.",
  openGraph: {
    title: "Rabindra - Digital Marketing Specialist | Grow Your Business Online",
    description:
      "Helping Nepali business owners get consistent customers using proven digital marketing systems. Book your free strategy call today.",
    url: "https://rabindradigital.com",
    siteName: "Rabindra - Digital Marketing Specialist",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rabindra - Digital Marketing Specialist | Grow Your Business Online",
    description:
      "Helping Nepali business owners get consistent customers using proven digital marketing systems. Book your free strategy call today.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
