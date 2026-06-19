import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Saransh Verma — Accountant & Homelab Architect",
  description: "Personal website of Saransh Verma, accountant and homelab enthusiast based in Calgary, Alberta. Self-hosted infrastructure, financial modeling, and more.",
  openGraph: {
    title: "Saransh Verma — Accountant & Homelab Architect",
    description: "Personal website of Saransh Verma, accountant and homelab enthusiast based in Calgary, Alberta. Self-hosted infrastructure, financial modeling, and more.",
    url: "https://saranshverma.com",
    siteName: "Saransh Verma",
    locale: "en_CA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Saransh Verma — Accountant & Homelab Architect",
    description: "Personal website of Saransh Verma, accountant and homelab enthusiast based in Calgary, Alberta.",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
