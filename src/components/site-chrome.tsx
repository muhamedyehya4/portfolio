"use client";

import { usePathname } from "next/navigation";

/**
 * Wraps pages in the portfolio's container, background grid and dock,
 * except for /demos pages, which render full-screen with their own design.
 */
export function SiteChrome({ grid, nav, children }: { grid: React.ReactNode; nav: React.ReactNode; children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/demos")) return <>{children}</>;
  return (
    <>
      {grid}
      <div className="relative z-10 max-w-2xl mx-auto py-12 pb-24 sm:py-24 px-6">{children}</div>
      {nav}
    </>
  );
}
