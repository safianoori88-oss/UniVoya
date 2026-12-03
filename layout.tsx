import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UniVoya",
  description: "Ton guide pour réussir ton installation et ta vie universitaire.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
