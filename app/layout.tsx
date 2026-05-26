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
  title: "Atharva Chaudhari | Website Developer Portfolio",
  description: "Personal portfolio of Atharva Chaudhari, a Website Developer specializing in React, Next.js, and highly interactive modern web applications.",
  keywords: ["Atharva Chaudhari", "Website Developer", "React Developer", "Next.js", "Portfolio", "Frontend Developer", "Web Development"],
  authors: [{ name: "Atharva Chaudhari" }],
  openGraph: {
    title: "Atharva Chaudhari | Website Developer",
    description: "Personal portfolio showcasing interactive projects and software engineering skills.",
    type: "website",
  }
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
