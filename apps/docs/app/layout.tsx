import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "../components/Sidebar";

// NJORD type stack: Inter for UI, JetBrains Mono for every number, tag and duration.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { template: "%s · NJORD Design System", default: "NJORD Design System" },
  description: "Component and style documentation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      {/*
        suppressHydrationWarning: browser extensions inject attributes onto
        <body> before React hydrates (ColorZilla adds cz-shortcut-listen,
        Grammarly and Dark Reader do the same), which React reports as a
        hydration mismatch. It applies to this element only (one level deep),
        so a real mismatch inside the app is still reported.
      */}
      <body className="flex h-full flex-col bg-slate-50 text-ink md:flex-row" suppressHydrationWarning>
        <Sidebar />
        <main className="min-h-0 min-w-0 flex-1 overflow-y-auto px-4 py-6 md:min-h-screen md:px-10 md:py-10">
          {children}
        </main>
      </body>
    </html>
  );
}
