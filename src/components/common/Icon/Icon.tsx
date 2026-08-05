import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

interface IconProps {
  icon: LucideIcon;
  className?: string;
  strokeWidth?: number;
}

export function Icon({
  icon: LucideIconComponent,
  className,
  strokeWidth = 2,
}: IconProps) {
  return (
    <LucideIconComponent
      className={cn("w-3 h-3", className)}
      strokeWidth={strokeWidth}
    />
  );
}
