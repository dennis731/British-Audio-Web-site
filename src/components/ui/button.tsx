import * as React from 'react';
import { cn } from '@/src/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'amber' | 'outline' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg' | 'icon';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'md', ...props }, ref) => {
    const variants = {
      default:
        'bg-slate-800 text-slate-100 hover:bg-slate-700 border border-slate-700/60 active:scale-[0.98]',
      amber:
        'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-semibold hover:from-amber-400 hover:to-amber-500 shadow-md shadow-amber-950/40 active:scale-[0.98]',
      outline:
        'border border-slate-700 text-slate-200 hover:bg-slate-800/80 hover:text-white active:scale-[0.98]',
      secondary:
        'bg-slate-900/80 text-slate-300 hover:bg-slate-800 border border-white/5 active:scale-[0.98]',
      ghost:
        'text-slate-400 hover:text-slate-100 hover:bg-white/5',
      danger:
        'bg-rose-950/60 text-rose-300 border border-rose-800/50 hover:bg-rose-900/60',
    };

    const sizes = {
      sm: 'h-8 px-3 text-xs rounded-md',
      md: 'h-9 px-4 py-2 text-xs font-medium rounded-lg',
      lg: 'h-11 px-6 text-sm font-medium rounded-lg',
      icon: 'h-9 w-9 p-0 flex items-center justify-center rounded-lg',
    };

    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-all duration-150 cursor-pointer disabled:pointer-events-none disabled:opacity-50 select-none',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';
