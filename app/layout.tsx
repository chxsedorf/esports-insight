import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "E-SPORTS INSIGHT",
  description: "eスポーツの今を、深く、わかりやすく伝えるWebメディア",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
