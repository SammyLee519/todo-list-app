/* eslint-disable react-hooks/set-state-in-effect */
"use client";

/* eslint-disable @next/next/no-html-link-for-pages */
import { useEffect, useState } from "react";
import { Container } from "@/components/layout/Container/Container";
import { TodoCheckDetail } from "./TodoCheckDetail";
import { NoImage } from "./NoImage";
import { Memo } from "./Memo";
import { Button } from "@/components/common/Button/Button";
import { Icon } from "@/components/common/Icon/Icon";
import { Check, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { validateImage } from "../utils/validateImage";
import { useTodoDetail } from "../hooks/useTodoDetail";
import { TodoDetailItem } from "../types/todo";
import { useUpdateTodo, useUploadImage } from "../hooks/useUpdatetodo";
import { useDeleteTodo } from "../hooks/useDeleteTodo";

interface ItemDetailFormProps {
  itemId: string;
}

export function ItemDetailForm({ itemId }: ItemDetailFormProps) {
  const numbericId = Number(itemId);

  const { data, isLoading, error } = useTodoDetail(numbericId);
  const updateTodo = useUpdateTodo();
  const deleteTodo = useDeleteTodo();
  const uploadImage = useUploadImage();

  const [editValue, setEditValue] = useState<TodoDetailItem | null>(null);
  const router = useRouter();

  useEffect(() => {
    if (!data) return;

    setEditValue((prev) => prev ?? data);
  }, [data]);

  if (isLoading) {
    return <Container>불러오는 중...</Container>;
  }

  if (error) {
    return <Container>불러오지 못했습니다.</Container>;
  }

  const handleSubmitEdit = () => {
    if (!editValue) return;

    updateTodo.mutate(
      {
        itemId: editValue.id,
        data: {
          name: editValue.name,
          memo: editValue.memo ?? "",
          imageUrl: editValue.imageUrl ?? "",
          isCompleted: editValue.isCompleted,
        },
      },
      {
        onSuccess: () => {
          router.push("/");
        },
      },
    );
  };

  const handleDelete = () => {
    if (!editValue) return;

    deleteTodo.mutate(editValue.id, {
      onSuccess: () => {
        router.push("/");
      },
    });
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
      alert(error); //TODO: toast로 변경 예정
      return;
    }

    uploadImage.mutate(file, {
      onSuccess: (data) => {
        setEditValue((prev) => (prev ? { ...prev, imageUrl: data.url } : prev));
      },
      onError: () => {
        alert("이미지 업로드에 실패했습니다.");
      },
    });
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
          <Memo value={editValue.memo ?? ""} onChange={handleMemoChange} />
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
