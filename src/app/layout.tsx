import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// ★ここをVercelの本番URLに差し替え
const SITE_URL = "https://example.com";

export const metadata: Metadata = {
  title: "本八幡チェッカー",
  description: "10問であなたの本八幡度を診断！本八幡名人？地元民？新住民？観光客？",
  metadataBase: new URL(SITE_URL),

  openGraph: {
    title: "本八幡チェッカー",
    description: "10問であなたの本八幡度を診断！",
    url: SITE_URL,
    siteName: "本八幡チェッカー",
    locale: "ja_JP",
    type: "website",
    images: [
      {
        url: "/images/start.png",
        width: 1200,
        height: 630,
        alt: "本八幡チェッカー",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "本八幡チェッカー",
    description: "10問であなたの本八幡度を診断！",
    images: ["/images/start.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
