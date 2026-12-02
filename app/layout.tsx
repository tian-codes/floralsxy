import type { Metadata } from "next";
import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import "./globals.css";

export const metadata: Metadata = {
  title: "floralsxy",
  description: "Floral arrangements",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">
        <header className="px-8 pt-8">
          <Link href="/" className="text-2xl font-bold">
            florals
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
