import * as React from "react";

import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, id, label, error, helperText, required, ...props }, ref) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const helperId = helperText ? `${inputId}-helper` : undefined;
    const errorId = error ? `${inputId}-error` : undefined;

    return (
      <div className="w-full space-y-2">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-slate-200"
          >
            {label}
            {required && <span className="ml-1 text-cyan-300">*</span>}
          </label>
        )}

        <input
          ref={ref}
          id={inputId}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={errorId ?? helperId}
          className={cn(
            "h-11 w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 text-sm text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] outline-none transition duration-200",
            "placeholder:text-slate-500",
            "hover:border-white/20 hover:bg-slate-950/75",
            "focus:border-cyan-300/60 focus:ring-4 focus:ring-cyan-300/10",
            "disabled:cursor-not-allowed disabled:opacity-55",
            error &&
              "border-rose-400/60 focus:border-rose-300/80 focus:ring-rose-400/10",
            className
          )}
          {...props}
        />

        {error ? (
          <p id={errorId} className="text-xs font-medium text-rose-300">
            {error}
          </p>
        ) : helperText ? (
          <p id={helperId} className="text-xs text-slate-500">
            {helperText}
          </p>
        ) : null}
      </div>
    );
  }
);

Input.displayName = "Input";
