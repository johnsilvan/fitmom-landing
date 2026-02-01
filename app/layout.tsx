import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "FitMom AI - Your AI Fitness Coach for New Moms",
  description: "Safe, postpartum workouts with real-time form tracking. No gym. No guesswork. Just your phone.",
  keywords: ["postpartum fitness", "new mom workout", "AI fitness coach", "camera workout tracking", "postpartum exercise"],
  openGraph: {
    title: "FitMom AI - Your AI Fitness Coach for New Moms",
    description: "Safe, postpartum workouts with real-time form tracking.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
