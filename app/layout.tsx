import type { Metadata } from "next";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import "./globals.css";

export const metadata: Metadata = {
  title: "TechQuizzes - Quizzes for Tech people",
  description:
    "Sharpen your networking, Linux, cloud, AI/ML and programming knowledge with short, focused quizzes.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <SiteNav />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
