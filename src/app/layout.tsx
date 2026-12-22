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
  title: "Saransh Verma — Senior Accountant & Infrastructure Architect | Calgary",
  description: "Senior Accountant with 5+ years experience in AP, AR, reconciliations for multi-entity companies. SAP, Excel, SQL, Power BI skills. Self-hosted infrastructure on a Dell Precision 7820 — Xeon Gold 5120, 64GB RAM, dual GPU.",
  keywords: ["accountant","CPA","bookkeeping","financial modeling","Docker","self-hosting","Calgary","Phoenix Technology","Stride Capital"],
  authors: [{ name: "Saransh Verma", url: "https://saranshverma.com" }],
  openGraph: {
    title: "Saransh Verma — Senior Accountant & Infrastructure Architect",
    description: "Senior Accountant with 5+ years experience in AP, AR, and reconciliations. Self-hosted infrastructure on a Dell Precision 7820 — Xeon Gold 5120, 64GB RAM, dual GPU.",
    url: "https://saranshverma.com",
    siteName: "Saransh Verma",
    locale: "en_CA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Saransh Verma — Senior Accountant & Infrastructure Architect",
    description: "Senior Accountant with 5+ years experience. Self-hosted infrastructure, automation, and financial modeling.",
    creator: "@verma_saransh",
  },
  robots: {
    index: true,
    follow: true,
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
      <body className="min-h-full flex flex-col">
        {/* Apply saved theme before first paint to avoid flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: "try{if(localStorage.getItem('theme')==='dark'){document.documentElement.classList.add('dark')}}catch(e){}",
          }}
        />
        {children}
      </body>
    </html>
  );
}