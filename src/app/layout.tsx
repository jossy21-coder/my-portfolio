import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono, Syne } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import {
  PageReadyGate,
  PageReadyProvider,
} from "@/components/providers/PageReadyProvider";
import { PageLoader } from "@/components/layout/PageLoader";
import { siteConfig } from "@/data/site";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Yosef Mihiret — Full-Stack & AI",
  description: siteConfig.description,
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`dark ${syne.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-dvh antialiased transition-colors duration-500">
        <ThemeProvider>
          <PageReadyProvider>
            <PageLoader />
            <PageReadyGate>{children}</PageReadyGate>
          </PageReadyProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
