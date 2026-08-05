"use client";

import { useState } from "react";
import { Container } from "@/components/layout/Container/Container";
import { TodoInputForm } from "@/features/todo/components/TodoInputForm";
import { StatusBadge } from "@/features/todo/components/StatusBadge";
import { TodoCheckItem } from "@/features/todo/components/TodoCheckItem";
import { EmptyState } from "@/features/todo/components/EmptyState";
import { initialDummyTodos } from "@/features/todo/mocks/dummyTodos";
import type { TodoListItem } from "@/features/todo/types/todo";

export default function Home() {
  const [todos, setTodos] = useState<TodoListItem[]>(initialDummyTodos);

  const todoList = todos.filter((t) => !t.isCompleted);
  const doneList = todos.filter((t) => t.isCompleted);

  const handleAddTodo = (name: string) => {
    const newTodo: TodoListItem = {
      id: Math.max(0, ...todos.map((t) => t.id)) + 1,
      name,
      isCompleted: false,
    };
    setTodos((prev) => [...prev, newTodo]);
  };

  const handleToggleTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, isCompleted: !t.isCompleted } : t,
      ),
    );
  };

  const handleClickTodo = (id: number) => {
    console.log("go to detail", id);
    // TODO: router.push(`/items/${id}`)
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
