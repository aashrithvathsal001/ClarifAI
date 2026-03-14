import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
import { CustomCursor } from "@/components/CustomCursor";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["800"], // Display 800 weight
  variable: "--font-syne",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"], // Body 300-500
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  title: "ClarifAI - AI Study Explainer",
  description: "Explain any academic topic with Gemini 2.5 Flash AI in seconds.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${syne.variable} ${dmSans.variable} font-sans antialiased bg-black text-white min-h-screen overflow-x-hidden`}>
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
