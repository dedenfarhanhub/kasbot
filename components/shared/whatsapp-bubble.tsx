import { cn } from "@/lib/utils";

interface WhatsAppBubbleProps {
  message: string;
  sender?: "user" | "bot";
  time?: string;
  className?: string;
}

export function WhatsAppBubble({
  message,
  sender = "user",
  time,
  className,
}: WhatsAppBubbleProps) {
  const isUser = sender === "user";

  return (
    <div
      className={cn(
        "flex",
        isUser ? "justify-end" : "justify-start",
        className
      )}
    >
      <div
        className={cn(
          "max-w-[85%] rounded-lg px-3 py-2 text-sm shadow-sm",
          isUser
            ? "rounded-tr-none bg-[#DCF8C6] text-foreground dark:bg-emerald-900/50"
            : "rounded-tl-none bg-white text-foreground dark:bg-slate-700"
        )}
      >
        <p className="whitespace-pre-wrap">{message}</p>
        {time && (
          <p className="mt-1 text-right text-[10px] text-muted">{time}</p>
        )}
      </div>
    </div>
  );
}
