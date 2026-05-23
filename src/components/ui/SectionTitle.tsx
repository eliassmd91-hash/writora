import * as React from "react";

import { cn } from "@/lib/utils";

export interface SectionTitleProps
  extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export function SectionTitle({
  className,
  title,
  subtitle,
  align = "left",
  ...props
}: SectionTitleProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
      {...props}
    >
      <h2 className="text-balance text-3xl font-semibold tracking-normal text-white sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-pretty text-base leading-7 text-slate-400 sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
