import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Image Resizer Online",
  description:
    "Resize images online for free. Easily change photo dimensions and image size using our fast and simple online image resizer.",
  keywords: [
    "image resizer",
    "resize image online",
    "photo resizer",
    "change image dimensions",
    "free image resizer",
  ],
};

export default function ImageResizerLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}