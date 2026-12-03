import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const asul = localFont({
  src: [
    { path: "../public/fonts/asul-regular.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/asul-bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-asul",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Umasari Rice Terrace Villa | Tabanan, Bali",
  description: "Stay among Bali's rice terraces at Umasari. Explore five room types, riverside pools, dining, yoga, and local experiences in Tabanan.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={asul.variable}>
      <body>{children}</body>
    </html>
  );
}
