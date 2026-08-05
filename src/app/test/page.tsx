// src/app/test/page.tsx
import { Gnb } from "@/components/layout/Gnb/Gnb";
import { Button } from "@/components/common/Button/Button";
import { Icon } from "@/components/common/Icon/Icon";
import { Input } from "@/components/common/Input/Input";
import { Plus, X, Check, Pencil } from "lucide-react";

export default function TestPage() {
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
      </div>
    </div>
  );
}
