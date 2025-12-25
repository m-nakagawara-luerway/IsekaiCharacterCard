import { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface PrimaryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  isLoading?: boolean;
}

export function PrimaryButton({ children, isLoading, className, disabled, ...props }: PrimaryButtonProps) {
  return (
    <button
      className={cn(
        "w-full py-4 px-6 rounded-xl font-semibold text-base transition-all",
        "bg-blue-800 text-white shadow-sm",
        "hover:bg-blue-900",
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
