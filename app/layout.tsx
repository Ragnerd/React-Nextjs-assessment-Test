import "./globals.css";
import type { ReactNode } from "react";
import Header from "@/components/layouts/Header";

export const metadata = {
  title: "My Shop",
  description: "Shop example",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <Header />
        {children}
      </body>
    </html>
  );
}
