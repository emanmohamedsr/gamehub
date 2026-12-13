import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import RootProvider from "@/providers";
import { NavBar } from "@/components/layout";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? "https://gamehub-nextjs-v0.vercel.app"),
  title: {
    default: "GameHub",
    template: "%s | GameHub",
  },
  description: "Discover, search and explore thousands of games.",
  openGraph: {
    siteName: "GameHub",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <RootProvider>
          <>
            <NavBar />
            <main className="h-[calc(100vh-65px)]">
                {children}
            </main>
          </>
        </RootProvider>
      </body>
    </html>
  );
}
