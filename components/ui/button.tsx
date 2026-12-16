import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "motion-press inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-300 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98]",
  {
    variants: {
      variant: {
        default: "bg-aqua text-aqua-foreground hover:bg-aqua hover:ring-2 hover:ring-aqua hover:ring-offset-2 hover:ring-offset-background hover:shadow-[0_10px_30px_-14px_color-mix(in_oklab,var(--aqua)_75%,transparent)] hover:-translate-y-0.5 active:scale-[0.98] shadow-[0_8px_28px_-14px_rgb(var(--shadow-color)/0.55)]",
        brand: "bg-aqua text-aqua-foreground hover:bg-aqua hover:ring-2 hover:ring-aqua hover:ring-offset-2 hover:ring-offset-background hover:shadow-[0_10px_30px_-14px_color-mix(in_oklab,var(--aqua)_75%,transparent)] hover:-translate-y-0.5 active:scale-[0.98] shadow-[0_10px_28px_-18px_rgb(var(--shadow-color)/0.45)]",
        outline: "border border-aqua bg-aqua text-aqua-foreground hover:bg-aqua hover:ring-2 hover:ring-aqua hover:ring-offset-2 hover:ring-offset-background hover:shadow-[0_10px_30px_-14px_color-mix(in_oklab,var(--aqua)_75%,transparent)] hover:-translate-y-0.5 active:scale-[0.98]",
        secondary: "bg-aqua text-aqua-foreground hover:bg-aqua hover:ring-2 hover:ring-aqua hover:ring-offset-2 hover:ring-offset-background hover:shadow-[0_10px_30px_-14px_color-mix(in_oklab,var(--aqua)_75%,transparent)] hover:-translate-y-0.5 active:scale-[0.98]",
        ghost: "bg-aqua text-aqua-foreground hover:bg-aqua hover:ring-2 hover:ring-aqua hover:ring-offset-2 hover:ring-offset-background hover:shadow-[0_10px_30px_-14px_color-mix(in_oklab,var(--aqua)_75%,transparent)] hover:-translate-y-0.5 active:scale-[0.98]",
        link: "text-brand underline-offset-4 hover:underline hover:text-brand rounded-none",
        destructive: "bg-aqua text-aqua-foreground hover:bg-aqua hover:ring-2 hover:ring-aqua hover:ring-offset-2 hover:ring-offset-background hover:shadow-[0_10px_30px_-14px_color-mix(in_oklab,var(--aqua)_75%,transparent)] hover:-translate-y-0.5 active:scale-[0.98]",
      },
      size: {
        default: "h-10 px-5",
        sm: "h-8 px-3.5 text-xs",
        lg: "h-12 px-7 text-[0.95rem]",
        icon: "size-10",
        "icon-sm": "size-8",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
