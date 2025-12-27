import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Viral Shorts Agent Prompt",
  description:
    "Generate viral YouTube Shorts concepts and copy the master prompt for autonomous AI video creation."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
