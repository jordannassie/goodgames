import * as React from "react";
import { cn } from "@/lib/utils";

function Input({ className, type = "text", ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      className={cn(
        "h-11 w-full rounded-xl bg-white/5 px-3 text-sm text-white ring-1 ring-white/10 outline-none placeholder:text-white/35 focus:ring-[#4cc9ff]",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
