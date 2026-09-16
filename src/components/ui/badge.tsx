import * as React from 'react';
import { cn } from '@/src/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  key?: React.Key;
  children?: React.ReactNode;
  className?: string;
  variant?: 'default' | 'secondary' | 'outline' | 'emerald' | 'amber' | 'cyan' | 'destructive';
}

export function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  const variantStyles = {
    default: 'bg-slate-800 text-slate-200 border-white/10 hover:bg-slate-700',
    secondary: 'bg-white/5 text-slate-300 border-transparent hover:bg-white/10',
    outline: 'border-white/20 text-slate-300 hover:border-white/40',
    emerald: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    amber: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    cyan: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
    destructive: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
  };

  return (
    <div
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors whitespace-nowrap',
        variantStyles[variant],
        className
      )}
      {...props}
    />
  );
}
