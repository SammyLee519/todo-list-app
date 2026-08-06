interface MemoProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
}

export function Memo({ value, onChange }: MemoProps) {
  return (
    <div
      className="w-full md:w-[588px] h-[311px] rounded-3xl p-6 flex flex-col"
      style={{
        backgroundImage: "url('/memo.svg')",
        backgroundSize: "cover",
      }}
    >
      <p className="text-center text-base font-extrabold text-amber-800 mb-4">
        Memo
      </p>

      <textarea
        value={value}
        onChange={onChange}
        placeholder="메모를 입력해주세요"
        className="flex-1 w-full bg-transparent resize-none outline-none text-center cursor-text"
      />
    </div>
  );
}
