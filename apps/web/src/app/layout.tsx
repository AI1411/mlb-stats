import type { Metadata, Viewport } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "MLB Stats JP",
    template: "%s | MLB Stats JP",
  },
  description:
    "MLB選手・チーム情報を日本語で快適に検索・閲覧・比較できるWebサービス",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0f1a" },
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
  ],
  colorScheme: "dark light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var d=document.documentElement;var m=window.matchMedia('(prefers-color-scheme:dark)');d.classList.toggle('dark',m.matches);d.classList.toggle('light',!m.matches);m.addEventListener('change',function(e){d.classList.toggle('dark',e.matches);d.classList.toggle('light',!e.matches)})}catch(e){}})()`,
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col bg-(--color-midnight) text-(--color-text-primary) antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
