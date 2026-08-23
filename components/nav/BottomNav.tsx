"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sun, CalendarDays, MessageSquare, BarChart3, User } from "lucide-react";
import { cn } from "@/lib/utils/cn";

const ITEMS = [
  { href: "/today", label: "Heute", icon: Sun },
  { href: "/plan", label: "Plan", icon: CalendarDays },
  { href: "/coach", label: "Coach", icon: MessageSquare },
  { href: "/progress", label: "Fortschritt", icon: BarChart3 },
  { href: "/profile", label: "Profil", icon: User },
] as const;

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed bottom-0 left-1/2 z-40 flex w-full max-w-shell -translate-x-1/2 justify-around border-t border-border bg-bg-elevated/85 px-2 pb-[max(env(safe-area-inset-bottom),10px)] pt-2.5 backdrop-blur-xl"
      aria-label="Hauptnavigation"
    >
      {ITEMS.map(({ href, label, icon: Icon }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex flex-col items-center gap-1 rounded-xl px-2.5 py-1.5 text-[10.5px] font-semibold text-ink-faint transition-colors",
              active && "text-accent"
            )}
            aria-current={active ? "page" : undefined}
          >
            <Icon size={21} strokeWidth={2} />
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
