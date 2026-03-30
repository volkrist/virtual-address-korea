import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "South Korea Virtual Address & Mail Forwarding",
  description:
    "Receive mail at a South Korea address. Scanning, forwarding worldwide, and optional business presence for remote founders and international clients.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakarta.variable}>
      <body className={`${plusJakarta.className} min-h-screen bg-neutral-950 text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}
