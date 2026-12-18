import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { MobileNav } from "@/components/layout/mobile-nav";
import { LocaleProvider } from "@/i18n/locale-provider";
import { getLocale } from "@/i18n/server";
import { getSessionUser } from "@/lib/session";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-poppins",
});

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"),
    title: {
      default:
        locale === "en"
          ? "BinGoJob – You choose your success."
          : "BinGoJob – Du wählst deinen Erfolg.",
      template: "%s | BinGoJob",
    },
    description:
      locale === "en"
        ? "BinGoJob – the job board by Hexfox.media. Matching instead of searching: find your next job or the right talent."
        : "BinGoJob – die Jobbörse von Hexfox.media. Treffen statt suchen: Finde deinen nächsten Job oder die passenden Talente.",
    openGraph: {
      siteName: "BinGoJob",
      locale: locale === "en" ? "en_US" : "de_DE",
      type: "website",
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const locale = await getLocale();
  const user = await getSessionUser();
  return (
    <html lang={locale}>
      <body className={`${inter.variable} ${poppins.variable} font-sans`}>
        <LocaleProvider initialLocale={locale}>
          <SiteHeader loggedIn={Boolean(user)} />
          <main className="min-h-[60vh]">{children}</main>
          <SiteFooter />
          <MobileNav />
        </LocaleProvider>
      </body>
    </html>
  );
}
