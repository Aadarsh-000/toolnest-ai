import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free JPG to PDF Converter Online",
  description:
    "Convert JPG and PNG images to PDF online for free. Combine multiple images into a single PDF document quickly and easily.",
  keywords: [
    "JPG to PDF",
    "convert JPG to PDF",
    "image to PDF converter",
    "PNG to PDF",
    "free JPG to PDF converter",
  ],
};

export default function JpgToPdfLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}