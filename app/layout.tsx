import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { DirectionProvider } from "@/components/ui/direction";
import { Header } from "@/components/header";
import "./globals.css";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "همدرس",
  description: "خرید و فروش وسایل دست‌دوم دانشجویی",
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
      <body className="font-sans antialiased">
        <DirectionProvider direction="rtl">
          <ThemeProvider>
            <Header />
            <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
          </ThemeProvider>
        </DirectionProvider>
      </body>
    </html>
  );
}
