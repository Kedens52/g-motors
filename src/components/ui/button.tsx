import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-md)] text-[13px] font-medium tracking-[0.01em] no-underline transition-colors duration-[var(--duration)] ease-[var(--ease)] disabled:pointer-events-none disabled:opacity-45 min-h-12 px-5",
  {
    variants: {
      variant: {
        primary:
          "bg-graphite !text-white hover:bg-graphite-soft hover:!text-white focus-visible:!text-white visited:!text-white",
        secondary:
          "bg-surface !text-foreground border border-border hover:border-foreground/40 hover:bg-surface-secondary hover:!text-foreground",
        accent:
          "bg-brand-purple !text-white hover:brightness-110 hover:!text-white focus-visible:!text-white visited:!text-white",
        ghost:
          "bg-transparent !text-foreground hover:bg-surface-secondary hover:!text-foreground",
        light:
          "bg-white !text-graphite border border-border hover:bg-surface-secondary hover:!text-graphite",
        invert:
          "bg-white !text-graphite hover:bg-surface-secondary hover:!text-graphite",
      },
      size: {
        default: "min-h-12 px-5",
        sm: "min-h-10 px-4 text-[12px]",
        lg: "min-h-12 px-6 text-[14px]",
        icon: "h-12 w-12 p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size }), className)}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
