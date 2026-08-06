import { TodoListItem } from "../types/todo";
import { TodoCheckToggle } from "./TodoCheckToggle";
import { cn } from "@/lib/cn";

interface TodoCheckItemProps {
  todo: TodoListItem;
  onToggle: (todo: TodoListItem) => void;
  onClick: (id: number) => void;
}

export function TodoCheckItem({ todo, onToggle, onClick }: TodoCheckItemProps) {
  const handleToggle = () => {
    console.log("TodoCheckItem toggle");
    onToggle(todo);
  };
  const handleClick = () => {
    console.log("TodoCheckItem toggle");
    onClick(todo.id);
  };

  return (
    <div
      onClick={handleClick}
      className={cn(
        "w-full h-[50px] rounded-[27px] border-2 border-outline flex items-center px-3 py-2 gap-4",
        todo.isCompleted ? "bg-violet-100" : "bg-white",
      )}
    >
      <TodoCheckToggle isCompleted={todo.isCompleted} onClick={handleToggle} />
      <p className={cn("text-slate-800", todo.isCompleted && "line-through")}>
        {todo.name}
      </p>
    </div>
  );
}
