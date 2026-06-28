import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

/*
 * Fonts. Variable names --font-sans / --font-mono are consumed by globals.css
 * @theme inline block → font-sans / font-mono Tailwind utilities.
 *
 * To swap fonts per project: change localFont src here, or replace with
 * next/font/google (e.g. import { Inter, JetBrains_Mono } from "next/font/google").
 * Keep the variable names --font-sans / --font-mono consistent.
 */
const fontSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-sans",
  weight: "100 900",
});

const fontMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "base-ui",
  description: "Next.js 15 + Tailwind v4 + Untitled UI starter",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${fontSans.variable} ${fontMono.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
