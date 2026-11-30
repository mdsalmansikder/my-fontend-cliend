import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, hint, id, ...props }, ref) => {
    const generatedId = React.useId();
    const inputId = id || generatedId;

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-[#111827] dark:text-gray-200"
          >
            {label}
          </label>
        )}
        <input
          id={inputId}
          ref={ref}
          className={cn(
            "flex h-11 w-full rounded-xl border bg-white px-3.5 py-2 text-sm text-[#111827] placeholder:text-gray-400 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#111C16] dark:text-gray-100 dark:placeholder:text-gray-500",
            error
              ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
              : "border-[#E5E7EB] dark:border-[#22352A]",
            className
          )}
          {...props}
        />
        {hint && !error && (
          <p className="text-xs text-[#4B5563] dark:text-gray-400">{hint}</p>
        )}
        {error && (
          <p className="text-xs font-medium text-red-600 dark:text-red-400">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
