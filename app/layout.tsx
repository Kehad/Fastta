import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fastta - Chat to Order",
  description: "Seamless ordering experience",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Fastta KDS",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
