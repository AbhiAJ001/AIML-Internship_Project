import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "AI Dungeon Story Generator | Interactive Fantasy Stories",
  description:
    "Forge interactive fantasy stories with AI. Choose genres, generate multiple story continuations, and craft your own epic adventure using GPT-powered language models.",
  keywords: ["AI", "story generator", "fantasy", "GPT", "interactive fiction", "text generation"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
