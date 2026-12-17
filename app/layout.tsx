import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NTPU Software Engineering | Course Impact Survey",
  description: "Bilingual end-of-course feedback for course improvement.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
