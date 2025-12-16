import "./globals.css";
import type { ReactNode } from "react";
import Layout from "@/components/layouts/Layout";

export const metadata = {
  title: "My Shop",
  description: "Shop example",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
