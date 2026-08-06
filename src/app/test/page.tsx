"use client";

import { Button } from "@/components/common/Button/Button";
import { Icon } from "@/components/common/Icon/Icon";
import { Input } from "@/components/common/Input/Input";
import { Plus, X, Check, Pencil } from "lucide-react";
import type { TodoListItem } from "@/features/todo/types/todo";
import { TodoCheckItem } from "@/features/todo/components/TodoCheckItem";
import { useState } from "react";
import { TodoCheckDetail } from "@/features/todo/components/TodoCheckDetail";
import { StatusBadge } from "@/features/todo/components/StatusBadge";
import { TodoInputForm } from "@/features/todo/components/TodoInputForm";
import {
  initialDummyDetailTodos,
  initialDummyTodos,
} from "@/features/todo/mocks/dummyTodos";
import { Memo } from "@/features/todo/components/Memo";

export default function TestPage() {
  const [todos, setTodos] = useState(initialDummyTodos);
  const [detailTodos, setDetailTodos] = useState(initialDummyDetailTodos);
  const [memoValue, setMemoValue] = useState(
    "오메가3, 프로폴리스, 아연 챙겨먹기",
  );

  const handleToggle = (todo: TodoListItem) => {
    setTodos((prev) =>
      prev.map((t) =>
        t.id === todo.id ? { ...t, isCompleted: !t.isCompleted } : t,
      ),
    );
  };

  const handleDetailToggle = (id: number) => {
    setDetailTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo,
      ),
    );
  };

  return (
    <div>
      <div className="p-10 space-y-10">
        {/* Icon  */}
        <section className="space-y-4">
          <h2 className="font-bold">Icons</h2>
          <div className="flex gap-4 items-center">
            <Icon icon={Plus} className="text-slate-800" />
            <Icon icon={X} className="text-danger" />
            <Icon icon={Check} className="text-success" />
            <Icon icon={Pencil} className="text-outline" />
          </div>
        </section>

        {/* Button */}
        <section className="space-y-4">
          <h2 className="font-bold">Buttons</h2>
          <div className="flex gap-4 items-center flex-wrap">
            <Button variant="primary" active={false}>
              <Icon icon={Plus} /> 추가하기
            </Button>
            <Button variant="primary" active={true}>
              <Icon icon={Plus} className="text-white" /> 추가하기
            </Button>
            <Button variant="danger">
              <Icon icon={X} className="text-white" /> 삭제하기
            </Button>
            <Button variant="success" active={false}>
              <Icon icon={Check} /> 수정 완료
            </Button>
            <Button variant="success" active={true}>
              <Icon icon={Check} /> 수정 완료
            </Button>
            <Button variant="addIcon" shape="squircle" active={false}>
              <Icon icon={Plus} />
            </Button>
            <Button variant="addIcon" shape="squircle" active={true}>
              <Icon icon={Plus} className="text-white" />
            </Button>
            <Button variant="addCircle" shape="circle">
              <Icon icon={Plus} />
            </Button>
            <Button variant="edit" shape="circle">
              <Icon icon={Pencil} className="text-white" />
            </Button>
          </div>
        </section>

        {/* Input */}
        <section className="space-y-4">
          <h2 className="font-bold">Input</h2>
          <Input placeholder="할 일을 입력해주세요" className="w-96" />
        </section>

        {/* TodoItem */}
        <section className="space-y-4">
          <h2 className="font-bold">TodoItem</h2>
          <div className="max-w-[588px] space-y-2">
            {todos.map((todo) => (
              <TodoCheckItem
                key={todo.id}
                todo={todo}
                onToggle={handleToggle}
                onClick={(id) => console.log("click", id)}
              />
            ))}
          </div>
        </section>

        {/* TodoCheckDetail */}
        <section className="space-y-4">
          <h2 className="font-bold">TodoCheckDetail</h2>
          <div className="max-w-[996px] space-y-2">
            {detailTodos.map((todo) => (
              <TodoCheckDetail
                key={todo.id}
                todo={todo}
                onToggle={handleDetailToggle}
              />
            ))}
          </div>
        </section>

        {/* TodoInputForm */}
        <section className="space-y-4">
          <h2 className="font-bold">TodoInputForm</h2>
          <div className="max-w-[996px]">
            <TodoInputForm onAdd={(name) => console.log("added:", name)} />
          </div>
        </section>

        {/* StatusBadge */}
        <section className="space-y-4">
          <h2 className="font-bold">StatusBadge</h2>
          <div className="flex gap-4 items-center">
            <StatusBadge status="TODO" />
            <StatusBadge status="DONE" />
          </div>
        </section>

        {/* Memo */}
        <section className="space-y-4">
          <h2 className="font-bold">Memo</h2>
          <Memo
            value={memoValue}
            onChange={(e) => setMemoValue(e.target.value)}
          />
        </section>
      </div>
    </div>
  );
}
