/* eslint-disable @next/next/no-img-element */
interface EmptyStateProps {
  imageSrc: string;
  message: string;
  subMessage: string;
}

export function EmptyState({ imageSrc, message, subMessage }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-0 lg:py-6 md:py-16 gap-4 md:gap-6">
      <img src={imageSrc} alt={message} className="w-[120px] md:w-[240px]" />
      <p className="text-slate-400 text-center">
        {message}
        <br />
        {subMessage}
      </p>
    </div>
  );
}
