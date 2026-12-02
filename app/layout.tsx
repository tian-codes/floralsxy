import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import Link from "next/link";
import AccentRestorer from "@/components/AccentRestorer";
import Cursor from "@/components/Cursor";
import Sidebar from "@/components/Sidebar";
import "./globals.css";

const logoFont = Montserrat({ subsets: ["latin"], weight: "900" });

export const metadata: Metadata = {
  title: "floralsxy",
  description: "Floral arrangements",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">
        <AccentRestorer />
        <Cursor />
        <header className="px-8 pt-8">
          <Link href="/" className={`${logoFont.className} text-4xl font-black text-accent transition-colors duration-300`}>
            FLORALSXY
          </Link>
        </header>
        <div className="flex gap-12 px-8 pt-10">
          <Sidebar />
          <main className="flex-1">{children}</main>
        </div>
      </body>
    </html>
  );
}
