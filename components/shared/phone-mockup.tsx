import { cn } from "@/lib/utils";

interface PhoneMockupProps {
  children: React.ReactNode;
  className?: string;
}

export function PhoneMockup({ children, className }: PhoneMockupProps) {
  return (
    <div
      className={cn(
        "relative mx-auto w-[260px] rounded-[2rem] border-[6px] border-slate-800 bg-slate-900 p-2 shadow-xl sm:w-[280px]",
        className
      )}
    >
      <div className="absolute left-1/2 top-2 h-4 w-20 -translate-x-1/2 rounded-full bg-slate-800" />
      <div className="mt-4 overflow-hidden rounded-[1.4rem] bg-[#ECE5DD] dark:bg-slate-800">
        {children}
      </div>
    </div>
  );
}
