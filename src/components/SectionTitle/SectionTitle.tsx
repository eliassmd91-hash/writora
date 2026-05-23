import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const sectionTitleVariants = cva('', {
  variants: {
    size: {
      sm: 'text-lg',
      md: 'text-2xl',
      lg: 'text-3xl',
      xl: 'text-4xl',
    },
    align: {
      left: 'text-left',
      center: 'text-center',
      right: 'text-right',
    },
  },
  defaultVariants: {
    size: 'lg',
    align: 'left',
  },
});

export interface SectionTitleProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'>,
    VariantProps<typeof sectionTitleVariants> {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  badge?: React.ReactNode;
  accent?: boolean;
  children?: React.ReactNode;
}

const SectionTitle = React.forwardRef<HTMLDivElement, SectionTitleProps>(
  ({ className, size, align, title, subtitle, badge, accent = false, children, ...props }, ref) => {
    return (
      <div ref={ref} className={cn('mb-8 space-y-2', className)} {...props}>
        <div className={cn('flex items-center gap-3', align === 'center' && 'justify-center', align === 'right' && 'justify-end')}>
          {badge && <div className="flex items-center gap-2">{badge}</div>}
        </div>

        <h2
          className={cn(
            sectionTitleVariants({ size, align }),
            'font-bold tracking-tight',
            accent
              ? 'bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent'
              : 'text-slate-50'
          )}
        >
          {title}
        </h2>

        {subtitle && (
          <p
            className={cn(
              'text-slate-400',
              size === 'sm' && 'text-sm',
              size === 'md' && 'text-base',
              size === 'lg' && 'text-lg',
              size === 'xl' && 'text-xl'
            )}
          >
            {subtitle}
          </p>
        )}

        {children && <div className="pt-2">{children}</div>}
      </div>
    );
  }
);

SectionTitle.displayName = 'SectionTitle';

export interface SectionBadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger';
}

const SectionBadge = React.forwardRef<HTMLDivElement, SectionBadgeProps>(
  ({ className, children, variant = 'default', ...props }, ref) => {
    const variants = {
      default: 'bg-slate-800 text-slate-300',
      primary: 'bg-blue-500/20 text-blue-300',
      success: 'bg-emerald-500/20 text-emerald-300',
      warning: 'bg-amber-500/20 text-amber-300',
      danger: 'bg-red-500/20 text-red-300',
    };

    return (
      <span
        ref={ref}
        className={cn(
          'inline-block rounded-full px-3 py-1 text-xs font-medium',
          variants[variant],
          className
        )}
        {...props}
      >
        {children}
      </span>
    );
  }
);

SectionBadge.displayName = 'SectionBadge';

export { SectionTitle, SectionBadge };
