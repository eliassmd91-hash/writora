import * as React from "react";

import { cn } from "@/lib/utils";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, interactive = false, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-2xl border border-white/10 bg-white/[0.045] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl",
          "sm:p-6",
          interactive &&
            "transition duration-200 ease-out hover:-translate-y-1 hover:border-cyan-300/25 hover:bg-white/[0.065] hover:shadow-[0_28px_90px_rgba(8,145,178,0.14)]",
          className
        )}
        {...props}
      />
    );
  }
);

Card.displayName = "Card";
