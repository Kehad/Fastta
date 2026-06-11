import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fastta — QR messaging for businesses",
  description: "Let customers message you by scanning a QR code. No app required.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
