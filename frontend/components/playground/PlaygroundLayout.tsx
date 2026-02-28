"use client";

import { PlaygroundSidebar } from "./PlaygroundSidebar";

export function PlaygroundLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-1 overflow-hidden">
      <PlaygroundSidebar />
      <main className="flex-1 overflow-y-auto flex flex-col min-h-0">
        {children}
      </main>
    </div>
  );
}
