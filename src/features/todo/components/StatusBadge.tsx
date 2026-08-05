import { cn } from "@/lib/cn";

interface StatusBadgeProps {
  status: "TODO" | "DONE";
}

const statusStyles = {
  TODO: "bg-lime-300 text-green-700",
  DONE: "bg-green-700 text-amber-300",
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-block px-[27px] pt-1 pb-[7px] rounded-full text-lg font-normal font-santokki",
        statusStyles[status],
      )}
    >
      {status}
    </span>
  );
}
