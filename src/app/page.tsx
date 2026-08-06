"use client";

import { Container } from "@/components/layout/Container/Container";
import { TodoInputForm } from "@/features/todo/components/TodoInputForm";
import { StatusBadge } from "@/features/todo/components/StatusBadge";
import { TodoCheckItem } from "@/features/todo/components/TodoCheckItem";
import { EmptyState } from "@/features/todo/components/EmptyState";
import type { TodoListItem } from "@/features/todo/types/todo";
import { useTodoList } from "@/features/todo/hooks/useTodoList";
import { useCreateTodo } from "@/features/todo/hooks/useCreateTodo";
import { useUpdateTodo } from "@/features/todo/hooks/useUpdatetodo";
import { useRouter } from "next/navigation";

export default function Home() {
  const { data: todos, isLoading, error } = useTodoList();
  const createTodo = useCreateTodo();
  const updateTodo = useUpdateTodo();

  const router = useRouter();

  if (isLoading) {
    return (
      <Container>
        {" "}
        ``
        <p>불러오는 중...</p>
      </Container>
    );
  }

  if (error) {
    return (
      <Container>
        <p>목록을 불러오지 못했습니다.</p>
      </Container>
    );
  }

  const todoList = (todos ?? []).filter((t) => !t.isCompleted);
  const doneList = (todos ?? []).filter((t) => t.isCompleted);

  const handleAddTodo = (name: string) => {
    createTodo.mutate({ name });
  };

  const handleToggleTodo = (todo: TodoListItem) => {
    console.log("toggle", todo);

    updateTodo.mutate({
      itemId: todo.id,
      data: {
        isCompleted: !todo.isCompleted,
      },
    });
  };

  const handleClickTodo = (id: number) => {
    console.log("click", id);
    router.push(`/items/${id}`);
  };

  return (
    <Container>
      <TodoInputForm onAdd={handleAddTodo} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-6 mt-10">
        {/* TO DO 섹션 */}
        <section className="space-y-4">
          <StatusBadge status="TODO" />
          {todoList.length === 0 ? (
            <EmptyState
              imageSrc="/empty-todo.svg"
              message="할 일이 없어요."
              subMessage="TODO를 새롭게 추가해주세요!"
            />
          ) : (
            <div className="space-y-4">
              {todoList.map((todo) => (
                <TodoCheckItem
                  key={todo.id}
                  todo={todo}
                  onToggle={handleToggleTodo}
                  onClick={handleClickTodo}
                />
              ))}
            </div>
          )}
        </section>

        {/* DONE 섹션 */}
        <section className="space-y-4 mt-12 lg:mt-0">
          <StatusBadge status="DONE" />
          {doneList.length === 0 ? (
            <EmptyState
              imageSrc="/empty-done.svg"
              message="아직 다 한 일이 없어요."
              subMessage="해야 할 일을 체크해보세요!"
            />
          ) : (
            <div className="space-y-4">
              {doneList.map((todo) => (
                <TodoCheckItem
                  key={todo.id}
                  todo={todo}
                  onToggle={handleToggleTodo}
                  onClick={handleClickTodo}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </Container>
  );
}
