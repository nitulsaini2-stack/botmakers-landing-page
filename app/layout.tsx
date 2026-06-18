import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BotLeague",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Orbitron Font for Sci-Fi Gaming Look */}
        <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}