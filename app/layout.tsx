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
  title: {
    default: "ToolNest AI - Free Online Tools",
    template: "%s | ToolNest AI",
  },
  description:
    "Use free online tools to compress images, resize photos, convert JPG to PDF, merge PDF files and format JSON. Simple, fast and browser-based.",
  keywords: [
    "free online tools",
    "image compressor",
    "image resizer",
    "JPG to PDF",
    "Merge PDF",
    "JSON Formatter",
    "PDF tools",
  ],
  applicationName: "ToolNest AI",
  openGraph: {
    title: "ToolNest AI - Free Online Tools",
    description:
      "Your everyday digital toolkit. Compress images, manage PDFs and format JSON online.",
    siteName: "ToolNest AI",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};


export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
