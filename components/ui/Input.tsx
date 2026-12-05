import React from "react";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  containerClassName?: string;
}

export function Input({
  label,
  containerClassName = "",
  className = "",
  ...props
}: InputProps): React.ReactElement {
  return (
    <div className={`space-y-1.5 ${containerClassName}`}>
      {label && (
        <label className="block text-xs font-semibold text-ink font-sans">
          {label}
        </label>
      )}
      <input
        className={`w-full text-xs p-3 rounded-xl border border-brand-border focus:border-primary focus:outline-none placeholder:text-ink-muted bg-surface text-ink font-sans transition-colors ${className}`}
        {...props}
      />
    </div>
  );
}
