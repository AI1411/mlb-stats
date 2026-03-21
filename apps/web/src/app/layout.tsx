import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MLB Stats JP",
  description: "MLB選手・チーム情報を日本語で快適に検索・閲覧・比較できるWebサービス",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="bg-gray-950 text-gray-100 antialiased">{children}</body>
    </html>
  );
}
