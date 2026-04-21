import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "MASATO Esports Media",
  description: "大学生目線でeスポーツを深掘りするWebメディア",
  verification: {
    google: "DjHCBu1hgYgZLlkUbTz6nD3a7GS3ogzmxUYd278SC4I",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}