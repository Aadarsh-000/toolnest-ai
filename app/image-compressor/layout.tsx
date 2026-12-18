import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Image Compressor Online",
  description:
    "Compress images online for free. Reduce JPG and PNG image file sizes while maintaining good image quality. Fast and easy image compression.",
  keywords: [
    "image compressor",
    "compress image online",
    "reduce image size",
    "free image compressor",
    "JPG compressor",
    "PNG compressor",
  ],
};

export default function ImageCompressorLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}