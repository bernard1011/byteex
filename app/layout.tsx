import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const sofiaPro = localFont({
  src: [
    { path: "../fonts/SofiaProRegular.woff2", weight: "400" },
  ],
  variable: "--font-sofia-pro",
});

export const metadata: Metadata = {
  title: "BYTEEX — Don't apologize for being comfortable.",
  description:
    "Consciously made butter soft loungewear staples for every day (or night). Free shipping on orders over $200.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sofiaPro.variable}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}