import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { DirectionProvider } from "@/components/ui/direction";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import "./globals.css";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.BETTER_AUTH_URL ?? "http://localhost:3000"),
  title: {
    default: "همدرس | خرید و فروش کتاب و وسایل دست‌دوم دانشجویی",
    template: "%s | همدرس",
  },
  description:
    "همدرس بازار خرید و فروش کتاب درسی، جزوه، لوازم مهندسی و وسایل دست‌دوم بین دانشجوهاست. آگهی رایگان ثبت کن یا ارزون‌تر بخر.",
  verification: { google: "WaGVla5DMBTT6DcE_g6gzKiPWUHdIUzEni4b-GvQcFc" },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: "همدرس",
    title: "همدرس | خرید و فروش کتاب و وسایل دست‌دوم دانشجویی",
    description: "کتاب ترم قبلت، به کار یک هم‌دانشگاهی میاد.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={vazirmatn.variable}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col overflow-x-clip font-sans antialiased">
        <DirectionProvider direction="rtl">
          <ThemeProvider>
            <Header />
            <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
              {children}
            </main>
            <Footer />
          </ThemeProvider>
        </DirectionProvider>
      </body>
    </html>
  );
}

<meta
  name="google-site-verification"
  content=""
/>;