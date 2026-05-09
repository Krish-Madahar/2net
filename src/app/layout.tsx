import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/shared/Providers";

export const metadata: Metadata = {
  title: {
    default: "2Net - Watch TV Shows & Movies Online",
    template: "%s | 2Net",
  },
  description:
    "Watch Netflix-style movies and TV shows online or stream right to your smart TV, game console, PC, Mac, mobile, tablet and more.",
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "2Net - Watch TV Shows & Movies Online",
    description:
      "Watch Netflix-style movies and TV shows online. Unlimited streaming of award-winning content.",
    type: "website",
    siteName: "2Net",
  },
  twitter: {
    card: "summary_large_image",
    title: "2Net - Watch TV Shows & Movies Online",
    description: "Unlimited movies, TV shows, and more. Watch anywhere. Cancel anytime.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#141414] text-white">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}