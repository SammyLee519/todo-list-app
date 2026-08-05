import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn("max-w-[1200px] mx-auto w-full px-4 md:px-6", className)}
    >
      {children}
    </div>
  );
}
