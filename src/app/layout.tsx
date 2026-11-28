import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alex Vance | Gamified Portfolio & Quest Hub",
  description: "An interactive, gamified developer portfolio featuring quests, inventory, skill trees, mini-game, and adventurer log.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark h-full antialiased">
      <body className="min-h-full flex flex-col bg-slate-950 text-slate-100 font-sans selection:bg-amber-400 selection:text-slate-950">
        {children}
      </body>
    </html>
  );
}
