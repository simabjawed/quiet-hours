import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Quiet Hours",
  description: "App with Tailwind",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
