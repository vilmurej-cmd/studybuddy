import type { Metadata } from "next";import "./globals.css";
export const metadata: Metadata = { title: "STUDY BUDDY — AI Homework & Study Coach", description: "Don't just get the answer. Understand it." };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="en" className="h-full"><body className="min-h-full flex flex-col bg-[#FAFAFA] text-[#1A1A2E] font-sans">{children}</body></html>; }
