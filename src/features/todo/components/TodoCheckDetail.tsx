import { cn } from "@/lib/cn";
import { TodoDetailItem } from "../types/todo";
import { TodoCheckToggle } from "./TodoCheckToggle";

interface TodoCheckDetailProps {
  todo: TodoDetailItem;
  onToggle: (id: number) => void;
}

export function TodoCheckDetail({ todo, onToggle }: TodoCheckDetailProps) {
  const handleToggle = () => onToggle(todo.id);

  return (
    <div
      className={cn(
        "w-full h-16 rounded-3xl border-2 border-outline flex items-center justify-center px-4 mt-4 md:mt-6 gap-4 ",
        todo.isCompleted ? "bg-violet-200" : "bg-white",
      )}
    >
      <TodoCheckToggle isCompleted={todo.isCompleted} onClick={handleToggle} />
      <p className={"text-slate-800 text-xl underline font-bold"}>
        {todo.name}
      </p>
    </div>
  );
}
