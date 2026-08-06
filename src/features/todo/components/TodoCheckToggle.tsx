import { Check } from "lucide-react";
import { Icon } from "@/components/common/Icon/Icon";
import { cn } from "@/lib/cn";

interface TodoCheckToggleProps {
  isCompleted: boolean;
  onClick: () => void;
}

export function TodoCheckToggle({
  isCompleted,
  onClick,
}: TodoCheckToggleProps) {
  const handleToggleTodo = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    onClick();
  };

  return (
    <button
      onClick={handleToggleTodo}
      className={cn(
        "w-8 h-8 rounded-full border-2 border-outline flex items-center justify-center shrink-0",
        isCompleted ? "bg-primary" : "bg-yellow-50",
      )}
    >
      {isCompleted && <Icon icon={Check} className="text-white" />}
    </button>
  );
}
