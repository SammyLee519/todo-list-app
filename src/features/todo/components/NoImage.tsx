"use client";

import { Button } from "@/components/common/Button/Button";
import { Icon } from "@/components/common/Icon/Icon";
import { ImageIcon, Plus } from "lucide-react";
import { useRef } from "react";

interface NoImageProps {
  onFileSelect: (file: File) => void;
}

export function NoImage({ onFileSelect }: NoImageProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onFileSelect(file);
  };

  return (
    <div className="relative w-full md:w-[384px] h-[311px] rounded-3xl border-2 border-dashed border-slate-300 bg-img-background flex items-center justify-center">
      <Icon icon={ImageIcon} className="w-16 h-16 text-slate-300" />
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />
      <Button
        variant="addCircle"
        shape="circle"
        onClick={handleButtonClick}
        className="absolute bottom-3 right-3"
      >
        <Icon icon={Plus} />
      </Button>
    </div>
  );
}
