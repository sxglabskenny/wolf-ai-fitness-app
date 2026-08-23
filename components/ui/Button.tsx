import { type ButtonHTMLAttributes, forwardRef } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils/cn";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-all active:scale-[0.97] disabled:opacity-35 disabled:pointer-events-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2",
  {
    variants: {
      variant: {
        primary:
          "bg-gradient-to-br from-accent-strong to-accent text-[#1a1100] shadow-[0_8px_24px_-8px_rgba(231,163,62,0.55)] hover:shadow-[0_10px_28px_-6px_rgba(231,163,62,0.7)]",
        ghost: "bg-surface-2 text-ink border border-border-strong hover:bg-surface-hover",
        text: "bg-transparent text-ink-muted hover:text-ink px-1",
      },
      size: {
        default: "px-[22px] py-[14px] text-[14.5px]",
        sm: "px-[14px] py-[9px] text-[13px]",
      },
    },
    defaultVariants: { variant: "primary", size: "default" },
  }
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  block?: boolean;
  /** Render the child element (e.g. a Next.js Link) as the button instead of a <button>. */
  asChild?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, block, asChild, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size }), block && "w-full", className)}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
