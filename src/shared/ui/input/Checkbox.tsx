import { forwardRef, InputHTMLAttributes } from 'react';

interface CheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, className = '', id, ...props }, ref) => {
    return (
      <div className="flex items-center">
        <input
          id={id}
          ref={ref}
          {...props}
          type="checkbox"
          className={`h-4 w-4 text-blue-600 focus:ring-blue-500 border-zinc-300 dark:border-zinc-700 rounded ${className}`}
        />
        {label && (
          <label htmlFor={id} className="ml-2 block text-sm text-zinc-700 dark:text-zinc-300">
            {label}
          </label>
        )}
      </div>
    );
  }
);

// В React DevTools он будет отображаться как Checkbox
Checkbox.displayName = 'Checkbox';
