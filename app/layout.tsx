import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Nelly Kigen - Nurse & Programming Enthusiast",
  description:
    "Nelly Kigen is a dedicated nurse pursuing a postgraduate top-up degree in nursing at the University of Central Lancashire, with a growing passion for programming in Python.",
  keywords:
    "Nelly Kigen, nurse, nursing, University of Central Lancashire, Python programming, healthcare, postgraduate",
  authors: [{ name: "Nelly Kigen" }],
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
