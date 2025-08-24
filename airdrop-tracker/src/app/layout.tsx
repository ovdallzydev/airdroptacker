import type { Metadata } from "next";
import { Inter, Orbitron } from "next/font/google";
import "./globals.css";


import Navbar from '@/components/DynamicNavbar';

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const orbitron = Orbitron({ subsets: ["latin"], variable: "--font-heading", weight: "700" });

export const metadata: Metadata = {
  title: "Airdrop Tracker",
  description: "Futuristic web app to track crypto airdrops",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${orbitron.variable} antialiased`}>
        <Navbar />
        <main className="pt-20 container mx-auto px-4 sm:px-6 lg:px-8">
          {children}
        </main>
      </body>
    </html>
  );
}
