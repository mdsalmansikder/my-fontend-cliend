import * as React from "react";
import { cn } from "@/lib/utils";

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, id, children, ...props }, ref) => {
    const generatedId = React.useId();
    const selectId = id || generatedId;

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label
            htmlFor={selectId}
            className="block text-sm font-medium text-[#111827] dark:text-gray-200"
          >
            {label}
          </label>
        )}
        <select
          id={selectId}
          ref={ref}
          className={cn(
            "flex h-11 w-full rounded-xl border bg-white px-3.5 py-2 text-sm text-[#111827] transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#111C16] dark:text-gray-100",
            error
              ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
              : "border-[#E5E7EB] dark:border-[#22352A]",
            className
          )}
          {...props}
        >
          {children}
        </select>
        {error && (
          <p className="text-xs font-medium text-red-600 dark:text-red-400">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Select.displayName = "Select";
