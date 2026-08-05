import { Button } from "@/components/common/Button/Button";
import { Icon } from "@/components/common/Icon/Icon";
import { ImageIcon, Plus } from "lucide-react";

interface NoImageProps {
  onAddClick?: () => void;
}

export function NoImage({ onAddClick }: NoImageProps) {
  return (
    <div className="relative w-full md:w-[384px] h-[311px] rounded-3xl border-2 border-dashed border-slate-300 bg-img-background flex items-center justify-center">
      <Icon icon={ImageIcon} className="w-16 h-16 text-slate-300" />
      <Button
        variant="addCircle"
        shape="circle"
        onClick={onAddClick}
        className="absolute bottom-3 right-3"
      >
        <Icon icon={Plus} />
      </Button>
    </div>
  );
}
