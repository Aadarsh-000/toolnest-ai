import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free PDF Merger Online",
  description:
    "Merge multiple PDF files into one document online for free. Combine PDF files quickly and securely in your browser.",
  keywords: [
    "merge PDF",
    "PDF merger",
    "combine PDF files",
    "join PDF online",
    "free PDF merger",
  ],
};

export default function MergePdfLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}