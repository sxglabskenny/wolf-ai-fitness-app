import { cn } from "@/lib/utils/cn";

interface ProgressBarProps {
  value: number; // 0-100+
  className?: string;
  colorClassName?: string;
}

export function ProgressBar({ value, className, colorClassName }: ProgressBarProps) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div className={cn("mt-2.5 h-[7px] overflow-hidden rounded-full bg-surface-2", className)}>
      <div
        className={cn(
          "h-full rounded-full bg-gradient-to-r from-accent to-accent-strong transition-[width] duration-700 ease-out",
          colorClassName
        )}
        style={{ width: `${pct}%` }}
        role="progressbar"
        aria-valuenow={Math.round(pct)}
        aria-valuemin={0}
        aria-valuemax={100}
      />
    </div>
  );
}
