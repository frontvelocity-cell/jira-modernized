import * as React from 'react';
import { cn } from '../../lib/utils';

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<'input'>>(({ className, ...props }, ref) => {
  return (
    <input
      ref={ref}
      className={cn('flex h-11 w-full rounded-[var(--radius-2)] border border-[#F3F4F6] bg-white px-3 py-2 text-sm text-[#111827] shadow-sm placeholder:text-[#111827]/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DE3163]', className)}
      {...props}
    />
  );
});

Input.displayName = 'Input';

export { Input };