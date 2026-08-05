interface MemoProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
}

export function Memo({ value, onChange }: MemoProps) {
  return (
    <div
      className="w-full md:w-[588px] h-[311px] rounded-3xl p-6 overflow-y-auto flex flex-col"
      style={{ backgroundImage: "url('/memo.svg')", backgroundSize: "cover" }}
    >
      <p className="text-center text-base font-extrabold text-amber-800 mb-4">
        Memo
      </p>
      <div className="flex-1 flex flex-col justify-center">
        <textarea
          value={value}
          onChange={onChange}
          className="w-full bg-transparent resize-none outline-none text-center"
          rows={1}
        />
      </div>
    </div>
  );
}
