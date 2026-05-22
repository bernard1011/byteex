import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BYTEEX — Don't apologize for being comfortable.",
  description:
    "Consciously made butter soft loungewear staples for every day (or night). Free shipping on orders over $200.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body style={{ fontFamily: "system-ui, sans-serif" }} className="antialiased">
        {children}
      </body>
    </html>
  );
}
