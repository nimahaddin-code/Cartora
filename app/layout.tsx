import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cartora",
  description: "A commerce operations dashboard for online stores."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
