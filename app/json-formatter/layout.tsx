import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Online JSON Formatter and Validator",
  description:
    "Format, beautify and validate JSON online for free. Easily make JSON data readable and detect syntax errors instantly.",
  keywords: [
    "JSON formatter",
    "JSON validator",
    "JSON beautifier",
    "format JSON online",
    "JSON editor",
    "free JSON formatter",
  ],
};

export default function JsonFormatterLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}