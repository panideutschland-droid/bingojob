import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"),
  title: {
    default: "BinGoJob – Du wählst deinen Erfolg.",
    template: "%s | BinGoJob",
  },
  description:
    "BinGoJob – die Jobbörse von Hexfox.media. Treffen statt suchen: Finde deinen nächsten Job oder die passenden Talente.",
  openGraph: {
    siteName: "BinGoJob",
    locale: "de_DE",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de">
      <body className={`${inter.variable} font-sans`}>{children}</body>
    </html>
  );
}
