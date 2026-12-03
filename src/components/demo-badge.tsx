import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** Small floating tag so visitors know this is a portfolio demo. */
export function DemoBadge({ dark = false, position = "bottom-left" }: { dark?: boolean; position?: "bottom-left" | "bottom-right" | "top-right" }) {
  return (
    <Link
      href="/"
      className={cn(
        "fixed z-[60] inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-medium shadow-lg backdrop-blur-md transition-colors",
        position === "bottom-left" ? "bottom-4 left-4" : position === "bottom-right" ? "bottom-4 right-4" : "right-4 top-3",
        dark ? "border-white/10 bg-black/60 text-white/80 hover:text-white" : "border-black/10 bg-white/80 text-neutral-600 hover:text-neutral-900"
      )}
    >
      Demo by Mohamed Yehya
      <ArrowUpRight className="size-3" />
    </Link>
  );
}
