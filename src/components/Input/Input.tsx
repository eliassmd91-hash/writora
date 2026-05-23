import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const inputVariants = cva(
  'w-full rounded-lg border bg-slate-900 px-4 py-2.5 text-slate-50 placeholder-slate-500 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:cursor-not-allowed disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'border-slate-700 hover:border-slate-600 focus-visible:border-blue-500 focus-visible:ring-blue-500',
        error: 'border-red-500/50 hover:border-red-500 focus-visible:border-red-500 focus-visible:ring-red-500',
        success:
          'border-emerald-500/50 hover:border-emerald-500 focus-visible:border-emerald-500 focus-visible:ring-emerald-500',
      },
      size: {
        sm: 'text-sm',
        md: 'text-base',
        lg: 'text-lg',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  }
);

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'>,
    VariantProps<typeof inputVariants> {
  label?: string;
  error?: string;
  helperText?: string;
  icon?: React.ReactNode;
  isFilled?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, variant, size, label, error, helperText, icon, isFilled, ...props }, ref) => {
    const isError = error && error.length > 0;
    const variantToUse = isError ? 'error' : variant;

    return (
      <div className="w-full space-y-2">
        {label && (
          <label className="block text-sm font-medium text-slate-300">
            {label}
            {props.required && <span className="ml-1 text-red-500">*</span>}
          </label>
        )}
        <div className="relative flex items-center">
          {icon && <div className="absolute left-3 flex items-center text-slate-400">{icon}</div>}
          <input
            ref={ref}
            className={cn(
              inputVariants({ variant: variantToUse, size }),
              icon && 'pl-10',
              className
            )}
            {...props}
          />
        </div>
        {error && <p className="text-xs font-medium text-red-500">{error}</p>}
        {helperText && !error && <p className="text-xs text-slate-400">{helperText}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';

export { Input, inputVariants };
