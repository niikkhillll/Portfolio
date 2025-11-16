import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import ThemeProvider from "@/components/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Nikhil Kumar Singh | Portfolio",
    template: "%s | Nikhil Kumar Singh",
  },
  description: "Web Developer and Data Analyst portfolio of Nikhil Kumar Singh.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Nikhil Kumar Singh | Portfolio",
    description: "Web Developer and Data Analyst portfolio of Nikhil Kumar Singh.",
    url: "https://example.com",
    siteName: "Nikhil Kumar Singh",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nikhil Kumar Singh | Portfolio",
    description: "Web Developer and Data Analyst portfolio of Nikhil Kumar Singh.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider>
          <header className="fixed inset-x-0 top-0 z-50 border-b border-black/10 bg-background/70 backdrop-blur-md">
            <nav className="mx-auto flex max-w-5xl items-center justify-between px-5 py-0">
              <a href="#home" className="flex items-center gap-2">
                <Image src="/logo1.png" alt="Logo" width={48} height={48} className="block h-12 w-12 object-contain" />
                <span className="sr-only">Home</span>
              </a>
              <div className="flex items-center gap-4 text-sm">
                <a href="#about" className="opacity-80 hover:opacity-100">About</a>
                <a href="#projects" className="opacity-80 hover:opacity-100">Projects</a>
                <a href="#contact" className="opacity-80 hover:opacity-100">Contact</a>
                <Separator orientation="vertical" className="h-5" />
              </div>
            </nav>
          </header>
          <main className="mx-auto max-w-6xl px-6 pt-16 pb-12">{children}</main>
          <footer className="mx-auto max-w-6xl px-6 py-8 text-sm opacity-70">
            © {new Date().getFullYear()} Nikhil Kumar Singh
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
