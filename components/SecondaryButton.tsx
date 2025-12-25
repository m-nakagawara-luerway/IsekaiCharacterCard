import { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SecondaryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  isLoading?: boolean;
}

export function SecondaryButton({ children, isLoading, className, disabled, ...props }: SecondaryButtonProps) {
  return (
    <button
      className={cn(
        "w-full py-4 px-6 rounded-xl font-semibold text-base transition-all",
        "bg-white border border-slate-300 text-slate-700 shadow-sm",
        "hover:bg-slate-50 hover:border-slate-400",
        "active:scale-[0.98]",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        className
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? '処理中...' : children}
    </button>
  );
}
