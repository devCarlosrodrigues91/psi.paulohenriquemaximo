import type { Metadata } from "next";
import "./globals.css";
import { profile } from "@/config/profile";

export const metadata: Metadata = {
  title: profile.seo.title,
  description: profile.seo.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}