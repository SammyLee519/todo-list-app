// src/components/common/Button/Button.tsx
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";
import type { ButtonHTMLAttributes, ReactNode } from "react";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 border-2 border-outline font-bold transition-colors disabled:cursor-not-allowed",
  {
    variants: {
      variant: {
        primary: "",
        success: "",
        danger: "bg-danger text-white",
        addIcon: "",
        addCircle: "bg-slate-200 text-slate-500 border-none",
        edit: "bg-outline/50 text-white",
      },
      active: {
        true: "",
        false: "",
      },
      shape: {
        rect: "rounded-3xl w-[168px] h-14 text-base shadow-[4px_4px_0_0_var(--color-outline)]",
        squircle:
          "rounded-3xl w-14 h-14 p-0 shadow-[4px_4px_0_0_var(--color-outline)]",
        circle: "rounded-full w-14 h-14 p-0",
      },
    },
    compoundVariants: [
      {
        variant: "primary",
        active: false,
        className: "bg-slate-200 text-slate-800",
      },
      { variant: "primary", active: true, className: "bg-primary text-white" },
      {
        variant: "success",
        active: false,
        className: "bg-slate-200 text-slate-800",
      },
      {
        variant: "success",
        active: true,
        className: "bg-success text-slate-900",
      },
      { variant: "addIcon", className: "bg-slate-200" },
      { variant: "addIcon", active: true, className: "bg-primary text-white" },
    ],
    defaultVariants: {
      variant: "primary",
      active: true,
      shape: "rect",
    },
  },
);

interface ButtonProps
  extends
    ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  children?: ReactNode;
}

export function Button({
  variant,
  active,
  shape,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, active, shape }), className)}
      {...props}
    >
      {children}
    </button>
  );
}
