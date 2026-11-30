import * as React from "react";
import { cn } from "@/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(
        "min-h-32 w-full rounded-xl bg-white/5 px-3 py-3 text-sm text-white ring-1 ring-white/10 outline-none placeholder:text-white/35 focus:ring-[#4cc9ff]",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
