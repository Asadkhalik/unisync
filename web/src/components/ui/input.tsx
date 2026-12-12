import * as React from 'react';
import { cn } from '@/lib/utils';

/** Text input: 6px radius (inputs tier), WCAG 1.4.11 outline, cobalt focus ring. */
function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        'h-10 w-full min-w-0 rounded-sm border border-input bg-surface px-3 text-base text-ink md:text-sm',
        'transition-[border-color,box-shadow] duration-150 ease-entrance outline-none',
        'placeholder:text-slate',
        'focus-visible:border-cobalt focus-visible:ring-3 focus-visible:ring-cobalt/20 focus-visible:outline-none',
        'aria-invalid:border-danger aria-invalid:ring-danger/15',
        'disabled:cursor-not-allowed disabled:bg-subtle disabled:opacity-70',
        'file:mr-3 file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-ink',
        className,
      )}
      {...props}
    />
  );
}

export { Input };
