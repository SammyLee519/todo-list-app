import { cn } from "@/lib/cn";
import type { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement>;

export function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={cn(
        "h-[52.5px] rounded-3xl border-2 border-outline bg-slate-100 px-5 text-base text-slate-800 shadow-[4px_4px_0_0_var(--color-outline)] placeholder:text-slate-400 focus:outline-none",
        className,
      )}
      {...props}
    />
  );
}
