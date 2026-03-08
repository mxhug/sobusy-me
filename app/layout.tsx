import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SoBusy.Me — Your calendar's bodyguard 🦥",
  description: "Create realistic fake meetings that protect your time. Look busy. Be free. Mo the Sloth approved.",
  openGraph: {
    title: "SoBusy.Me — So busy. So very, very busy. 🦥",
    description: "Fake meetings for your real calendar. Protect your focus time, dodge interruptions, look like a VP. Free to start.",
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
