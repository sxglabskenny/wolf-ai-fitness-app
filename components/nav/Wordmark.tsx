import Link from "next/link";
import { cn } from "@/lib/utils/cn";

export function Wordmark({ className, compact }: { className?: string; compact?: boolean }) {
  return (
    <Link
      href="/"
      className={cn("flex items-center gap-2 font-display text-[17px] font-extrabold", className)}
    >
      <span
        className={cn(
          "flex items-center justify-center rounded-lg bg-gradient-to-br from-accent-strong via-accent to-[#8a5c1e] font-display text-[14px] font-extrabold text-[#171000]",
          compact ? "h-[22px] w-[22px] text-xs" : "h-[26px] w-[26px]"
        )}
      >
        W
      </span>
      WOLF<span className="text-accent">&nbsp;AI</span>
    </Link>
  );
}
