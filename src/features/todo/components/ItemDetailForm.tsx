"use client";

/* eslint-disable @next/next/no-html-link-for-pages */
import { useState } from "react";
import { initialDummyDetailTodos } from "../mocks/dummyTodos";
import { Container } from "@/components/layout/Container/Container";
import { TodoCheckDetail } from "./TodoCheckDetail";
import { NoImage } from "./NoImage";
import { Memo } from "./Memo";
import { Button } from "@/components/common/Button/Button";
import { Icon } from "@/components/common/Icon/Icon";
import { Check, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { validateImage } from "../utils/validateImage";

interface ItemDetailFormProps {
  itemId: string;
}

export function ItemDetailForm({ itemId }: ItemDetailFormProps) {
  const numbericId = Number(itemId);
  const foundTodo = initialDummyDetailTodos.find((t) => t.id === numbericId);

  const [editValue, setEditValue] = useState(foundTodo);
  const router = useRouter();

  const handleSubmitEdit = () => {
    // TODO: API 연동 예정
    router.push("/");
  };

  const handleDelete = () => {
    // TODO : API 연동 예정
    router.push("/");
  };

  if (!editValue) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-4">
        <p className="text-slate-400">할 일을 찾을 수 없습니다.</p>
        <a href="/" className="text-primary underline">
          목록으로 돌아가기
        </a>
      </div>
    );
  }

  const handleToggle = () => {
    setEditValue((prev) =>
      prev ? { ...prev, isCompleted: !prev.isCompleted } : prev,
    );
  };

  const handleMemoChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setEditValue((prev) => (prev ? { ...prev, memo: e.target.value } : prev));
  };

  const handleFileSelect = (file: File) => {
    const error = validateImage(file);
    if (error) {
      alert(error); // TODO: Toast로 교체 예정
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setEditValue((prev) =>
        prev ? { ...prev, imageUrl: reader.result as string } : prev,
      );
    };
    reader.readAsDataURL(file);
  };

  return (
    <Container className="bg-white min-h-screen">
      <div className="max-w-[996px] mx-auto">
        <TodoCheckDetail todo={editValue} onToggle={handleToggle} />
        <div className="flex flex-col md:flex-row justify-center gap-4 py-4 md:gap-6 md:py-6">
          {editValue.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={editValue.imageUrl}
              alt={editValue.name}
              className="w-full md:w-[384px] h-[311px] rounded-3xl object-cover"
            />
          ) : (
            <NoImage onFileSelect={handleFileSelect} />
          )}
          <Memo value={editValue.memo} onChange={handleMemoChange} />
        </div>

        <div className="flex justify-center md:justify-end gap-4 md:gap-6">
          <Button variant="success" active={true} onClick={handleSubmitEdit}>
            <Icon icon={Check} className="w-4 h-4" /> 수정완료
          </Button>
          <Button variant="danger" onClick={handleDelete}>
            <Icon icon={X} className="w-4 h-4" /> 삭제하기
          </Button>
        </div>
      </div>
    </Container>
  );
}
