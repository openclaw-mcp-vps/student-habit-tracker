import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "StudyStreak – Build Study Habits That Stick",
  description: "Track study sessions, earn points, build streaks, and improve your academic performance with gamified habit tracking."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="f1f1723a-cb80-4053-ace4-08cb2b163a07"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
