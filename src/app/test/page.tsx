"use client";

import { Gnb } from "@/components/layout/Gnb/Gnb";
import { Button } from "@/components/common/Button/Button";
import { Icon } from "@/components/common/Icon/Icon";
import { Input } from "@/components/common/Input/Input";
import { Plus, X, Check, Pencil } from "lucide-react";
import { TodoCheckItem } from "@/features/todo/components/TodoCheckItem";
import { TodoDetailItem, TodoListItem } from "@/features/todo/types/todo";
import { useState } from "react";
import { TodoCheckDetail } from "@/features/todo/components/TodoCheckDetail";

const initialDummyTodos: TodoListItem[] = [
  { id: 1, name: "비타민 챙겨 먹기", isCompleted: false },
  { id: 2, name: "맥주 마시기", isCompleted: true },
  { id: 3, name: "운동하기", isCompleted: false },
];

const initialDummyDetailTodos: TodoDetailItem[] = [
  {
    id: 1,
    name: "운동하기",
    isCompleted: false,
    memo: "러닝, 필라테스",
    imageUrl: "",
  },
  {
    id: 2,
    name: "비타민 챙겨 먹기",
    isCompleted: true,
    memo: "오메가3, 프로폴리스, 아연 챙겨먹기",
    imageUrl: "",
  },
];

export default function TestPage() {
  const [todos, setTodos] = useState(initialDummyTodos);
  const [detailTodos, setDetailTodos] = useState(initialDummyDetailTodos);

  const handleToggle = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo,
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
      <Gnb />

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
      </div>
    </div>
  );
}
