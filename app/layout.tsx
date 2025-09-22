// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kido Store | جلوبەرگێن زارۆکان",
  description: "باشترین جلوبەرگێن زارۆکان ب کوالیتیا بلند و بهایێن گونجای",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // **** GUHERTINA SEREKÎ LI VIR E ****
    <html lang="ku" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
