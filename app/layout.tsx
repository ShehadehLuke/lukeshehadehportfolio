import type { Metadata } from "next";
import { Geist, Geist_Mono, Edu_VIC_WA_NT_Hand, Neuton } from "next/font/google";
import "./globals.css";
import NavBar from "./components/nav";

const eduVicWaNtHand = Edu_VIC_WA_NT_Hand({
  variable: "--font-edu-vic-wa-nt-hand",
  subsets: ["latin"],
  weight: "400",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const neuton = Neuton({
  variable: "--font-neuton",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Luke Shehadeh",
  description: "Luke Shehadeh's Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={` ${eduVicWaNtHand.variable} ${neuton.className} antialiased`}
      >
        <NavBar />
        {children}
      </body>
    </html>
  );
}
