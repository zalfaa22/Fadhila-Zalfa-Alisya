import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "next-themes";

export const metadata: Metadata = {
  title: "Fadhila Zalfa Alisya — Frontend Developer & UI/UX Designer",
  description:
    "Portfolio Fadhila Zalfa Alisya — Frontend Developer, UI/UX Designer, dan Project Manager based in Malang, Indonesia. Mahasiswi Sistem Informasi Universitas Brawijaya.",
  keywords: ["frontend developer", "ui ux designer", "malang", "universitas brawijaya", "next.js", "react"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark">
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}