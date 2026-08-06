"use client";

import { Button } from "@/components/common/Button/Button";
import { Icon } from "@/components/common/Icon/Icon";
import { Input } from "@/components/common/Input/Input";
import { Plus } from "lucide-react";
import { useState } from "react";

interface TodoInputFormProps {
  onAdd: (name: string) => void;
}

export function TodoInputForm({ onAdd }: TodoInputFormProps) {
  const [inputValue, setInputValue] = useState("");

  const trimmedValue = inputValue.trim();
  const isActive = !!trimmedValue;
  const iconColor = isActive ? "text-white" : "";

  const handleAdd = () => {
    if (!trimmedValue) return;

    onAdd(trimmedValue);
    setInputValue("");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.nativeEvent.isComposing) {
      e.preventDefault();
      handleAdd();
    }
  };

  return (
    <div className="flex gap-4 mt-4 md: mt-6">
      <Input
        value={inputValue}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder="할 일을 입력해주세요"
        className="flex-1"
      />
      {/* 모바일: 아이콘만 */}
      <Button
        variant="addIcon"
        shape="squircle"
        active={isActive}
        onClick={handleAdd}
        className="md:hidden"
      >
        <Icon icon={Plus} className={iconColor} />
      </Button>

      {/* 태블릿 이상: 텍스트 포함 */}
      <Button
        variant="primary"
        active={isActive}
        onClick={handleAdd}
        className="hidden md:inline-flex"
      >
        <Icon icon={Plus} className={iconColor} /> 추가하기
      </Button>
    </div>
  );
}
