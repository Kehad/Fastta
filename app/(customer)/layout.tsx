import React from "react";

export default function CustomerLayout({
  children,
}: Readonly<{ children: React.ReactNode }>): React.ReactElement {
  return (
    <div className="min-h-screen bg-surface-page sm:py-6 flex flex-col justify-start items-center">
      <main className="w-full max-w-md bg-surface min-h-screen sm:min-h-[850px] sm:rounded-3xl sm:shadow-xl sm:border sm:border-brand-border/80 overflow-hidden flex flex-col relative">
        {children}
      </main>
    </div>
  );
}
